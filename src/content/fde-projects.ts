/**
 * Five forward deployed and agentic engineering projects. Each lives in its own repository and has its own hosted demo.
 * Facts here come from the repositories' committed code and docs. The data in all five is synthetic and the companies
 * are invented. The hosted demos replay recorded model decisions, with the tools and rules running live. Specgate
 * has no tools: its site replays recorded Claude Code runs and runs its gate live.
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
  "Five projects for invented companies, on synthetic data. The hosted demos replay recorded model decisions and call no model. Tools and rules run live. Specgate runs its gate live on recorded Claude Code runs.";

export const fdeProjects: readonly FdeProject[] = [
  {
    id: "faultline-rca",
    name: "Faultline",
    kind: "Incident root-cause analysis",
    problem: "Investigates an incident at an invented online grocer and writes up a cause, or says the evidence is not enough. Claims carry cited quotes and a label for how well they are supported.",
    points: [
      "A second agent in a fresh context tries to knock down the first agent's draft cause.",
      "A deterministic checker compares each cited quote with the evidence it cites. A confirmed or likely claim without enough valid citations is downgraded or dropped.",
    ],
    tools: ["TypeScript", "Next.js", "MCP", "SQLite", "Claude Code"],
  },
  {
    id: "plainquery-bi",
    name: "Plainquery",
    kind: "Governed analytics",
    problem: "Answers questions about parcel-locker data in plain language, using metric definitions kept in one YAML file.",
    points: [
      "Metrics are defined once in YAML. Every generated query is parsed and checked by a guard before DuckDB runs it.",
      "Each number in an answer must trace to a result cell or to a figure the server computes from cells, or the answer is withheld.",
    ],
    tools: ["Python", "DuckDB", "sqlglot", "FastAPI", "MCP"],
  },
  {
    id: "specgate-dev",
    name: "Specgate",
    kind: "Guardrails for a coding agent",
    problem: "Keeps a coding agent to a spec that a person has approved, before it writes tests or code.",
    points: [
      "The rules are Claude Code hooks, not prompts. If the hook hits an error while it checks a tool call, the call is denied.",
      "The approval is bound to the hash of the spec text, so an edited spec needs a new approval.",
    ],
    tools: ["Claude Code hooks", "Claude Code skills", "Node.js", "Next.js", "Java"],
  },
  {
    id: "citebase-kb",
    name: "Citebase",
    kind: "Cited knowledge search",
    problem: "Finds answers in an invented logistics company's documents, with a checked quote from the source behind each answer sentence it keeps.",
    points: [
      "Search is limited to the role it is called with, and a document outside that role is never a candidate. In the demo the role is a switch, not a login.",
      "A checker confirms each quote against the cited passage. It drops a sentence that relies only on superseded documents, unless the sentence says they are old.",
    ],
    tools: ["Python", "FastAPI", "NumPy", "BM25", "MCP"],
  },
  {
    id: "signoff-ops",
    name: "Signoff Ops",
    kind: "Gated agent writes",
    problem: "Drafts a bug triage for an invented freight carrier and holds every write it is allowed to make at an approval slip until the approver decides.",
    points: [
      "An approval is bound to a hash of the exact arguments, so a changed call needs a new approval.",
      "Writes carry host-made idempotency keys, so a retry against the simulated services does not repeat an effect. A hash-chained journal records every step.",
    ],
    tools: ["TypeScript", "Next.js", "MCP", "Zod", "Claude Code"],
  },
];

const owner = "hasnaat93";

export const demoUrl = (id: FdeProject["id"]) => `https://${id}.vercel.app`;
export const codeUrl = (id: FdeProject["id"]) => `https://github.com/${owner}/${id}`;
