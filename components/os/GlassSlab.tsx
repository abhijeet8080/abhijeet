"use client";

import { GlassLayer, type GlassOptics } from "@/components/liquid-glass/glass-layer";
import { useAnimatedGraphics } from "@/hooks/useAnimatedGraphics";
import { useAppearance } from "@/hooks/useAppearance";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import styles from "./DesktopChrome.module.css";

// A clear slab that bends the page at its rim. Frost laid over it melts away there.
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

const PANEL_TINT = {
  dark: { tint: 0.14, optics: { ...SLAB, tintColor: "#16181c" } },
  light: { tint: 0.2, optics: { ...SLAB, tintColor: "#ffffff" } },
};

// The dock and menu bar get their color from the frost that lies over the slab.
const BAR_TINT = { tint: 0.05, optics: { ...SLAB, tintColor: "#ffffff" } };

interface GlassSlabProps {
  tint: number;
  optics: GlassOptics;
  enabled?: boolean;
  /** Follow the moving wallpaper. Off, it redraws only on scroll or movement. */
  live?: boolean;
}

/**
 * Turns the element it is the first child of into liquid glass. The element
 * keeps its plain frosted look where WebGL is missing or the visitor asked for
 * less transparency.
 */
const GlassSlab = ({ tint, optics, enabled = true, live = true }: GlassSlabProps) => {
  const wallpaperMoves = useAnimatedGraphics("video");
  const lessTransparency = useMediaQuery("(prefers-reduced-transparency: reduce)");

  return (
    <GlassLayer
      material="clear"
      swell={false}
      tint={tint}
      optics={optics}
      live={live && wallpaperMoves}
      except={ABOVE}
      disabled={!enabled || lessTransparency}
    />
  );
};

/** For windows, Spotlight and cards: follows the light or dark appearance. */
export const PanelGlass = (props: Pick<GlassSlabProps, "enabled" | "live">) => (
  <>
    <GlassSlab {...PANEL_TINT[useAppearance()]} {...props} />
    <div className={styles.panelFrost} aria-hidden />
  </>
);

export const BarGlass = () => <GlassSlab {...BAR_TINT} />;

/** Glass bends what is behind it, so it has to redraw when its element moves. */
export const redrawGlass = (host: Element | null) =>
  host?.dispatchEvent(new Event("glass-measure"));
