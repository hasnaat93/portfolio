"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef, useState } from "react";
import { setConsoleFunction, type Group } from "three";
import { damp } from "@/lib/math";
import { CAMERA_Z, FOV } from "./model/pose";
import { createSculpture, type Quality } from "./model/sculpture";
import { prepareScene } from "./model/studio";
import { stageState } from "./stage-state";

// React Three Fiber 9 still creates a THREE.Clock, which logs a deprecation warning on every visit. Everything else
// three.js has to say goes to the console as usual. Can go once React Three Fiber moves to THREE.Timer.
setConsoleFunction((type: "log" | "warn" | "error", message: string, ...rest: unknown[]) => {
  if (!message.startsWith("THREE.Clock")) console[type](message, ...rest);
});

/**
 * In the contact scene we look down onto the discs, so the overhead light has to move back to reflect in them.
 * The simpler material on phones mirrors it across a whole face at once, so there it moves only a little.
 */
const CONTACT_TILT = { high: -0.94, low: -0.3 } as const;

/** Lights the scene from the generated studio, and lets the pointer swing the lights around the metal. */
function Studio({ quality, onReady }: { quality: Quality; onReady: () => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);

  useEffect(() => prepareScene(gl, scene, camera, onReady), [gl, scene, camera, onReady]);

  useFrame(({ scene: { environmentRotation } }, dt) => {
    environmentRotation.y = damp(environmentRotation.y, stageState.pointer.x * 0.55, 2.4, dt);
    const tilt = stageState.slot === "contact" ? CONTACT_TILT[quality] : 0;
    environmentRotation.x = damp(environmentRotation.x, tilt - stageState.pointer.y * 0.22, 2.4, dt);
  });
  return null;
}

function Sculpture({ quality }: { quality: Quality }) {
  const host = useRef<Group>(null);
  const sculpture = useRef<ReturnType<typeof createSculpture> | null>(null);

  useEffect(() => {
    const created = createSculpture(quality);
    const parent = host.current;
    parent?.add(created.object);
    sculpture.current = created;
    return () => {
      parent?.remove(created.object);
      created.dispose();
      sculpture.current = null;
    };
  }, [quality]);

  useFrame(({ size, viewport }, delta) => {
    // A long gap means the tab was hidden or the loop was paused. Don't leap forward.
    const dt = Math.min(delta, 1 / 20);
    sculpture.current?.update(stageState, {
      dt,
      width: size.width,
      height: size.height,
      pixelRatio: viewport.dpr,
    });
  });
  return <group ref={host} />;
}

/** Watches real frame times and lowers resolution if the device can't keep up. */
function ResolutionGovernor({ onSlow }: { onSlow: () => void }) {
  const sample = useRef({ frames: 0, time: 0, warmup: 0 });

  useFrame((_, delta) => {
    const s = sample.current;
    if (s.warmup < 90) {
      s.warmup++;
      return;
    }
    if (delta > 0.25) return;
    s.frames++;
    s.time += delta;
    if (s.frames < 60) return;
    if (s.time / s.frames > 1 / 45) onSlow();
    s.frames = 0;
    s.time = 0;
  });
  return null;
}

/** Pixels the canvas may render per frame, by step. Starts at what integrated graphics hold at 60fps. */
const PIXEL_BUDGET = { high: [4e6, 2.8e6, 1.9e6, 1.2e6], low: [1.5e6, 1e6, 0.65e6] } as const;
const MAX_DPR = 2;

/** Works out the pixel ratio that fits the budget, so a 4K monitor and a laptop cost about the same. */
function Resolution({ budget, onChange }: { budget: number; onChange: (dpr: number) => void }) {
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);

  useEffect(() => {
    if (!width || !height) return;
    onChange(Math.min(window.devicePixelRatio, MAX_DPR, Math.sqrt(budget / (width * height))));
  }, [width, height, budget, onChange]);
  return null;
}

type Props = { quality: Quality; running: boolean; onReady: () => void };

export default function StageCanvas({ quality, running, onReady }: Props) {
  const [step, setStep] = useState(0);
  const [dpr, setDpr] = useState(1);
  const [ready, setReady] = useState(false);
  const steps = PIXEL_BUDGET[quality];
  const start = useCallback(() => {
    setReady(true);
    onReady();
  }, [onReady]);

  return (
    <Canvas
      aria-hidden="true"
      dpr={dpr}
      frameloop={running && ready ? "always" : "never"}
      camera={{ fov: FOV, position: [0, 0, CAMERA_Z], near: 1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      resize={{ scroll: false, debounce: { resize: 80, scroll: 0 } }}
      style={{ pointerEvents: "none" }}
    >
      <Resolution budget={steps[step]} onChange={setDpr} />
      <Sculpture quality={quality} />
      <Studio quality={quality} onReady={start} />
      <ResolutionGovernor onSlow={() => setStep((s) => Math.min(s + 1, steps.length - 1))} />
    </Canvas>
  );
}
