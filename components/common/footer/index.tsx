"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { serif } from "@/app/fonts";
import { Widget } from "@/components/common/widget";
import { profile } from "@/constant/profile";
import { scrollToTop, useSectionNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy", href: "/privacy" },
];

// Dark text gets lost over dark grass, so there it sits on a light pill.
const pill = "rounded-full px-2.5 py-1 in-data-[wallpaper-ink=dark]:bg-white/45";

export const Footer = () => {
  const goToSection = useSectionNavigation();

  // Glide to sections of this page instead of the browser's instant jump.
  const glide = (event: MouseEvent, href: string) => {
    const section = href.split("#")[1];
    // Cmd, Ctrl, Shift and Alt clicks open the link as usual.
    if (!section || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goToSection(section);
  };

  return (
    <footer className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-8 pb-8 sm:px-8 lg:pt-16">
      {/* The copyright line below says the name to screen readers. */}
      <svg
        aria-hidden
        viewBox="0 0 1160 262"
        className={cn(
          serif.className,
          "block w-full overflow-visible fill-[rgb(var(--wall-ink))] transition-[fill] duration-700 select-none",
          "[filter:drop-shadow(0_0_2px_rgb(var(--wall-contrast)/0.7))_drop-shadow(0_1px_4px_rgb(var(--wall-contrast)/0.45))]"
        )}
      >
        <text y="205" fontSize="238" textLength="1160" lengthAdjust="spacingAndGlyphs">
          {profile.name.full}
        </text>
      </svg>

      <Widget className="mt-3 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 p-4 text-sm sm:p-4 lg:grid-cols-[1fr_auto_1fr] lg:rounded-full lg:py-2 lg:pr-2 lg:pl-5">
        <nav
          aria-label="Footer"
          className="col-span-full flex flex-wrap justify-center gap-x-1 gap-y-2 font-semibold sm:gap-x-2 lg:order-2 lg:col-span-1"
        >
          {LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={(event) => glide(event, href)}
              className={cn(pill, "underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current")}
            >
              {label}
            </Link>
          ))}
        </nav>
        <p className={cn(pill, "justify-self-start lg:order-1")}>
          © {new Date().getFullYear()} {profile.name.full}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="grid size-11 cursor-pointer place-items-center justify-self-end rounded-full bg-white/20 inset-ring inset-ring-[rgb(var(--wall-ink)/0.35)] outline-none hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-current lg:order-3"
        >
          <ArrowUp className="size-5" aria-hidden />
        </button>
      </Widget>
    </footer>
  );
};
