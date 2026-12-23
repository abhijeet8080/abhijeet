"use client";

import { GlassLayer, type GlassOptics } from "@/components/liquid-glass/glass-layer";
import { useAnimatedGraphics } from "@/hooks/useAnimatedGraphics";
import { useAppearance } from "@/hooks/useAppearance";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useOverPage } from "@/hooks/useOverPage";
import { getWallpaper } from "@/constant/wallpapers";
import { useWallpaperStore } from "@/store/wallpaperStore";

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

// Text sits on these, so the tint is only as strong as reading needs: light over
// the wallpaper, more over the page, whose cards are black in either appearance.
const PANEL = {
  dark: { tint: 0.46, largeTint: 0.48, pageTint: 0.5, optics: { ...SLAB, tintColor: "#16181c" } },
  light: { tint: 0.34, largeTint: 0.46, pageTint: 0.58, optics: { ...SLAB, tintColor: "#ffffff" } },
};

// The dock and the menu bar are the same clear glass.
const BAR = { tint: 0.12, blur: 2, optics: { ...SLAB, tintColor: "#ffffff" } };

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
}

/**
 * Turns the element it is the first child of into liquid glass. The element
 * keeps its plain frosted look where WebGL is missing or the visitor asked for
 * less transparency.
 */
const GlassSlab = ({ tint, blur, optics, enabled = true, swell = false, live = true }: GlassSlabProps) => {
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
      except={ABOVE}
      disabled={!enabled || lessTransparency}
    />
  );
};

/**
 * For windows, Spotlight and cards: follows the light or dark appearance.
 * Large ones cover more of the page, so they soften and tint it more.
 */
export const PanelGlass = ({
  large = false,
  ...props
}: Pick<GlassSlabProps, "enabled" | "live"> & { large?: boolean }) => {
  const appearance = useAppearance();
  const { tint, largeTint, pageTint, optics } = PANEL[appearance];
  // Light mode chosen over a dark scene needs as much cover as it does over the page.
  const darkScene = useWallpaperStore((s) => !getWallpaper(s.currentId).darkText);
  const overDark = useOverPage() || (appearance === "light" && darkScene);
  return (
    <GlassSlab
      optics={optics}
      tint={overDark ? pageTint : large ? largeTint : tint}
      blur={large ? 13 : 3}
      {...props}
    />
  );
};

export const BarGlass = () => <GlassSlab {...BAR} />;

/** For buttons on the wallpaper: the same glass, which swells under the pointer. */
export const ButtonGlass = () => <GlassSlab {...BAR} swell />;

/** Glass bends what is behind it, so it has to redraw when its element moves. */
export const redrawGlass = (host: Element | null) =>
  host?.dispatchEvent(new Event("glass-measure"));
