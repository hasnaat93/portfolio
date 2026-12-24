import { AdditiveBlending, CylinderGeometry, DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial } from "three";
import { CORE_HIGH, CORE_LOW, CORE_MID } from "./disc-material";

const PALETTE = /* glsl */ `
  uniform vec3 uLow; uniform vec3 uMid; uniform vec3 uHigh;
  vec3 palette(float h) { return h < 0.0 ? mix(uMid, uLow, -h) : mix(uMid, uHigh, h); }
`;

const HALO_WIDTH = 0.85;
/** How far the beam rises above the sculpture, in its own units. */
const BEAM_REACH = 1.35;

/** The lit rod through the middle of the stack, plus the soft halo around it. */
export function createCore() {
  const uniforms = {
    uTime: { value: 0 },
    uLevel: { value: 0 },
    uBeam: { value: 0 },
    uLow: { value: CORE_LOW },
    uMid: { value: CORE_MID },
    uHigh: { value: CORE_HIGH },
  };

  const rod = new Mesh(
    new CylinderGeometry(0.034, 0.034, 2, 20, 1, true),
    new ShaderMaterial({
      uniforms,
      transparent: true,
      premultipliedAlpha: true,
      vertexShader: /* glsl */ `
        varying float vH; varying vec3 vN; varying vec3 vV;
        void main() {
          vH = position.y;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * vec3(normal.x, 0.0, normal.z));
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform float uLevel;
        varying float vH; varying vec3 vN; varying vec3 vV;
        ${PALETTE}
        void main() {
          float facing = clamp(dot(vN, vV), 0.0, 1.0);
          // Pulses travel upward: from storage toward the layers that use the data.
          float pulse = pow(0.5 + 0.5 * sin(vH * 9.0 - uTime * 2.2), 8.0);
          vec3 c = palette(vH) * 1.7 + vec3(0.72, 0.80, 1.0) * (facing * facing * 0.75 + pulse * 1.2);
          float ends = 1.0 - smoothstep(0.8, 1.0, abs(vH));
          gl_FragColor = vec4(c * uLevel * ends, ends);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  );

  const halo = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      premultipliedAlpha: true,
      side: DoubleSide,
      vertexShader: /* glsl */ `
        varying vec2 vP;
        void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uLevel; uniform float uBeam; varying vec2 vP;
        ${PALETTE}
        void main() {
          float side = abs(vP.x);
          float ends = 1.0 - smoothstep(0.62, 1.0, abs(vP.y));
          // As a beam the light widens and thins out on its way up.
          float up = max(vP.y, 0.0);
          side /= mix(1.0, 0.55 + up * 1.1, uBeam);
          ends = mix(ends, 0.7 * (1.0 - smoothstep(0.0, 1.0, up)) * (1.0 - smoothstep(0.62, 1.0, -vP.y)), uBeam);
          float a = (exp(-side * 14.0) * 0.6 + exp(-side * 4.2) * 0.17) * (1.0 - smoothstep(0.4, 1.0, abs(vP.x))) * ends;
          gl_FragColor = vec4(palette(vP.y) * a * uLevel, 0.0); // light only: adds colour, leaves alpha alone
          #include <colorspace_fragment>
        }`,
    }),
  );
  halo.renderOrder = 2;

  const object = new Group();
  object.add(rod, halo);

  return {
    object,
    uniforms,
    /** Stretch the rod between two heights in the sculpture's local space, and let its light out of the top. */
    span(bottom: number, top: number, beam: number) {
      const place = (mesh: Mesh, from: number, to: number, width: number) => {
        mesh.position.y = (from + to) / 2;
        mesh.scale.set(width, (to - from) / 2, 1);
      };
      place(rod, bottom, top, 1);
      place(halo, bottom, top + beam * BEAM_REACH, HALO_WIDTH);
      uniforms.uBeam.value = beam;
    },
    dispose() {
      for (const mesh of [rod, halo]) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
    },
  };
}
