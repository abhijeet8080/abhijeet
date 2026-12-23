"use client";

import { useSyncExternalStore } from "react";

const animationStore = (query: string) => ({
  subscribe(onChange: () => void) {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    document.addEventListener("visibilitychange", onChange);
    return () => {
      media.removeEventListener("change", onChange);
      document.removeEventListener("visibilitychange", onChange);
    };
  },
  getSnapshot: () => !document.hidden && window.matchMedia(query).matches,
});

const still = () => false;
const motion = "(prefers-reduced-motion: no-preference)";
const stores = {
  // Reserve WebGL for larger screens. Muted inline video also works on phones.
  webgl: animationStore(`(min-width: 768px) and ${motion}`),
  video: animationStore(motion),
  static: { subscribe: () => () => {}, getSnapshot: still },
};

export const useAnimatedGraphics = (kind: keyof typeof stores = "webgl") => {
  const { subscribe, getSnapshot } = stores[kind];
  return useSyncExternalStore(subscribe, getSnapshot, still);
};
