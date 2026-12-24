import type { Layer } from "@/content/about";

/** Vertical position and half-width of each tier in the small drawing of the stack, top to bottom. */
const TIERS = [
  { id: "reporting", y: 6.6, r: 5.6 },
  { id: "services", y: 10.9, r: 8.4 },
  { id: "pipelines", y: 15.2, r: 8.4 },
  { id: "storage", y: 19.5, r: 5.6 },
] as const;

type Props = {
  /** Layer to light up. "agents" lights the core, "all" lights every tier. */
  lit?: Layer["id"] | "all";
  className?: string;
};

/**
 * The site's mark: the 3D stack reduced to four plates and a core.
 * Unlit plates take the text colour at low strength, lit ones take full strength.
 */
export function StackGlyph({ lit = "all", className }: Props) {
  return (
    <svg viewBox="0 0 24 26" fill="none" aria-hidden className={className}>
      <path
        d="M12 1.5v23"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity={lit === "agents" ? 1 : 0.28}
      />
      {TIERS.map(({ id, y, r }) => {
        const on = lit === "all" || lit === id;
        return (
          <path
            key={id}
            // A flat ellipse with a notch cut out of its front right edge, like the real plates.
            d={`M${12 + r * 0.72} ${y + 1.25} A${r} 1.8 0 1 0 ${12 + r * 0.26} ${y + 1.74}`}
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity={on ? 1 : 0.28}
          />
        );
      })}
    </svg>
  );
}
