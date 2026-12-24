import { courses, credentials } from "@/content/credentials";
import { roles } from "@/content/experience";
import { profile, socials } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { siteUrl } from "@/lib/site";

/** Tells search engines who the page is about, using the same content the page shows. */
export function StructuredData() {
  const [award, degree] = credentials;
  const employer = roles[0].company;

  const person = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      jobTitle: roles[0].title,
      description: profile.intro,
      email: `mailto:${profile.email}`,
      url: siteUrl,
      sameAs: socials.map(({ href }) => href),
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      worksFor: { "@type": "Organization", name: employer },
      alumniOf: { "@type": "CollegeOrUniversity", name: degree.issuer },
      award: `${award.title}, ${award.issuer}`,
      knowsAbout: skillGroups.flatMap(({ skills }) => skills),
      hasCredential: courses
        .filter(({ verifyUrl }) => verifyUrl)
        .map(({ title, verifyUrl, issued }) => ({
          "@type": "EducationalOccupationalCredential",
          name: title,
          credentialCategory: "Course completion badge",
          url: verifyUrl,
          dateCreated: issued,
          recognizedBy: { "@type": "Organization", name: "Anthropic" },
        })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
