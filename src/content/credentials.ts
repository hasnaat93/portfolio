export type Credential = {
  id: string;
  title: string;
  issuer: string;
  detail: string;
};

export const credentials: readonly Credential[] = [
  {
    id: "award",
    title: "Outstanding Performance Award",
    issuer: "i2c Inc.",
    // \u2060 keeps "Top-10" from breaking at the hyphen.
    detail: "For high performance and results. Also 2nd in the Top-\u206010 Stars of the Month, Release 26.02.",
  },
  {
    id: "degree",
    title: "BS Computer Science",
    issuer: "University of Engineering and Technology (UET), Lahore",
    detail: "2020 – 2024",
  },
  {
    id: "aws",
    title: "AWS Academy Graduate",
    issuer: "Amazon Web Services",
    detail: "Introduction to Cloud, a 12-week program.",
  },
];

export type Course = {
  title: string;
  /** ISO date printed on the badge. Omitted when the course has no completion badge. */
  issued?: string;
  /** Public verification page printed on the badge. */
  verifyUrl?: string;
  badge?: string;
};

const verify = (code: string) => `https://academy.claude.com/verify/${code}`;

/** Anthropic's Claude Academy. Titles, dates and codes are copied from the issued badges. Newest first. */
export const courses: readonly Course[] = [
  {
    title: "Introduction to Model Context Protocol",
    issued: "2026-12-24",
    verifyUrl: verify("9468e4969362aa0cdf331c69577be4fb"),
    badge: "/badges/introduction-to-model-context-protocol.webp",
  },
  {
    title: "Claude Code in action",
    issued: "2026-12-23",
    verifyUrl: verify("be2fcdaef3558070f61bbf650b913f04"),
    badge: "/badges/claude-code-in-action.webp",
  },
  {
    title: "Claude Code 101",
    issued: "2026-12-23",
    verifyUrl: verify("786fbf0f569475992e998e6085f7707b"),
    badge: "/badges/claude-code-101.webp",
  },
  {
    title: "Claude Platform 101",
    issued: "2026-12-20",
    verifyUrl: verify("4a6edac7d031be8d01ca0b5cdd276b14"),
    badge: "/badges/claude-platform-101.webp",
  },
  {
    title: "AI Fluency for builders",
    issued: "2026-12-20",
    verifyUrl: verify("f663276017e183757798a2e464723fbb"),
    badge: "/badges/ai-fluency-for-builders.webp",
  },
  {
    title: "AI capabilities and limitations",
    issued: "2026-12-20",
    verifyUrl: verify("7e76b1d53fe65478737ae5938f9304db"),
    badge: "/badges/ai-capabilities-and-limitations.webp",
  },
  // Claude Academy offers no completion badge for this course, so there is nothing to link to.
  { title: "Introduction to agent skills" },
];
