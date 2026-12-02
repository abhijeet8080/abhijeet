"use client";

import {
  Check,
  FilePlus2,
  Wallpaper as WallpaperIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useWallpaperStore } from "@/store/wallpaperStore";
import {
  DEFAULT_WALLPAPER_ID,
  WALLPAPERS,
  type Wallpaper,
} from "@/constant/wallpapers";
import { WallpaperPreview } from "@/components/os/WallpaperPreview";
import { playPop } from "@/lib/sounds";
import { cn } from "@/lib/utils";
import styles from "@/components/os/WindowSurface.module.css";

const WallpaperCard = ({ wallpaper }: { wallpaper: Wallpaper }) => {
  const currentId = useWallpaperStore((s) => s.currentId);
  const setWallpaper = useWallpaperStore((s) => s.setWallpaper);
  const isActive = currentId === wallpaper.id;

  const handleSelect = () => {
    if (!wallpaper.available) {
      toast.info(
        `Drop a file at public${wallpaper.src} and enable it in constant/wallpapers.ts`
      );
      return;
    }
    playPop();
    setWallpaper(wallpaper.id);
    toast.success(`Wallpaper set to “${wallpaper.name}”`);
  };

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={handleSelect}
      className={cn(
        "group relative flex cursor-default flex-col items-center gap-1.5 rounded-xl p-1.5 transition-colors",
        isActive ? "bg-white/10" : "hover:bg-white/5",
        !wallpaper.available && "opacity-50"
      )}
    >
      <div
        className={cn(
          "relative h-20 w-full overflow-hidden rounded-lg border-2 transition-colors sm:h-24",
          isActive
            ? "border-os-accent"
            : "border-transparent group-hover:border-white/20"
        )}
      >
        {/* Live preview of the actual wallpaper */}
        {wallpaper.available ? (
          <WallpaperPreview wallpaper={wallpaper} mode="static" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-white/5">
            <FilePlus2 className="h-4 w-4 text-white/35" />
            <span className="text-[9px] font-medium uppercase tracking-wide text-white/35">
              add file
            </span>
          </div>
        )}

        {isActive && (
          <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-os-accent">
            <Check className="h-2.5 w-2.5 text-white" />
          </span>
        )}
        <span className="absolute bottom-1 left-1.5 rounded bg-black/50 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide text-white/70">
          {wallpaper.type}
        </span>
      </div>
      <span className="text-[11px] font-medium text-white/75">
        {wallpaper.name}
      </span>
    </button>
  );
};

export const SettingsWindow = () => {
  const currentId = useWallpaperStore((s) => s.currentId);
  const current =
    WALLPAPERS.find((w) => w.id === currentId && w.available) ??
    WALLPAPERS.find((w) => w.id === DEFAULT_WALLPAPER_ID) ??
    WALLPAPERS[0];

  return (
    <div className="flex h-full">
      <aside className={cn(styles.sidebar, "hidden w-40 shrink-0 p-2.5 sm:block")}>
        <div className={cn(styles.selection, "flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium")}>
          <WallpaperIcon className="size-4 text-(--window-accent)" aria-hidden />
          Wallpaper
        </div>
      </aside>

      <div className="min-w-0 flex-1 overflow-y-auto overscroll-contain bg-(--window-content) p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Wallpaper</h2>

        {/* Current wallpaper hero preview */}
        <div className="relative mt-4 h-40 w-full overflow-hidden rounded-xl border border-white/10 sm:h-48">
          <WallpaperPreview wallpaper={current} />
          <div className="absolute bottom-2 left-2 rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white/85 backdrop-blur">
            {current.name} — current
          </div>
        </div>

        {/* All wallpapers */}
        <div className="mt-5 text-[13px] font-semibold text-(--window-muted)">
          All Wallpapers
        </div>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {WALLPAPERS.map((w) => (
            <WallpaperCard key={w.id} wallpaper={w} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default SettingsWindow;

