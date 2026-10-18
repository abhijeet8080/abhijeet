"use client";

import { useSyncExternalStore } from "react";

// Paint the CSS fallback first. Reserve continuous WebGL work for visible
// desktop tabs whose visitors haven't requested reduced motion.
const query = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    media.removeEventListener("change", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
};
const getSnapshot = () => window.matchMedia(query).matches && !document.hidden;
const getServerSnapshot = () => false;

export const useAnimatedGraphics = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
