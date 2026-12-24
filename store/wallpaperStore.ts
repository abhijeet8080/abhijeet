import { track } from "@/lib/analytics";
import { create } from "zustand";
import { DEFAULT_WALLPAPER_ID } from "@/constant/wallpapers";

interface WallpaperState {
  currentId: string;
  setWallpaper: (id: string) => void;
}

/** Not saved: every page load opens on a random wallpaper (see lib/firstWallpaper). */
export const useWallpaperStore = create<WallpaperState>()((set) => ({
  currentId: DEFAULT_WALLPAPER_ID,
  setWallpaper: (id) => {
    track("wallpaper_changed", { wallpaper: id });
    set({ currentId: id });
  },
}));

// Set after creation, so the first render still matches the server's.
if (typeof window !== "undefined" && window.firstWallpaper) {
  useWallpaperStore.setState({ currentId: window.firstWallpaper });
}
