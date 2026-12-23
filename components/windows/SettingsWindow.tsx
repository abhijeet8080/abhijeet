"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clapperboard,
  FilePlus2,
  Wallpaper as WallpaperIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useWallpaperStore } from "@/store/wallpaperStore";
import {
  BACKDROP_CATEGORIES,
  BACKDROPS,
  BUILT_IN_WALLPAPERS,
  getWallpaper,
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

const collections = [
  { name: "Built-in", wallpapers: BUILT_IN_WALLPAPERS, icon: WallpaperIcon },
  { name: "Backdrops", wallpapers: BACKDROPS, icon: Clapperboard },
  ...BACKDROP_CATEGORIES.map((name) => ({
    name,
    wallpapers: BACKDROPS.filter((w) => w.category === name),
    icon: null,
  })),
];

export const SettingsWindow = () => {
  const current = useWallpaperStore((s) => getWallpaper(s.currentId));
  const [collection, setCollection] = useState(current.category ?? "Built-in");
  const active = collections.find((item) => item.name === collection) ?? collections[0];

  return (
    <div className="flex h-full flex-col sm:flex-row">
      <nav
        aria-label="Wallpaper collections"
        className={cn(styles.sidebar, "hidden w-40 shrink-0 overflow-y-auto overscroll-contain p-2.5 sm:block")}
        data-lenis-prevent
      >
        <p className="px-2 pt-1 pb-2 text-[11px] font-semibold text-(--window-muted)">
          Wallpaper
        </p>
        {collections.map(({ name, icon: Icon, wallpapers }) => (
          <button
            key={name}
            type="button"
            aria-current={name === collection ? "location" : undefined}
            onClick={() => setCollection(name)}
            className={cn(
              "flex min-h-8 w-full items-center gap-2 rounded-lg px-2.5 text-[13px] text-(--window-muted) hover:bg-white/8",
              Icon ? "font-medium" : "pl-8 text-xs",
              name === collection && [styles.selection, "text-white"]
            )}
          >
            {Icon && <Icon className="size-4 text-(--window-accent)" aria-hidden />}
            {name}
            <span className="ml-auto text-[10px] tabular-nums opacity-70">{wallpapers.length}</span>
          </button>
        ))}
      </nav>

      <div className="flex items-center justify-between gap-2 border-b border-(--window-line) p-3 sm:hidden">
        <h2 className="font-semibold">Wallpaper</h2>
        <select
          aria-label="Wallpaper collection"
          className="rounded-lg bg-white/10 px-2 py-1 text-sm [color-scheme:dark]"
          value={collection}
          onChange={(event) => setCollection(event.target.value)}
        >
          {collections.map(({ name, wallpapers }) => (
            <option key={name} value={name}>
              {name} ({wallpapers.length})
            </option>
          ))}
        </select>
      </div>

      <div
        key={collection}
        data-lenis-prevent
        className="min-w-0 flex-1 overflow-y-auto overscroll-contain bg-(--window-content) p-4 sm:p-5"
      >
        <h2 className="hidden text-lg font-semibold sm:block">Wallpaper</h2>
        <div className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10 sm:mt-3 sm:h-44">
          <WallpaperPreview wallpaper={current} mode="preview" />
          <div className="absolute bottom-2 left-2 rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white/85 backdrop-blur">
            {current.name} — current
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <h3 className="text-[13px] font-semibold">{active.name}</h3>
          {active.wallpapers === BUILT_IN_WALLPAPERS ? null : (
            <a
              href="https://backdrops.fun/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-(--window-muted) hover:text-white"
            >
              Backdrops by Palak Sharma <ArrowUpRight className="size-3" aria-hidden />
            </a>
          )}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {active.wallpapers.map((w) => (
            <WallpaperCard key={w.id} wallpaper={w} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsWindow;
