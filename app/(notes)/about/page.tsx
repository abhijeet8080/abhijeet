import type { Metadata } from "next";
import Link from "next/link";
import { pill } from "@/components/common/pill";
import { Note, NoteSection } from "@/components/sections/notes";
import { constructMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constant/seo";
import { profile, experience } from "@/constant";

export const metadata: Metadata = constructMetadata(PAGE_SEO.about);

export default function AboutPage() {
  const jsonLd = generateBreadcrumbJsonLd([{ name: "About", url: "/about" }]);
  const current = experience.find((e) => e.current) ?? experience[0];

  return (
    <Note
      title={profile.name.full}
      subtitle={`${profile.work.title} at ${profile.work.company} · ${profile.curr_location.city}, ${profile.curr_location.state}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {profile.about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <NoteSection title="Current role">
        <p>
          Since {current.startDate.mm} {current.startDate.yyyy}, Abhijeet has
          been {current.role} at {current.company}, where he owns backend
          infrastructure and parts of the frontend for a B2B procurement
          platform — RFQ automation, vendor management, and a bidirectional
          sync with Microsoft Business Central.
        </p>
      </NoteSection>

      <NoteSection title="Education">
        <p>
          {profile.education.degree}, {profile.education.major} —{" "}
          {profile.education.uni}, {profile.education.location.city},{" "}
          {profile.education.location.state} ({profile.education.batch}).
        </p>
      </NoteSection>

      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/projects" className={pill}>See projects</Link>
        <Link href="/contact" className={pill}>Get in touch</Link>
      </div>
    </Note>
  );
}
