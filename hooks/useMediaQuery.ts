"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Whether a media query matches; false while rendering on the server. */
export const useMediaQuery = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
};

/** Whether the main pointer is a mouse or trackpad; false on phones and on the server. */
export const useFinePointer = () => useMediaQuery("(pointer: fine)");
