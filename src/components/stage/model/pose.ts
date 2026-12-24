import { lerp, range, smooth } from "@/lib/math";
import type { stageState } from "../stage-state";
import { RADIUS } from "./dimensions";

/** The camera is set up so the visible area is exactly 6 units tall at the sculpture's depth. */
export const VIEW_HEIGHT = 6;
export const FOV = 26;
export const CAMERA_Z = VIEW_HEIGHT / 2 / Math.tan((FOV * Math.PI) / 360);

export type Pose = {
  x: number;
  y: number;
  scale: number;
  tiltX: number;
  tiltZ: number;
  /** 0 = notches spiral around the sphere, 1 = notches line up into one open channel. */
  align: number;
  /** 0 = closed sphere, 1 = split into labelled tiers. */
  open: number;
  /** Brightness of the core. */
  core: number;
  /** 0 = the core's light stays inside, 1 = it shines out of the top as a beam. */
  beam: number;
  /** Overall drift speed of the discs. */
  drift: number;
};

/** Steps of the pinned diagram, as fractions of its scroll distance. */
export const OPEN_END = 0.16;
export const STEPS_END = 0.9;

/** Which layer is being talked about. 0 = storage up to 4 = agents, or -1 before the first. */
export function activeLayer(progress: number) {
  if (progress < OPEN_END * 0.6) return -1;
  const step = Math.floor(range(progress, OPEN_END, STEPS_END) * 5);
  return Math.min(step, 4);
}

function mix(a: Pose, b: Pose, t: number): Pose {
  const out = {} as Pose;
  for (const key of Object.keys(a) as (keyof Pose)[]) out[key] = lerp(a[key], b[key], t);
  return out;
}

/**
 * One continuous take of the sculpture. Within a shot, poses ease into each other. Between shots it is off screen,
 * so the next one starts in place instead of flying across the page.
 */
export type Shot = "opening" | "aside" | "closing";

/** Space kept clear above the sculpture in the hero, in pixels: the header, and a little air. */
const HERO_HEADROOM = 96;

/** Space between the contact button and the horizon below it, in pixels. */
const BUTTON_CLEARANCE = 44;

/** From this width on, About's copy leaves room beside it for the sculpture. Matches .about-copy in globals.css. */
const BESIDE_COPY = 768;

/** Where the sculpture should be for the current scroll position. Pure, so it is easy to reason about. */
export function poseFor(state: typeof stageState, screenWidth: number, screenHeight: number): { shot: Shot; pose: Pose } {
  const aspect = screenWidth / screenHeight;
  const width = VIEW_HEIGHT * aspect;
  const portrait = aspect < 0.9;
  const beside = screenWidth >= BESIDE_COPY;
  const fit = (radius: number) => radius / RADIUS;

  if (state.slot === "contact") {
    const radius = portrait ? width * 0.86 : Math.max(3.3, width * 0.4);
    // Height of the horizon, where the bottom of the screen is at -3. On short windows it makes way for the button.
    const button = 0.5 - (state.buttonBottom + BUTTON_CLEARANCE) / screenHeight;
    const crest = Math.max(-2.6, Math.min(portrait ? -1.35 : -1.55, button * VIEW_HEIGHT));
    const horizon: Pose = {
      x: 0,
      y: lerp(crest - 2.2, crest, smooth(state.contact)) - radius,
      scale: fit(radius),
      tiltX: 0.3,
      tiltZ: 0,
      align: 0,
      open: 0,
      core: 1.3,
      beam: 1,
      drift: 0.6,
    };
    return { shot: "closing", pose: horizon };
  }

  // Fill the space above the name, and let the lower edge disappear behind the letters.
  const nameTop = state.nameTop > 0 ? state.nameTop / screenHeight : 0.7;
  const tuck = 0.2; // how much of the radius sits behind the name
  const tallest = ((nameTop - HERO_HEADROOM / screenHeight) * VIEW_HEIGHT) / (2 - tuck);
  const radius = Math.min(tallest, width * (portrait ? 0.43 : 0.27));
  const hero: Pose = {
    x: 0,
    y: (0.5 - nameTop) * VIEW_HEIGHT + radius * (1 - tuck),
    scale: fit(radius),
    tiltX: 0.34,
    tiltZ: -0.32,
    align: 0,
    open: 0,
    core: 1,
    beam: 0,
    drift: 1,
  };

  const about: Pose = {
    x: -width * (portrait ? 0.36 : 0.235),
    y: 0,
    scale: fit(portrait ? width * 0.3 : Math.min(1.86, width * 0.19)),
    tiltX: 0.26,
    tiltZ: 0,
    align: 1,
    open: 0,
    core: 1.25,
    beam: 0,
    drift: 0.15,
  };

  const layers: Pose = {
    x: -width * (portrait ? 0.35 : 0.215),
    y: 0,
    scale: fit(portrait ? width * 0.29 : 1.4),
    tiltX: portrait ? 0.36 : 0.33,
    tiltZ: 0,
    align: 1,
    open: 1,
    core: 1,
    beam: 0,
    drift: 0.1,
  };

  const opened = smooth(range(state.layers, 0, OPEN_END));
  if (!portrait && beside) {
    const toAbout = mix(hero, about, smooth(range(state.hero, 0.08, 0.95)));
    return { shot: "opening", pose: mix(toAbout, layers, opened) };
  }

  // The copy sits right below the sculpture here, so it leaves with the page and returns from the side: next to
  // About where there is room for it, and otherwise in time for the diagram.
  const scrolled = state.hero + state.about;
  if (scrolled < (beside ? 0.8 : 1.45)) {
    return { shot: "opening", pose: { ...hero, y: hero.y + scrolled * VIEW_HEIGHT } };
  }
  const away: Pose = { ...about, x: -width * 0.9 };
  return {
    shot: "aside",
    pose: beside
      ? mix(mix(away, about, smooth(range(scrolled, 0.8, 0.94))), layers, opened)
      : mix(away, layers, smooth(range(scrolled, 1.5, 1.8))),
  };
}
