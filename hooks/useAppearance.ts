import { useCallback } from "react";
import { getWallpaper } from "@/constant/wallpapers";
import { useSystemStore } from "@/store/systemStore";
import { useWallpaperStore } from "@/store/wallpaperStore";

/** Light where the wallpaper needs dark text. Menus and panels always follow this. */
export const useWallpaperAppearance = () =>
  useWallpaperStore((s) => (getWallpaper(s.currentId).darkText ? "light" : "dark"));

/**
 * The appearance of windows. "auto" follows the wallpaper by the same rule as the
 * name on the desktop: white text, or dark text on the bright scenes.
 */
export const useAppearance = (): "light" | "dark" => {
  const appearance = useSystemStore((s) => s.appearance);
  const fromWallpaper = useWallpaperAppearance();
  return appearance === "auto" ? fromWallpaper : appearance;
};

/** Switches between light and dark. Back at the wallpaper's own, it follows the wallpaper again. */
export const useToggleAppearance = () => {
  const setAppearance = useSystemStore((s) => s.setAppearance);
  const fromWallpaper = useWallpaperAppearance();
  const next = useAppearance() === "dark" ? "light" : "dark";
  return useCallback(
    () => setAppearance(next === fromWallpaper ? "auto" : next),
    [fromWallpaper, next, setAppearance]
  );
};
