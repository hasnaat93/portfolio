export const about = {
  title: "From the table to the dashboard",
  paragraphs: [
    "Most of my work sits where backend systems and reporting meet. At i2c I write Java Spring Boot services for a credit card payment distribution platform, and build the SQL, ETL jobs and dashboards that report on payments, billing and fee collection.",
    "I also consult for a startup in Vietnam on real-time analytics in Python and MongoDB. Lately I have been building Claude Code agents that investigate defects, with a second agent reviewing what the first one finds.",
  ],
} as const;

export type Layer = {
  id: "agents" | "reporting" | "services" | "pipelines" | "storage";
  name: string;
  detail: string;
};

/**
 * The layers of the 3D stack, listed top to bottom as they appear on screen.
 * "agents" labels the core that runs through all four tiers.
 */
export const layers: readonly Layer[] = [
  {
    id: "agents",
    name: "Agents",
    detail: "Claude Code workflows that investigate defects and recommend fixes.",
  },
  {
    id: "reporting",
    name: "Reporting",
    detail: "BI dashboards and enterprise reports on payments, billing and fees.",
  },
  {
    id: "services",
    name: "Services",
    detail: "Java Spring Boot microservices and secured REST APIs for payments.",
  },
  {
    id: "pipelines",
    name: "Pipelines",
    detail: "ETL jobs and batch schedulers, with Python automating the analysis.",
  },
  {
    id: "storage",
    name: "Storage",
    detail: "Complex SQL, optimized across Greenplum, Informix and MySQL.",
  },
];
