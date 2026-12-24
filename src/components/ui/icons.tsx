/** Line icons drawn on a 20px grid with one stroke weight. Decorative: always paired with text or an aria-label. */
type IconProps = { className?: string };

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const ArrowDown = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M10 4v12M5 11l5 5 5-5" />
  </svg>
);

export const ArrowOut = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M6 14 14 6M7.5 6H14v6.5" />
  </svg>
);

export const Download = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M10 3.5v9M6 9l4 4 4-4M4 16.5h12" />
  </svg>
);

export const Chevron = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m6 8 4 4 4-4" />
  </svg>
);

export const Copy = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <rect x="7" y="7" width="9.5" height="9.5" rx="2" />
    <path d="M13 7V5.5a2 2 0 0 0-2-2H5.5a2 2 0 0 0-2 2V11a2 2 0 0 0 2 2H7" />
  </svg>
);

export const Check = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </svg>
);

export const LinkedIn = ({ className }: IconProps) => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="currentColor" aria-hidden className={className}>
    <path d="M4.6 7.6h2.6V16H4.6zM5.9 3.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M8.8 7.6h2.5v1.15h.04c.35-.66 1.2-1.36 2.47-1.36 2.64 0 3.13 1.74 3.13 4V16h-2.6v-4.08c0-.97-.02-2.23-1.36-2.23-1.36 0-1.57 1.06-1.57 2.16V16H8.8z" />
  </svg>
);

export const GitHub = ({ className }: IconProps) => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="currentColor" aria-hidden className={className}>
    <path d="M10 2.2a7.9 7.9 0 0 0-2.5 15.4c.4.07.54-.17.54-.38v-1.4c-2.2.48-2.66-1-2.66-1-.36-.92-.88-1.16-.88-1.16-.72-.5.05-.48.05-.48.8.05 1.22.82 1.22.82.7 1.2 1.85.86 2.3.66.07-.52.28-.87.5-1.07-1.75-.2-3.6-.88-3.6-3.9 0-.87.31-1.57.82-2.13-.08-.2-.36-1 .08-2.1 0 0 .67-.21 2.18.82a7.6 7.6 0 0 1 3.98 0c1.5-1.03 2.17-.81 2.17-.81.44 1.09.16 1.9.08 2.1.51.55.82 1.25.82 2.12 0 3.03-1.85 3.7-3.61 3.9.28.24.54.72.54 1.46v2.16c0 .21.14.46.54.38A7.9 7.9 0 0 0 10 2.2" />
  </svg>
);
