import { track } from "@/lib/analytics";
import { create } from "zustand";
import { DEFAULT_WALLPAPER_ID } from "@/constant/wallpapers";
import { persist } from "zustand/middleware";

interface WallpaperState {
  currentId: string;
  setWallpaper: (id: string) => void;
}

export const useWallpaperStore = create<WallpaperState>()(
  persist(
    (set) => ({
      currentId: DEFAULT_WALLPAPER_ID,
      setWallpaper: (id) => {
        track("wallpaper_changed", { wallpaper: id });
        set({ currentId: id });
      },
    }),
    {
      name: "abhi-os:wallpaper",
    }
  )
);