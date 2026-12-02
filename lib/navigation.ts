"use client";

import { track } from "@/lib/analytics";
import type Lenis from "lenis";
import { useCallback } from "react";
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

  const top = window.scrollY + el.getBoundingClientRect().top - 28;
  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1.4;
  scrollToY(top, duration);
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
    lenis.scrollTo(y, { duration, immediate: duration === 0 });
  } else {
    window.scrollTo({ top: y, behavior: duration === 0 ? "instant" : "smooth" });
  }
};

/**
 * Returns a handler that smooth-scrolls (via Lenis) to a homepage section
 * by id, using its fragment when starting on another route.
 */
export const useSectionNavigation = () => {
  const pathname = usePathname();
  const router = useRouter();

  return useCallback((id: string) => {
    if (pathname !== "/") {
      track("section_navigated", { section: id });
      router.push(`/#${encodeURIComponent(id)}`);
    } else {
      scrollToSection(id);
    }
  }, [pathname, router]);
};