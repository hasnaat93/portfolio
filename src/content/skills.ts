import type { Layer } from "./about";

export type SkillGroup = {
  id: string;
  name: string;
  /** Which layer of the stack the group belongs to. Lights up that layer in the card's glyph. */
  layer: Layer["id"] | "all";
  tint: "blue" | "violet" | "cyan";
  skills: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "backend",
    name: "Programming & Backend",
    layer: "services",
    tint: "blue",
    skills: ["Java", "Spring Boot", "REST APIs", "Python", "JavaScript", "C#", ".NET"],
  },
  {
    id: "databases",
    name: "Databases",
    layer: "storage",
    tint: "cyan",
    skills: ["MySQL", "PostgreSQL", "Greenplum", "Informix", "MongoDB"],
  },
  {
    id: "bi",
    name: "BI & Analytics",
    layer: "reporting",
    tint: "violet",
    skills: ["Power BI", "Tableau", "Metabase", "Inet Reporting Tool", "Data Visualization"],
  },
  {
    id: "data-engineering",
    name: "Data Engineering",
    layer: "pipelines",
    tint: "cyan",
    skills: ["ETL/ELT", "Data Warehousing", "Data Modeling", "Data Pipelines", "Batch Scheduling"],
  },
  {
    id: "agentic",
    name: "AI & Agentic Engineering",
    layer: "agents",
    tint: "violet",
    skills: ["Claude Code", "Claude Skills", "MCP", "Multi-Agent Workflows", "Agent Evaluation"],
  },
  {
    id: "cloud",
    name: "Cloud & Tools",
    layer: "all",
    tint: "blue",
    skills: ["AWS", "Git", "Docker", "Technical Documentation"],
  },
];
