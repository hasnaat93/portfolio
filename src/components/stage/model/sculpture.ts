import { Group, Matrix4, Mesh } from "three";
import { damp, easeOutExpo, lerp, range, smooth } from "@/lib/math";
import type { stageState } from "../stage-state";
import { createCore } from "./core";
import { DISCS, DISCS_PER_TIER, PITCH, RADIUS, TIERS } from "./dimensions";
import { createDiscGeometry } from "./disc-geometry";
import { createDiscMaterial } from "./disc-material";
import { createDust } from "./dust";
import { activeLayer, CAMERA_Z, poseFor, VIEW_HEIGHT, type Pose, type Shot } from "./pose";

export type Quality = "high" | "low";
export type Frame = { dt: number; width: number; height: number; pixelRatio: number };

const TAU = Math.PI * 2;
/** The open channel faces the viewer, turned slightly toward the labels. */
const CHANNEL_ANGLE = Math.PI / 2 - 0.42;
const INTRO_SECONDS = 1.9;

const restY = (i: number) => (i - (DISCS - 1) / 2) * PITCH;
const sphereRadius = (i: number) => Math.sqrt(RADIUS * RADIUS - restY(i) ** 2);

/** Brings an angle to within half a turn of a reference, so blends take the short way round. */
const near = (angle: number, reference: number) =>
  reference + ((((angle - reference + Math.PI) % TAU) + TAU) % TAU) - Math.PI;

