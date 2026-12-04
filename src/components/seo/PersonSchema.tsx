// Person + WebSite JSON-LD for the homepage / root layout.
// Drop this component into src/components/seo/PersonSchema.tsx and
// render <PersonSchema /> inside the root layout's <body> (or on the
// homepage). It changes no visible UI.
//
// sameAs profiles verified 2026-12-04 against the site's own
// src/utils/constants.ts (linkedin / x entries).

const SITE_URL = "https://ishtiaqrobin.vercel.app";

export default function PersonSchema() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Ishtiaq Robin",
    url: SITE_URL,
    jobTitle: "AI-Driven Software Engineer",
    description:
      "AI-Driven Software Engineer and AI automation builder. Builds full-stack web applications with Next.js, React, TypeScript, Express, Prisma and PostgreSQL, and AI-powered content and commerce automation systems.",
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "AI automation",
      "LLM orchestration",
      "Amazon affiliate content systems",
      "Web development",
      "UI/UX design",
      "Design systems",
    ],
    sameAs: [
      "https://github.com/ishtiaqrobin",
      "https://www.youtube.com/@SmartPicks36",
      "https://www.youtube.com/@ishtiaq_robin",
      "https://www.linkedin.com/in/ishtiaqrobin",
      "https://x.com/ishtiaq_robin",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Ishtiaq Robin",
    publisher: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
