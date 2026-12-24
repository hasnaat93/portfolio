export type Project = {
  id: "enterprise-plus" | "analytics-bots" | "issue-analysis";
  name: string;
  kind: string;
  summary: string;
  points: readonly string[];
  tools: readonly string[];
  /** Describes the abstract render for screen readers. */
  visualAlt: string;
};

export const projects: readonly Project[] = [
  {
    id: "enterprise-plus",
    name: "Enterprise Plus",
    kind: "ERP system",
    summary: "An ERP platform for small and medium-sized businesses, with analytics built into inventory and sales.",
    points: [
      "Inventory and point-of-sale data modules that let businesses track sales trends, optimize stock levels and generate performance reports.",
      "An integrated reporting system with role-based dashboards, built in C#, .NET and Angular.",
    ],
    tools: ["C#", ".NET", "Angular", "MySQL"],
    visualAlt: "Abstract render of titanium blocks in a grid, rising to different heights like stock levels.",
  },
  {
    id: "analytics-bots",
    name: "Data Analytics Bots",
    kind: "Real-time Telegram analytics",
    summary: "Real-time pipelines that follow cryptocurrency markets and influencer engagement metrics as they move.",
    points: [
      "Python pipelines that collect, transform and aggregate market and engagement data, stored in MongoDB.",
      "Monitoring and error handling throughout, so the numbers stay accurate and the pipelines stay reliable.",
    ],
    tools: ["Python", "MongoDB", "Telegram"],
    visualAlt: "Abstract render of scattered metal spheres settling into ordered rows.",
  },
  {
    id: "issue-analysis",
    name: "Agentic Issue Analysis",
    kind: "i2c Inc., in progress",
    summary: "A multi-agent Claude Code workflow that investigates software defects and recommends fixes.",
    points: [
      "An investigator agent traces the likely root cause, then an independent reviewer agent checks its findings.",
      "Evaluated against real engineering tickets and predefined scenarios, with MCP-related integrations.",
    ],
    tools: ["Claude Code", "Multi-agent workflow", "MCP"],
    visualAlt: "Abstract render of a dense array of metal plates with one lit plate framed by two rings.",
  },
];
