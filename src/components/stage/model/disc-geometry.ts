import { InstancedBufferAttribute, InstancedBufferGeometry, Float32BufferAttribute, DynamicDrawUsage, Sphere, Vector3 } from "three";
import { DISCS, PITCH, RADIUS } from "./dimensions";

const THICKNESS = PITCH * 0.82;
const BEVEL = 0.021;

/**
 * One notched ring, stored parametrically and instanced once per disc.
 *
 * Vertices don't hold final positions. They hold where they sit on the ring's
 * cross-section, and the vertex shader resolves that against per-disc values
 * (radii, rotation, height, notch width). Bevels therefore stay the same size
 * on every disc, and the whole object is a single draw call.
 *
 *   position = (angle 0..1 around the ring, radial offset, vertical offset)
 *   side     = 0 for the inner wall, 1 for the outer wall
 *   normal   = (radial, vertical, tangential)
 */
export function createDiscGeometry(arcSegments: number, bevelSegments: number) {
  const profile: { side: number; dr: number; y: number; nr: number; ny: number }[] = [];
  const half = THICKNESS / 2 - BEVEL;

  // Walk the rounded-rectangle cross-section: outer bottom, outer top, inner top, inner bottom.
  const corners = [
    { side: 1, sy: -1, from: -Math.PI / 2 },
    { side: 1, sy: 1, from: 0 },
    { side: 0, sy: 1, from: Math.PI / 2 },
    { side: 0, sy: -1, from: Math.PI },
  ];
  for (const { side, sy, from } of corners) {
    for (let i = 0; i <= bevelSegments; i++) {
      const a = from + (i / bevelSegments) * (Math.PI / 2);
      const nr = Math.cos(a);
      const ny = Math.sin(a);
      profile.push({
        side,
        dr: (side === 1 ? -BEVEL : BEVEL) + nr * BEVEL,
        y: sy * half + ny * BEVEL,
        nr,
        ny,
      });
    }
  }

  const position: number[] = [];
  const normal: number[] = [];
  const side: number[] = [];
  const index: number[] = [];
  const n = profile.length;

  for (let s = 0; s <= arcSegments; s++) {
    for (const p of profile) {
      position.push(s / arcSegments, p.dr, p.y);
      normal.push(p.nr, p.ny, 0);
      side.push(p.side);
    }
  }
  for (let s = 0; s < arcSegments; s++) {
    for (let i = 0; i < n; i++) {
      const a = s * n + i;
      const b = s * n + ((i + 1) % n);
      const c = a + n;
      const d = b + n;
      index.push(a, b, c, b, d, c);
    }
  }

  // Close both faces of the notch.
  for (const end of [0, 1]) {
    const base = position.length / 3;
    for (const p of profile) {
      position.push(end, p.dr, p.y);
      normal.push(0, 0, end === 0 ? -1 : 1);
      side.push(p.side);
    }
    for (let i = 1; i < n - 1; i++) {
      if (end === 0) index.push(base, base + i + 1, base + i);
      else index.push(base, base + i, base + i + 1);
    }
  }

  const geometry = new InstancedBufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normal, 3));
  geometry.setAttribute("side", new Float32BufferAttribute(side, 1));
  geometry.setIndex(index);

  // (outer radius, inner radius, rotation, height)
  const disc = new InstancedBufferAttribute(new Float32Array(DISCS * 4), 4);
  // (half notch angle, exposure from above, exposure from below, tint)
  const face = new InstancedBufferAttribute(new Float32Array(DISCS * 4), 4);
  // (outer radius of the disc above, outer radius of the disc below)
  const neighbours = new InstancedBufferAttribute(new Float32Array(DISCS * 2), 2);
  disc.setUsage(DynamicDrawUsage);
  face.setUsage(DynamicDrawUsage);
  neighbours.setUsage(DynamicDrawUsage);
  geometry.setAttribute("disc", disc);
  geometry.setAttribute("face", face);
  geometry.setAttribute("neighbours", neighbours);
  geometry.instanceCount = DISCS;

  // The shader moves vertices, so give culling a bound that covers the exploded pose.
  geometry.boundingSphere = new Sphere(new Vector3(), RADIUS * 4);
  return geometry;
}
