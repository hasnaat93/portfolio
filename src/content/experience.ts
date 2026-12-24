export type Role = {
  id: string;
  company: string;
  /** Short name used on the time axis. */
  short: string;
  title: string;
  location: string;
  /** Display range, written out. */
  period: string;
  /** Decimal years used to draw the role to scale on the time axis. `null` means ongoing. */
  start: number;
  end: number | null;
  summary: string;
  points: readonly string[];
  tools: readonly string[];
};

/** Decimal year for the start of a month (1 = January). */
const at = (year: number, month: number) => year + (month - 1) / 12;

/** Extent of the time axis. Extend `end` when a new year should appear. */
export const axis = { start: 2023, end: 2027 } as const;

export const roles: readonly Role[] = [
  {
    id: "i2c",
    company: "i2c Inc.",
    short: "i2c Inc.",
    title: "Software Engineer",
    location: "Lahore, Pakistan",
    period: "June 2024 – Present",
    start: at(2024, 6),
    end: null,
    summary: "FinTech reporting, analytics and payment services on large-scale financial datasets.",
    points: [
      "Design and maintain reports, dashboards and analytics on payments, billing and fee collection.",
      "Write and optimize complex SQL across Greenplum, Informix and MySQL to improve report performance and resolve production data issues.",
      "Build ETL processes and batch schedulers for time-sensitive financial data, with validation, cleansing and monitoring.",
      "Develop Java Spring Boot microservices and OAuth2/JWT-secured REST APIs for the Credit Card Payment Distribution Platform (CCPD).",
      "Build Claude Code agents that investigate defects, and Claude skills that turn business requirements into technical designs.",
    ],
    tools: ["Java", "Spring Boot", "Greenplum", "Informix", "MySQL", "Python", "Claude Code"],
  },
  {
    id: "vietnam",
    company: "Vietnam-based startup",
    short: "Vietnam",
    title: "Solution Consultant, Analytics Engineer",
    location: "Remote",
    period: "October 2023 – Present",
    start: at(2023, 10),
    end: null,
    summary: "Embedded technical consultant, turning business needs into architecture and working analytics.",
    points: [
      "Design and deploy real-time analytics and automated dashboards on large cryptocurrency and KOL (influencer) datasets.",
      "Build collection, transformation and aggregation pipelines in Python and MongoDB, with monitoring and error handling.",
      "Optimized large-scale ingestion and aggregation workflows, reducing query latency and improving analytics performance by 25%.",
      "Architected an AI-based smart camera video management system for local edge deployment, including its client-facing documentation.",
    ],
    tools: ["Python", "MongoDB", "Real-time analytics", "Solution architecture"],
  },
  {
    id: "directfn",
    company: "DirectFN",
    short: "DirectFN",
    title: "Software Engineering Intern",
    location: "Lahore, Pakistan",
    period: "June 2023 – August 2023",
    start: at(2023, 6),
    end: at(2023, 9),
    summary: "Data models and reporting for an Admin User Management System.",
    points: [
      "Implemented data models and reporting features in Angular, .NET and MySQL.",
      "Contributed to database normalization and query optimization for faster, scalable data access.",
    ],
    tools: ["Angular", ".NET", "MySQL"],
  },
];