export function createSculpture(quality: Quality) {
  const object = new Group();
  const geometry = createDiscGeometry(quality === "high" ? 144 : 96, quality === "high" ? 3 : 2);
  const { material, uniforms } = createDiscMaterial(quality);
  const core = createCore();
  const dust = createDust(quality === "high" ? 520 : 160);
  object.add(new Mesh(geometry, material), core.object, dust.object);

  const disc = geometry.getAttribute("disc");
  const face = geometry.getAttribute("face");
  const neighbours = geometry.getAttribute("neighbours");

  const twist = new Float32Array(DISCS);
  const glow = new Float32Array(TIERS);
  const heights = new Float32Array(DISCS);
  const edges = new Array<number>(TIERS + 1).fill(0);
  const lean = { x: 0, y: 0 };
  const inverse = new Matrix4();
  let pose: Pose | null = null;
  let shot: Shot | null = null;
  let age = 0;
  let clock = 0;

  function update(state: typeof stageState, { dt, width, height, pixelRatio }: Frame) {
    const viewWidth = VIEW_HEIGHT * (width / height);
    age += dt;

    // Ease toward the pose scroll asks for, or cut straight to it when a new shot begins.
    const { shot: nextShot, pose: target } = poseFor(state, width, height);
    if (!pose || shot !== nextShot) pose = { ...target };
    shot = nextShot;
    for (const key of Object.keys(target) as (keyof Pose)[]) pose[key] = damp(pose[key], target[key], 9, dt);
    clock += dt * pose.drift;

    lean.x = damp(lean.x, state.sway ? Math.sin(age * 0.45) * 0.55 : state.pointer.x, 3.2, dt);
    lean.y = damp(lean.y, state.sway ? Math.sin(age * 0.31) * 0.3 : state.pointer.y, 3.2, dt);
    object.position.set(pose.x, pose.y, 0);
    object.scale.setScalar(pose.scale);
    object.rotation.set(pose.tiltX - lean.y * 0.1, 0, pose.tiltZ - lean.x * 0.05);

    // Tier centres follow the DOM labels, so the leader lines are always level with their plate.
    const active = state.slot === "top" ? activeLayer(state.layers) : -1;
    const cos = Math.cos(pose.tiltX);
    const sin = Math.sin(pose.tiltX);
    const labelHeight = (label: number) => {
      const centre = state.labelCentres[label];
      if (centre === undefined) return 0;
      const world = (0.5 - centre / height) * VIEW_HEIGHT - pose!.y;
      return world / (cos + (world * sin) / CAMERA_Z) / pose!.scale;
    };

    const discData = disc.array as Float32Array;
    const faceData = face.array as Float32Array;
    const neighbourData = neighbours.array as Float32Array;
    const intro = range(age, 0.1, INTRO_SECONDS);

    for (let tier = 0; tier < TIERS; tier++) {
      const lit = active === tier ? 1 : active === TIERS ? 0.35 : 0;
      glow[tier] = damp(glow[tier], lit, 6, dt);
    }

    for (let i = 0; i < DISCS; i++) {
      const tier = Math.floor(i / DISCS_PER_TIER);
      const withinTier = ((i % DISCS_PER_TIER) - (DISCS_PER_TIER - 1) / 2) * PITCH;
      const rest = restY(i);
      const birth = easeOutExpo(range(intro, (i / DISCS) * 0.35, (i / DISCS) * 0.35 + 0.65));

      // Tiers part from the middle outward.
      const order = Math.abs(tier - (TIERS - 1) / 2) / TIERS;
      const parted = smooth(range(pose.open, 0.25 - order * 0.6, 1 - order * 0.6));
      const labelled = labelHeight(TIERS - tier) + withinTier;
      heights[i] = lerp(lerp(rest, labelled, parted), rest * 2.3, 1 - birth);

      // The twist spreads from wherever the pointer is, so the stack ripples instead of turning as one.
      const distance = Math.abs(rest / RADIUS - lean.y);
      twist[i] = damp(twist[i], lean.x * 0.85, 5.5 - Math.min(distance, 1.6) * 2.7, dt);

      const spiral = i * 0.4 + clock * 0.16 + Math.sin(clock * 0.5 + i * 0.55) * 0.12;
      const settle = smooth(range(pose.align, (i / DISCS) * 0.45, (i / DISCS) * 0.45 + 0.55));
      const channel = CHANNEL_ANGLE + twist[i] * 0.22;
      const angle = lerp(near(spiral + twist[i], channel), channel, settle) + (1 - birth) * 2.8;

      const outer = lerp(sphereRadius(i), Math.max(sphereRadius(i), 1.02), parted);
      const o = i * 4;
      discData[o] = outer;
      discData[o + 1] = Math.min(outer * 0.42, 0.62);
      discData[o + 2] = angle;
      discData[o + 3] = heights[i];

      faceData[o] = Math.asin(Math.min(0.86, 0.19 / outer));
      const accent = i % 8 === 5 ? 0.8 * (1 - parted) : 0;
      faceData[o + 3] = Math.max(accent, glow[tier] * 0.8);
    }

    // Exposure: how far apart neighbours are decides how much studio light reaches each face.
    for (let i = 0; i < DISCS; i++) {
      const above = i === DISCS - 1 ? 9 : heights[i + 1] - heights[i] - PITCH;
      const below = i === 0 ? 9 : heights[i] - heights[i - 1] - PITCH;
      faceData[i * 4 + 1] = smooth(range(above, 0, 0.55));
      faceData[i * 4 + 2] = smooth(range(below, 0, 0.55));
      neighbourData[i * 2] = i === DISCS - 1 ? 0 : discData[(i + 1) * 4];
      neighbourData[i * 2 + 1] = i === 0 ? 0 : discData[(i - 1) * 4];
    }
    disc.needsUpdate = true;
    face.needsUpdate = true;
    neighbours.needsUpdate = true;

    object.updateMatrixWorld();
    uniforms.uEye.value.set(0, 0, CAMERA_Z).applyMatrix4(inverse.copy(object.matrixWorld).invert());

    // Core: contained while closed, reaching up to the "Agents" label once open.
    const ignite = smooth(range(age, INTRO_SECONDS * 0.55, INTRO_SECONDS * 1.25));
    const boost = active === TIERS ? 1.7 : 1;
    const level = pose.core * ignite;
    uniforms.uCore.value = damp(uniforms.uCore.value, level * boost, 6, dt);
    core.uniforms.uLevel.value = uniforms.uCore.value;
    core.uniforms.uTime.value += dt;
    const top = lerp(RADIUS * 0.94, labelHeight(0), smooth(pose.open));
    const bottom = lerp(-RADIUS * 0.94, heights[0] - PITCH * 0.4, smooth(pose.open));
    core.span(bottom, Math.max(top, bottom + 0.1), pose.beam);
    uniforms.uSpan.value = Math.max(RADIUS, Math.abs(heights[DISCS - 1]));

    dust.uniforms.uTime.value += dt;
    dust.uniforms.uPixel.value = pixelRatio;
    dust.uniforms.uLevel.value = ignite * lerp(0.75, 0.4, pose.open);

    // Tell the DOM where each plate ends, so it can draw the leader lines.
    if (state.onLayerEdges && pose.open > 0.01) {
      const toPixels = (x: number) => ((pose!.x + x * pose!.scale) / viewWidth + 0.5) * width;
      edges[0] = toPixels(0.05);
      for (let tier = 0; tier < TIERS; tier++) {
        const widest = tier < TIERS / 2 ? (tier + 1) * DISCS_PER_TIER - 1 : tier * DISCS_PER_TIER;
        edges[TIERS - tier] = toPixels(discData[widest * 4]);
      }
      state.onLayerEdges(edges);
    }
  }

  return {
    object,
    update,
    dispose() {
      geometry.dispose();
      material.dispose();
      core.dispose();
      dust.dispose();
    },
  };
}
