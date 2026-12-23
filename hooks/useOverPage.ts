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

/** Whether the page's sections, and not the open wallpaper, fill the screen. */
export const useOverPage = () =>
  useSyncExternalStore(
    subscribe,
    () => window.scrollY > window.innerHeight / 2,
    () => false
  );
