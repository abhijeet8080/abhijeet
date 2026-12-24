import type { Metadata } from "next";
import Link from "next/link";
import { NotFoundGame } from "@/components/mics/404";
import { wallHeading } from "@/components/common/wall-heading";
import { constructMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Page not found",
  description:
    "This page doesn't exist. Find your way to the homepage, projects, resume, or the site's machine-readable index below.",
  path: "/404",
  noIndex: true,
});

const RECOVERY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/sitemap.xml", label: "Sitemap" },
  { href: "/llms.txt", label: "llms.txt" },
];

export default function NotFound() {
  return (
    <main className="on-wallpaper relative z-10 flex min-h-screen flex-col items-center px-4 pt-14 pb-28 text-center tracking-normal [--wall-shadow-small:var(--wall-shadow-read)] sm:justify-center sm:px-10 lg:py-10">
      <h1 className={cn(wallHeading, "text-5xl text-balance sm:text-6xl")}>
        <span className="inline-block">Page not found,</span> let&apos;s play
      </h1>
      <p className="mt-3 mb-8 font-semibold text-pretty [text-shadow:var(--wall-shadow-small)] sm:text-lg">
        Flip matching icons in the 404 grid to clear the game and unlock your custom winner trophy!
      </p>

      <NotFoundGame />

      {/* Server-rendered recovery links — present in the raw HTML for
          crawlers and agents even without JavaScript. */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 font-semibold [text-shadow:var(--wall-shadow-small)]">
        <p>The page at this address doesn&apos;t exist (HTTP 404). Try one of these instead:</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-5">
          {RECOVERY_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-sm underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-2 focus-visible:ring-current"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
