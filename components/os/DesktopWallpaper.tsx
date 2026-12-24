"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useAnimatedGraphics } from "@/hooks/useAnimatedGraphics";
import { useWallpaperStore } from "@/store/wallpaperStore";
import { WallpaperPreview } from "./WallpaperPreview";
import { useAccentStore } from "@/store/accentStore";
import {
  DEFAULT_ACCENT,
  DEFAULT_OS_ACCENT,
  DEFAULT_PALETTE,
  getWallpaper,
} from "@/constant/wallpapers";
import {
  extractDominantAccent,
  extractDominantPalette,
  extractDockTint,
  type AccentPair,
} from "@/lib/dominantColor";

interface CachedAccent {
  pair: AccentPair;
  /** Colors sampled from the video or its still frame. */
  palette: string[];
}

// Per-wallpaper-id memo so re-selecting a wallpaper doesn't re-sample pixels.
const accentCache = new Map<string, CachedAccent>();

const dockTintCache = new Map<string, string>();

/** Lets the dock glass take on the colors of the wallpaper beneath it. */
const applyDockTint = (tint: string) =>
  document.documentElement.style.setProperty("--dock-tint", tint);

const applyAccent = (pair: AccentPair, palette?: string[]) => {
  const root = document.documentElement;
  root.style.setProperty("--accent", pair.accent);
  root.style.setProperty("--ring", pair.accent);
  root.style.setProperty("--os-accent", pair.osAccent);
  // Mirror into JS-reachable state for components that need the raw value
  // (e.g. feeding a shader's `colors` prop) rather than the CSS variable.
  useAccentStore.getState().setAccent(pair, palette?.length ? palette : undefined);
};

/** Accent + wallpaper-matched palette sampled from a decoded image/video. */
const sampleMedia = (el: HTMLImageElement | HTMLVideoElement): CachedAccent | null => {
  const pair = extractDominantAccent(el);
  if (!pair) return null;
  return { pair, palette: extractDominantPalette(el) ?? [] };
};

export const DesktopWallpaper = () => {
  const wallpaper = useWallpaperStore((s) => getWallpaper(s.currentId));

  // Keep the outgoing server-rendered poster still while saved preferences load.
  const playVideo = useAnimatedGraphics("video");

  // Apply the cached palette or the default colors until the media is decoded.
  useEffect(() => {
    const cached = accentCache.get(wallpaper.id);
    applyAccent(
      cached?.pair ?? { accent: DEFAULT_ACCENT, osAccent: DEFAULT_OS_ACCENT },
      cached?.palette ?? DEFAULT_PALETTE
    );
    // Until the media decodes, the dock keeps the outgoing tint and then fades.
    const dockTint = dockTintCache.get(wallpaper.id);
    if (dockTint) applyDockTint(dockTint);
    // Recolors everything that sits on the wallpaper; see --wall-ink in globals.css.
    document.documentElement.dataset.wallpaperInk = wallpaper.darkText ? "dark" : "light";
  }, [wallpaper]);

  const handleMediaReady = (el: HTMLImageElement | HTMLVideoElement) => {
    // During the exit animation the previous media can still finish loading.
    if (getWallpaper(useWallpaperStore.getState().currentId) !== wallpaper) return;
    const dockTint = extractDockTint(el, {
      width: window.innerWidth,
      height: window.innerHeight,
    });
    if (dockTint) {
      dockTintCache.set(wallpaper.id, dockTint);
      applyDockTint(dockTint);
    }
    if (accentCache.has(wallpaper.id)) return;
    const sampled = sampleMedia(el);
    if (sampled) {
      accentCache.set(wallpaper.id, sampled);
      applyAccent(sampled.pair, sampled.palette);
    }
  };

  return (
    // As tall as the screen without the address bar, so it keeps its size when a phone hides that bar.
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-50 h-lvh overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={wallpaper.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <WallpaperPreview
            wallpaper={wallpaper}
            mode={playVideo ? "video" : "still"}
            onMediaReady={handleMediaReady}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default DesktopWallpaper;
