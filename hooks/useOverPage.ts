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

/** Whether the page's sections, and not the hero, fill the screen. */
export const useOverPage = () =>
  useSyncExternalStore(
    subscribe,
    () => window.scrollY > window.innerHeight / 2,
    () => false
  );

/** Whether the dark footer of the home page has reached the menu bar. */
export const useOverDimmedPage = () =>
  useSyncExternalStore(
    subscribe,
    () => {
      const dimmed = document.querySelector("[data-dimmed-page]");
      return !!dimmed && dimmed.getBoundingClientRect().top < 0;
    },
    () => false
  );
