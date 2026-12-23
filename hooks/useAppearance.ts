"use client";

import { useSyncExternalStore } from "react";
import { useSystemStore } from "@/store/systemStore";

const LIGHT_QUERY = "(prefers-color-scheme: light)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(LIGHT_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** The appearance in effect, with "auto" resolved to the device setting. */
export const useAppearance = (): "light" | "dark" => {
  const appearance = useSystemStore((s) => s.appearance);
  const deviceIsLight = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(LIGHT_QUERY).matches,
    () => false
  );
  if (appearance !== "auto") return appearance;
  return deviceIsLight ? "light" : "dark";
};
