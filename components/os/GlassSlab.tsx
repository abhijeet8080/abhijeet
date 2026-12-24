"use client";

import { useEffect, useRef } from "react";
import { GlassLayer, GlassStyles, type GlassOptics } from "@/components/liquid-glass/glass-layer";
import { useAnimatedGraphics } from "@/hooks/useAnimatedGraphics";
import { useFinePointer, useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import styles from "./GlassSlab.module.css";

// One even piece of glass: its rim bends the page, and its tint and softness run
// from edge to edge. Nothing is laid over it, or it stops looking like glass.
const SLAB: GlassOptics = {
  bendMode: "bezel",
  refraction: 2,
  dispersion: 0.4,
  clearBlur: 0,
  clearBlurEdge: 0.6,
  saturation: 1.25,
  rimShine: 0.9,
  light: 0,
  shadow: 0,
  cursorLight: false,
};

/** What floats above the desktop, and so is never seen through the glass. */
const ABOVE = "[data-os-chrome]:not([data-on-desktop]), [data-sonner-toaster]";
/** Panels hold text, so only the wallpaper shows through them, never the text of the page or another window. */
const BEHIND_PANELS = "[data-os-chrome], [data-app-window], #app-content, [data-sonner-toaster]";

// Everything on the desktop is this same clear glass.
const CLEAR = { tint: 0.12, blur: 2, optics: { ...SLAB, tintColor: "#ffffff" } };

interface GlassSlabProps {
  tint: number;
  /** Softens what shows through, in px. */
  blur: number;
  optics: GlassOptics;
  enabled?: boolean;
  /** Swell under the pointer, as a button does. */
  swell?: boolean;
  /** Follow the moving wallpaper. Off, it redraws only on scroll or movement. */
  live?: boolean;
  /** Selector for what the glass leaves out. */
  except?: string;
}

/**
 * Turns the element it is the first child of into liquid glass. The element
 * keeps its plain frosted look where WebGL is missing or the visitor asked for
 * less transparency.
 */
const GlassSlab = ({ tint, blur, optics, enabled = true, swell = false, live = true, except = ABOVE }: GlassSlabProps) => {
  const wallpaperMoves = useAnimatedGraphics("video");
  const lessTransparency = useMediaQuery("(prefers-reduced-transparency: reduce)");

  return (
    <GlassLayer
      material="clear"
      swell={swell}
      pull={false}
      tint={tint}
      blur={blur}
      optics={optics}
      live={live && wallpaperMoves}
      except={except}
      disabled={!enabled || lessTransparency}
    />
  );
};

/**
 * The same clear glass in plain CSS, for touch screens. The browser moves it
 * together with the page, where drawn glass is redrawn a moment after each
 * scroll and so trembles on a phone. Its edge does not bend the wallpaper.
 */
const TouchGlass = ({ soft }: { soft: boolean }) => {
  const ref = useRef<HTMLSpanElement>(null);

  // Hands the host over to the glass, as the drawn kind does once it is ready.
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return;
    host.dataset.glassReady = "";
    return () => {
      delete host.dataset.glassReady;
    };
  }, []);

  return (
    <>
      <GlassStyles />
      <span ref={ref} aria-hidden className={cn(styles.touchGlass, soft && styles.soft)} />
    </>
  );
};

/** Drawn glass for a mouse, CSS glass for touch. */
const DesktopGlass = ({ swell, soft = false }: { swell?: boolean; soft?: boolean }) =>
  useFinePointer() ? <GlassSlab {...CLEAR} swell={swell} /> : <TouchGlass soft={soft} />;

/**
 * For windows, Spotlight, menus and cards. Always drawn, since CSS glass cannot
 * hide the page's text behind a panel. On touch it does not follow the wallpaper.
 */
export const PanelGlass = ({ live = true, enabled }: Pick<GlassSlabProps, "enabled" | "live">) => {
  const finePointer = useFinePointer();
  return <GlassSlab {...CLEAR} except={BEHIND_PANELS} enabled={enabled} live={live && finePointer} />;
};

/** For the menu bar and the dock. Page text scrolls under them, so they soften it. */
export const BarGlass = () => <DesktopGlass soft />;

/** For cards that belong to the page and sit on the open wallpaper. */
export const WidgetGlass = () => <DesktopGlass />;

/** For buttons on the wallpaper: the same glass, which swells under the pointer. */
export const ButtonGlass = () => <DesktopGlass swell />;

/** Glass bends what is behind it, so it has to redraw when its element moves. */
export const redrawGlass = (host: Element | null) =>
  host?.dispatchEvent(new Event("glass-measure"));
