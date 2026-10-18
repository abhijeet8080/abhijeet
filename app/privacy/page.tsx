import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { constructMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constant/seo";
import { AnalyticsPreference } from "@/components/analytics/AnalyticsPreference";
import { profile } from "@/constant";

export const metadata: Metadata = constructMetadata(PAGE_SEO.privacy);

const LAST_UPDATED = "2026-10-18";

export default function PrivacyPage() {
  const jsonLd = generateBreadcrumbJsonLd([
    { name: "Privacy", url: "/privacy" },
  ]);

  return (
    <main className="relative z-10 min-h-screen">
      {/* Readability scrim — keeps text legible over any wallpaper */}
      <div className="absolute inset-0 bg-black/55 backdrop-blur-md" aria-hidden />

      <div className="relative mx-auto w-full max-w-3xl px-6 pb-28 pt-16 md:px-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-accent" />
          Back to abhi os
        </Link>

        <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {"// Privacy"}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-primary sm:text-5xl">
          Privacy policy
        </h1>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Last updated {LAST_UPDATED}
        </p>

        <div className="mt-8 flex flex-col gap-8">
          <section>
            <h2 className="font-heading text-lg font-bold text-primary">
              What this site is
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/80">
              abhijeetkadam.in is the personal portfolio of {profile.name.full},
              a Next.js application deployed on Vercel. It has no user
              accounts, no e-commerce, and no third-party advertising. This
              policy covers contact submissions and optional usage analytics.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-primary">
              What the contact form collects
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/80">
              Submitting the contact form on the homepage sends your name,
              email address, stated reason for contacting, and message
              to {profile.email} via the configured email provider. Form contents
              are not sent to analytics or saved in an application database.
              If email delivery fails, the submission is discarded and
              not retried or logged anywhere beyond a server error log used
              only for debugging delivery failures.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-primary">
              Cookies & tracking
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/80">
              When configured, PostHog receives page views, section views,
              public link and button clicks, contact-form completion events,
              and performance measurements. IP-based location is approximate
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
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-primary">
              Hosting & infrastructure
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/80">
              The site is hosted on Vercel, which processes standard request
              metadata (IP address, user agent) as part of serving any web
              request — see{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Vercel&apos;s privacy policy
              </a>{" "}
              for how that&apos;s handled at the infrastructure level. This site
              does not read, log, or act on that data itself.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-primary">
              Contact & data requests
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/80">
              For questions about contact emails, usage analytics, or data
              requests, reach out at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-accent hover:underline"
              >
                {profile.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
