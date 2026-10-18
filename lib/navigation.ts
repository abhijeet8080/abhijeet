"use client";

import { track } from "@/lib/analytics";
import type Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";

const getLenis = (): Lenis | undefined =>
  typeof window === "undefined"
    ? undefined
    : (window as unknown as { lenis?: Lenis }).lenis;

/**
 * Scrolls to a section by element id, using the global Lenis instance
 * when available (falls back to native smooth scrolling).
 */
export const scrollToSection = (id: string) => {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  track("section_navigated", { section: id });

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { offset: -28, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

export const scrollToTop = () => {
  if (typeof window === "undefined") return;

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.4 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

/** Scrolls to an absolute Y position through Lenis when available. */
export const scrollToY = (y: number, duration = 1.2) => {
  if (typeof window === "undefined") return;

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(y, { duration });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};

/**
 * Returns a handler that smooth-scrolls (via Lenis) to a homepage section
 * by id, navigating back to "/" first when on another route (e.g. /blog).
 */
export const useSectionNavigation = () => {
  const pathname = usePathname();
  const router = useRouter();

  return (id: string) => {
    if (pathname !== "/") {
      router.push("/");
      setTimeout(() => scrollToSection(id), 450);
    } else {
      scrollToSection(id);
    }
  };
};