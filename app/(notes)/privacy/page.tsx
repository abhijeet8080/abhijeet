import type { Metadata } from "next";
import { constructMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constant/seo";
import { Note, NoteLink, NoteSection } from "@/components/sections/notes";
import { AnalyticsPreference } from "@/components/analytics/AnalyticsPreference";
import { profile } from "@/constant";

export const metadata: Metadata = constructMetadata(PAGE_SEO.privacy);

const LAST_UPDATED = "2026-12-24";

export default function PrivacyPage() {
  const jsonLd = generateBreadcrumbJsonLd([
    { name: "Privacy", url: "/privacy" },
  ]);

  return (
    <Note title="Privacy policy" subtitle={`Last updated ${LAST_UPDATED}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <NoteSection title="What this site is">
        <p>
          abhijeetkadam.in is the personal portfolio of {profile.name.full},
          a Next.js application deployed on Vercel. It has no user
          accounts, no e-commerce, and no third-party advertising. This
          policy covers contact submissions and optional usage analytics.
        </p>
      </NoteSection>

      <NoteSection title="What the contact form collects">
        <p>
          Submitting the contact form on the homepage sends your name,
          email address, stated reason for contacting, and message
          to {profile.email} via the configured email provider. Form contents
          are not sent to analytics or saved in an application database.
          If email delivery fails, the submission is discarded and
          not retried or logged anywhere beyond a server error log used
          only for debugging delivery failures.
        </p>
      </NoteSection>

      <NoteSection title="Cookies & tracking">
        <p>
          When configured, PostHog receives page views, section views,
          public link and button clicks, contact-form completion events,
          performance measurements, and errors that break the page. Error
          reports hold the error message, where in the site&apos;s code it
          happened, and the page address; email addresses, long numbers,
          quoted text, and link parameters are removed from them first.
          IP-based location is approximate
          and can be affected by VPNs. PostHog processes network information
          to derive country and city; we do not request your device location
          or identify you by name. Form values and terminal input are
          excluded. Session replay and automatic text capture are disabled.
          Analytics identifiers are stored in session storage; no analytics
          cookies are configured. Your opt-out preference and desktop
          settings are stored locally in your browser. Do Not Track and
          Global Privacy Control disable collection.
        </p>
        <AnalyticsPreference />
      </NoteSection>

      <NoteSection title="Hosting & infrastructure">
        <p>
          The site is hosted on Vercel, which processes standard request
          metadata (IP address, user agent) as part of serving any web
          request — see{" "}
          <NoteLink
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vercel&apos;s privacy policy
          </NoteLink>{" "}
          for how that&apos;s handled at the infrastructure level. This site
          does not read, log, or act on that data itself.
        </p>
      </NoteSection>

      <NoteSection title="Contact & data requests">
        <p>
          For questions about contact emails, usage analytics, or data
          requests, reach out at{" "}
          <NoteLink href={`mailto:${profile.email}`}>{profile.email}</NoteLink>
          .
        </p>
      </NoteSection>
    </Note>
  );
}
