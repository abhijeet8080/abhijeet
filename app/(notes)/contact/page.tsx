import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AppTile } from "@/components/common/app-tile";
import { Note, NoteLink } from "@/components/sections/notes";
import { constructMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constant/seo";
import { profile, socials } from "@/constant";

export const metadata: Metadata = constructMetadata(PAGE_SEO.contact);

export default function ContactPage() {
  const jsonLd = generateBreadcrumbJsonLd([
    { name: "Contact", url: "/contact" },
  ]);

  return (
    <Note title="Get in touch">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <p>
        {profile.name.first} is always open to discussing new projects,
        creative ideas, or opportunities to be part of your vision — whether
        that&apos;s a full-time role, a contract engagement, or a quick
        technical question about one of the projects on this site. The
        fastest way to reach him is email; for a quicker back-and-forth,
        LinkedIn works too. He&apos;s based in {profile.curr_location.city},{" "}
        {profile.curr_location.state}, India, and works with teams across
        time zones.
      </p>

      <ul className="divide-y divide-[rgb(var(--wall-ink)/0.25)] border-y border-[rgb(var(--wall-ink)/0.25)]">
        {socials.map(({ name, handle, url, icon }) => {
          const row = (
            <>
              <AppTile mark={icon} tile="#1F2328" className="size-8 sm:size-7" />
              <span className="flex min-w-0 flex-1 flex-col leading-snug sm:flex-row sm:items-center sm:gap-3">
                <span className="font-semibold sm:w-24">{name}</span>
                <span className="text-[0.95rem] wrap-anywhere">{handle}</span>
              </span>
            </>
          );
          return (
            <li key={name}>
              {url ? (
                <a
                  href={url}
                  {...(url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex min-h-15 items-center gap-3 rounded-md sm:min-h-11 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current"
                >
                  {row}
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                </a>
              ) : (
                <span className="flex min-h-15 items-center gap-3 sm:min-h-11">{row}</span>
              )}
            </li>
          );
        })}
      </ul>

      <p>
        Prefer a form? The interactive contact form on the{" "}
        <NoteLink href="/#contact">homepage</NoteLink> sends straight to{" "}
        {profile.email} — see the <NoteLink href="/privacy">privacy policy</NoteLink>{" "}
        for what happens to what you submit there.
      </p>
    </Note>
  );
}
