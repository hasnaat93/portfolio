import type { Layer } from "@/content/about";

const TIERS = ["reporting", "services", "pipelines", "storage"] as const;
const DISCS_PER_TIER = 6;
const COUNT = TIERS.length * DISCS_PER_TIER;
const RADIUS = 42;
const CENTRE = 60;
/** How flat the discs look: 0 would be edge on, 1 straight from above. */
const PERSPECTIVE = 0.27;

/** Every disc of the 3D sculpture in outline, bottom to top so that upper discs cover the ones below. */
const discs = Array.from({ length: COUNT }, (_, index) => {
  const height = (index + 0.5) / COUNT; // 0 = top
  const y = (height * 2 - 1) * RADIUS;
  return { index, tier: Math.floor(index / DISCS_PER_TIER), y, r: Math.sqrt(RADIUS * RADIUS - y * y) };
}).reverse();

const round = (value: number) => Math.round(value * 100) / 100;

/**
 * A line engraving of the sculpture with one layer lit, or its core for "agents".
 * Hovering the surrounding plate parts the tiers slightly, a small echo of the exploded view.
 */
export function StackEngraving({ lit, className = "" }: { lit: Layer["id"] | "all"; className?: string }) {
  return (
    <svg viewBox="0 0 100 120" fill="none" aria-hidden className={`engraving ${className}`}>
      {[...TIERS].reverse().map((tier) => {
        const index = TIERS.indexOf(tier);
        return (
          <g key={tier} data-lit={lit === tier || lit === "all" || undefined} style={{ "--tier": index - 1.5 } as React.CSSProperties}>
            {discs
              .filter((disc) => disc.tier === index)
              .map(({ index: disc, y, r }) => (
                <ellipse key={disc} cx="50" cy={round(CENTRE + y * 0.96)} rx={round(r)} ry={round(r * PERSPECTIVE)} />
              ))}
          </g>
        );
      })}
      {lit === "agents" && (
        // The glow is a gradient. A blur filter looks the same, but stalls the page the first time it is painted.
        <g className="engraving-core">
          <radialGradient id="engraving-glow">
            <stop stopColor="var(--tint)" stopOpacity="0.6" />
            <stop offset="0.45" stopColor="var(--tint)" stopOpacity="0.2" />
            <stop offset="1" stopColor="var(--tint)" stopOpacity="0" />
          </radialGradient>
          <ellipse cx="50" cy="60" rx="13" ry="66" />
          <path d="M50 6v108" />
        </g>
      )}
    </svg>
  );
}
