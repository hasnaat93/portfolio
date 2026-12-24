/**
 * Live values shared between the DOM (scroll, pointer, label positions) and the render loop.
 * Deliberately a plain mutable object: it changes every frame and must never cause a React render.
 */
export type StageSlot = "top" | "contact";

export const stageState = {
  /** Which part of the page currently holds the canvas. */
  slot: "top" as StageSlot,
  /** 0 to 1 while the hero scrolls away. */
  hero: 0,
  /** 0 to 1 while the About copy passes. */
  about: 0,
  /** 0 to 1 while the layer diagram is pinned. */
  layers: 0,
  /** 0 to 1 while the contact section rises into view. */
  contact: 0,
  /** Pointer in the range -1 to 1, y up. */
  pointer: { x: 0, y: 0 },
  /** True on touch devices, where the sculpture sways by itself. */
  sway: false,
  /** Top of the hero name, in pixels from the top of the stage. The sculpture sits just behind it. */
  nameTop: 0,
  /** Bottom of the contact button, in pixels from the top of the stage. The horizon stays below it. */
  buttonBottom: 0,
  /** Vertical centres of the layer labels, in pixels from the top of the stage. Top to bottom. */
  labelCentres: [] as number[],
  /** Called each frame the diagram is visible, with the pixel x where each layer's edge sits. */
  onLayerEdges: null as null | ((edges: number[]) => void),
};
