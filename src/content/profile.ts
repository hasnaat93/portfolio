/** Identity, contact details and CV files. Everything here comes from the CVs or the project brief. */

export const profile = {
  name: "Hasnat Ahmed",
  headline: "Software Engineer | AI Engineering & Data Science",
  intro:
    "I build AI agents and test them against real engineering tickets, and the SQL, pipelines and reports that make data useful.",
  location: "Lahore, Pakistan",
  email: "hasnaat93@gmail.com",
} as const;

export const socials = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/hasnaat93/" },
  { id: "github", label: "GitHub", href: "https://github.com/hasnaat93" },
] as const;

export type Cv = {
  id: string;
  label: string;
  /** Path inside /public. Replace the PDF at this path to update the download. */
  href: string;
  fileName: string;
};

export const cvs: readonly Cv[] = [
  {
    id: "ai",
    label: "AI engineering & data science",
    href: "/cv/Hasnat-Ahmed-AI-Engineer-Data-Science-CV.pdf",
    fileName: "Hasnat-Ahmed-AI-Engineer-Data-Science-CV.pdf",
  },
  {
    id: "bi",
    label: "BI & data engineering",
    href: "/cv/Hasnat-Ahmed-BI-Engineer-CV.pdf",
    fileName: "Hasnat-Ahmed-BI-Engineer-CV.pdf",
  },
  {
    id: "fde",
    label: "Forward deployed engineering",
    href: "/cv/Hasnat-Ahmed-Forward-Deployed-Engineer-CV.pdf",
    fileName: "Hasnat-Ahmed-Forward-Deployed-Engineer-CV.pdf",
  },
];

/** The CV that the one-click "Download My CV" button serves. Change the id to switch the default. */
const DEFAULT_CV_ID: Cv["id"] = "ai";

export const defaultCv: Cv = cvs.find((cv) => cv.id === DEFAULT_CV_ID) ?? cvs[0];

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
] as const;
