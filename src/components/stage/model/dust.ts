import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial, Sphere, Vector3 } from "three";

/** Small deterministic generator, so the field looks the same on every load. */
function createRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Fine particles orbiting in thin horizontal sheets, like records leaving the plates. */
export function createDust(count: number) {
  const random = createRandom(9241);
  const seeds: number[] = [];
  for (let i = 0; i < count; i++) seeds.push(random(), random(), random(), random());

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute("seed", new Float32BufferAttribute(seeds, 4));
  geometry.boundingSphere = new Sphere(new Vector3(), 12);

  const uniforms = { uTime: { value: 0 }, uLevel: { value: 0 }, uPixel: { value: 1 }, uSpread: { value: 1 } };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    premultipliedAlpha: true,
    vertexShader: /* glsl */ `
      attribute vec4 seed;
      uniform float uTime; uniform float uPixel; uniform float uSpread;
      varying float vA; varying float vH;
      void main() {
        // Two kinds: fine grains that stay close to the discs, and a few out-of-focus ones nearer the lens.
        float near_ = step(0.93, seed.w);
        float radius = mix(1.62 + seed.x * seed.x * 1.15, 1.6 + seed.x * 1.7, near_);
        float sheet = floor(seed.y * 9.0) / 8.0 * 2.0 - 1.0;
        float angle = seed.z * 6.2831853 + uTime * (0.10 + 0.16 * seed.y) / radius;
        vec3 p = vec3(cos(angle) * radius, sheet * 1.25 + (seed.w - 0.5) * 0.16, sin(angle) * radius);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = mix(1.0 + seed.x * 1.1, 7.0 + seed.y * 9.0, near_) * uPixel * 13.0 / -mv.z;
        float edge = 1.0 - smoothstep(2.0, 3.3, radius);
        float twinkle = 0.7 + 0.3 * sin(uTime * (0.4 + seed.x) + seed.z * 40.0);
        vA = twinkle * edge * mix(0.75, 0.05, near_);
        vH = sheet;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uLevel; varying float vA; varying float vH;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = (1.0 - smoothstep(0.1, 1.0, d)) * vA * uLevel;
        vec3 c = mix(vec3(0.62, 0.86, 0.95), vec3(0.72, 0.70, 1.0), vH * 0.5 + 0.5);
        gl_FragColor = vec4(c * a, 0.0);
      }`,
  });

  const object = new Points(geometry, material);
  object.renderOrder = 3;
  return {
    object,
    uniforms,
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
