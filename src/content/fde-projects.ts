/**
 * Five forward deployed and agentic engineering projects. Each lives in its own repository and has its own hosted demo.
 * Facts here come from the repositories' committed code and docs. The data in all five is synthetic and the companies
 * are invented. The hosted demos replay recorded model decisions, with the tools and rules running live.
 */

export type FdeProject = {
  /** Also the repository name, the Vercel project name and the subdomain. */
  id: "faultline-rca" | "plainquery-bi" | "specgate-dev" | "citebase-kb" | "signoff-ops";
  name: string;
  kind: string;
  /** The problem it solves, in one sentence. */
  problem: string;
  /** What is technically interesting. One or two short points. */
  points: readonly string[];
  tools: readonly string[];
};

export const fdeIntro =
  "Five projects for invented companies, on synthetic data. Each hosted demo replays recorded model decisions against live tools.";

export const fdeProjects: readonly FdeProject[] = [
  {
    id: "faultline-rca",
    name: "Faultline",
    kind: "Incident root-cause analysis",
    problem: "Finds the cause of an incident at an invented online grocer, with the evidence behind every sentence.",
    points: [
      "A second agent in a fresh context tries to knock down the first agent's draft cause.",
      "A deterministic checker drops or downgrades any claim whose cited evidence is missing or misquoted.",
    ],
    tools: ["TypeScript", "Next.js", "MCP", "SQLite", "Claude Code"],
  },
  {
    id: "plainquery-bi",
    name: "Plainquery",
    kind: "Governed analytics",
    problem: "Answers questions about parcel-locker data in plain language, using metric definitions the business has agreed.",
    points: [
      "Metrics are defined once in YAML. Every generated query is parsed and checked by a guard before DuckDB runs it.",
      "Each number in an answer must trace to a cell of the result, or the answer is withheld.",
    ],
    tools: ["Python", "DuckDB", "sqlglot", "FastAPI", "MCP"],
  },
  {
    id: "specgate-dev",
    name: "Specgate",
    kind: "Guardrails for a coding agent",
    problem: "Keeps a coding agent to a spec that a person has approved, before it writes tests or code.",
    points: [
      "The rules are Claude Code hooks, not prompts. A hook that errors denies the call.",
      "The approval is bound to the hash of the spec text, so an edited spec needs a new approval.",
    ],
    tools: ["Claude Code hooks", "Claude Code skills", "Node.js", "Next.js", "Java"],
  },
  {
    id: "citebase-kb",
    name: "Citebase",
    kind: "Cited knowledge search",
    problem: "Finds answers in an invented logistics company's documents, with a quote and page for each claim.",
    points: [
      "Search is limited by the asker's role, and a document outside that role is never a candidate.",
      "A checker confirms each quote against the cited passage and flags sources that have been superseded.",
    ],
    tools: ["Python", "FastAPI", "NumPy", "BM25", "MCP"],
  },
  {
    id: "signoff-ops",
    name: "Signoff Ops",
    kind: "Gated agent writes",
    problem: "Drafts a bug triage for an invented freight carrier and holds every write until a person approves it.",
    points: [
      "An approval is bound to a hash of the exact arguments, so a changed call needs a new approval.",
      "Writes carry idempotency keys and a hash-chained journal, so a retry never doubles an effect.",
    ],
    tools: ["TypeScript", "Next.js", "MCP", "Zod", "Claude Code"],
  },
];

const owner = "hasnaat93";

export const demoUrl = (id: FdeProject["id"]) => `https://${id}.vercel.app`;
export const codeUrl = (id: FdeProject["id"]) => `https://github.com/${owner}/${id}`;
