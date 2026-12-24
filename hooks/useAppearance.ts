import { getWallpaper } from "@/constant/wallpapers";
import { useWallpaperStore } from "@/store/wallpaperStore";

/** Light where the wallpaper needs dark text, for the few components CSS cannot recolor. */
export const useWallpaperAppearance = () =>
  useWallpaperStore((s) => (getWallpaper(s.currentId).darkText ? "light" : "dark"));
