import type Lenis from "lenis";

let instance: Lenis | null = null;

/** The active smooth scroller, or null when the visitor prefers reduced motion. */
export const getSmoothScroll = () => instance;
export const setSmoothScroll = (lenis: Lenis | null) => {
  instance = lenis;
};
