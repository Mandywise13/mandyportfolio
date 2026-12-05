import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import {
  About,
  Education,
  Experience,
  Projects,
  Services,
  Skills,
} from "@/components/site/Sections";
import { contact, profile } from "@/content/site";

const title = "Isoughie Mandela Daniel - AI & Automation Specialist";
const description =
  "AI & Automation Specialist and Senior Data Analyst in Port Harcourt, Nigeria. Workflow automation, AI agents, Power BI dashboards, data analytics and training.";

export const Route = createFileRoute("/")({
  // ?service=... pre-selects "Service Required" in the contact form.
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = search["service"];
    return typeof service === "string" ? { service } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.titles,
          email: `mailto:${contact.email}`,
          telephone: contact.phone,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Port Harcourt",
            addressCountry: "NG",
          },
          sameAs: [contact.github, contact.linkedin],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { service } = Route.useSearch();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Education />
        <Contact service={service} />
      </main>
      <Footer />
    </>
  );
}
