import {
  BackSide,
  Color,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  type Camera,
  type Object3D,
  type WebGLRenderer,
} from "three";

type Softbox = { size: [number, number]; at: [number, number, number]; color: string; power: number };

/** A small photo studio. Everything the metal reflects is one of these panels. */
const SOFTBOXES: Softbox[] = [
  // Overhead bank: the clean white line along the upper rims.
  { size: [10, 2.6], at: [0, 8, 2.5], color: "#f6f8ff", power: 5 },
  // Key: tall and front left. The discs lean back, so their walls reflect the floor side of the room.
  { size: [3.4, 13], at: [-7.4, -3, 5.2], color: "#dbe4ff", power: 3.6 },
  // Narrow front right strip for a crisp vertical highlight.
  { size: [0.9, 12], at: [4.6, -3, 7.2], color: "#ffffff", power: 4.2 },
  // Blue and violet kickers behind, which draw the silhouette.
  { size: [2.4, 11], at: [-7.6, 0, -3.4], color: "#5f8dff", power: 5.2 },
  { size: [2.4, 11], at: [7.8, 0, -2.4], color: "#8f78ff", power: 6 },
  // Cyan floor bounce.
  { size: [9, 3], at: [0, -8, 1], color: "#4fb0d4", power: 0.7 },
];

function buildStudio() {
  const scene = new Scene();
  const disposables: { dispose: () => void }[] = [];

  // Walls fall from dim slate overhead to near black at the floor, so no reflection is ever dead flat.
  const room = new Mesh(
    new SphereGeometry(20, 32, 24),
    new ShaderMaterial({
      side: BackSide,
      vertexShader: /* glsl */ `varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `varying vec3 vP;
        void main() {
          vec3 d = normalize(vP);
          vec3 c = mix(vec3(0.010, 0.012, 0.019), vec3(0.075, 0.088, 0.13), smoothstep(-0.5, 0.9, d.y));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  );
  scene.add(room);
  disposables.push(room.geometry, room.material);

  for (const { size, at, color, power } of SOFTBOXES) {
    const panel = new Mesh(
      new PlaneGeometry(...size),
      new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }),
    );
    panel.position.set(...at);
    panel.lookAt(0, 0, 0);
    scene.add(panel);
    disposables.push(panel.geometry, panel.material);
  }

  return { scene, dispose: () => disposables.forEach((d) => d.dispose()) };
}

/**
 * Renders the studio once into a prefiltered environment map. No HDRI download needed.
 *
 * three.js compiles its filter shaders the moment it needs them, and the page freezes until they are done. So the
 * generator runs twice: first a rehearsal that only starts the compiling, which the browser does in parallel, and
 * then for real.
 */
async function createStudioEnvironment(renderer: WebGLRenderer) {
  const studio = buildStudio();
  const compiling: Promise<unknown>[] = [];
  let rehearsing = true;
  const compile = (object: Object3D, camera: Camera) => void compiling.push(renderer.compileAsync(object, camera));

  const generator = new PMREMGenerator(
    new Proxy(renderer, {
      get: (target, key) => (rehearsing && key === "render" ? compile : Reflect.get(target, key)),
    }),
  );
  generator.fromScene(studio.scene, 0.03).dispose();
  await Promise.all(compiling);

  rehearsing = false;
  const environment = generator.fromScene(studio.scene, 0.03);
  generator.dispose();
  studio.dispose();
  return environment;
}

/**
 * Lights a scene with the studio and gets it ready to draw without holding up the page.
 * Calls `onReady` once frames can be drawn at full speed. Returns a function that undoes everything.
 */
export function prepareScene(renderer: WebGLRenderer, scene: Scene, camera: Camera, onReady: () => void) {
  let environment: Awaited<ReturnType<typeof createStudioEnvironment>> | null = null;
  let latest = 0;

  const prepare = async () => {
    const run = ++latest;
    await new Promise((resume) => setTimeout(resume)); // let the browser respond between mounting and lighting
    if (run !== latest) return;
    const next = await createStudioEnvironment(renderer);
    if (run !== latest) {
      next.dispose();
      return;
    }
    environment?.dispose();
    environment = next;
    scene.environment = next.texture;
    await renderer.compileAsync(scene, camera);
    if (run === latest) onReady();
  };

  // If the browser takes the graphics context away and gives it back, the old environment went with it.
  const restore = () => {
    environment = null;
    prepare();
  };

  prepare();
  renderer.domElement.addEventListener("webglcontextrestored", restore);
  return () => {
    latest++;
    renderer.domElement.removeEventListener("webglcontextrestored", restore);
    scene.environment = null;
    environment?.dispose();
  };
}
