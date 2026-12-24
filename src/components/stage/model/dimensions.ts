/**
 * The sculpture in numbers: a sphere cut into notched discs, grouped into four tiers.
 *
 * Don't import three.js here or in pose.ts. The page itself uses both, and would then have to download and run the
 * whole 3D library before it responds.
 */
export const TIERS = 4;
export const DISCS_PER_TIER = 6;
export const DISCS = TIERS * DISCS_PER_TIER;
export const RADIUS = 1.72;
export const PITCH = (RADIUS * 2) / DISCS;
