import { getWallpaper } from "@/constant/wallpapers";
import { useSystemStore } from "@/store/systemStore";
import { useWallpaperStore } from "@/store/wallpaperStore";

/**
 * The appearance in effect. "auto" follows the wallpaper by the same rule as the
 * name on the desktop: white text, or dark text on the bright scenes.
 */
export const useAppearance = (): "light" | "dark" => {
  const appearance = useSystemStore((s) => s.appearance);
  const darkText = useWallpaperStore((s) => getWallpaper(s.currentId).darkText);
  if (appearance !== "auto") return appearance;
  return darkText ? "light" : "dark";
};
