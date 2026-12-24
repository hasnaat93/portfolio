import { useSyncExternalStore } from "react";

/**
 * high:  full sculpture.
 * low:   lighter geometry, material and resolution, for phones and small laptops.
 * still: a rendered image and an unpinned layout, for reduced motion, data saver or no WebGL.
 */
export type StageMode = "high" | "low" | "still";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const SOFTWARE_RENDERERS = /swiftshader|llvmpipe|software|basic render/i;

/** Firefox names the renderer directly. Chrome and Safari answer "WebKit WebGL" and keep the real name in an extension. */
function rendererName(gl: WebGL2RenderingContext) {
  const name = String(gl.getParameter(gl.RENDERER));
  const info = name === "WebKit WebGL" ? gl.getExtension("WEBGL_debug_renderer_info") : null;
  return info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : name;
}

function hasHardwareWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return false;
  const renderer = rendererName(gl);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !SOFTWARE_RENDERERS.test(renderer);
}

function detect(): StageMode {
  if (matchMedia(REDUCED_MOTION).matches) return "still";
  if (document.documentElement.dataset.stage === "still") return "still";
  if (!hasHardwareWebGL()) return "still";
  const touch = matchMedia("(pointer: coarse)").matches;
  const modest = (navigator.hardwareConcurrency ?? 8) <= 4;
  return touch || modest ? "low" : "high";
}

let cached: StageMode | null = null;
const getSnapshot = () => (cached ??= detect());
const getServerSnapshot = () => null;

function subscribe(notify: () => void) {
  const query = matchMedia(REDUCED_MOTION);
  const onChange = () => {
    document.documentElement.dataset.stage = query.matches ? "still" : "live";
    cached = null;
    notify();
  };
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** The render mode for this device, or null during server rendering and hydration. */
export const useStageMode = () => useSyncExternalStore<StageMode | null>(subscribe, getSnapshot, getServerSnapshot);
