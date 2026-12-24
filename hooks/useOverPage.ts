"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
};

/** Whether the page has scrolled up under the menu bar. The hero leaves room for half a screen. */
export const useOverPage = (hasHero: boolean) =>
  useSyncExternalStore(
    subscribe,
    () => window.scrollY > (hasHero ? window.innerHeight / 2 : 16),
    () => false
  );
