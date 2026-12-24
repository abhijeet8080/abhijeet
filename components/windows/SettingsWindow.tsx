"use client";

import {
  ArrowUpRight,
  CloudSun,
  Flower2,
  Images,
  Minus,
  Orbit,
  PawPrint,
  Shapes,
  Sprout,
  Waves,
} from "lucide-react";
import { toast } from "sonner";
import { useWallpaperStore } from "@/store/wallpaperStore";
import {
  BACKDROP_CATEGORIES,
  WALLPAPERS,
  getWallpaper,
  type Wallpaper,
} from "@/constant/wallpapers";
import { WindowSidebar, WindowToolbar } from "@/components/os/WindowParts";
import { useHistoryState } from "@/hooks/useHistoryState";
import { WallpaperPreview } from "@/components/os/WallpaperPreview";
import { playPop } from "@/lib/sounds";
import { cn } from "@/lib/utils";
import styles from "@/components/os/WindowSurface.module.css";

const WallpaperCard = ({ wallpaper }: { wallpaper: Wallpaper }) => {
  const currentId = useWallpaperStore((s) => s.currentId);
  const setWallpaper = useWallpaperStore((s) => s.setWallpaper);
  const isActive = currentId === wallpaper.id;

  const handleSelect = () => {
    playPop();
    setWallpaper(wallpaper.id);
    toast.success(`Wallpaper set to “${wallpaper.name}”`);
  };

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={handleSelect}
      className="group flex cursor-default flex-col items-center gap-2 rounded-xl"
    >
      <span
        className={cn(
          "relative block h-20 w-full overflow-hidden rounded-xl outline-offset-2 sm:h-24",
          isActive
            ? "outline-3 outline-(--window-blue)"
            : "group-hover:outline-2 group-hover:outline-(--window-selected)"
        )}
      >
        <WallpaperPreview wallpaper={wallpaper} mode="thumbnail" />
      </span>
      <span className={cn("text-xs", isActive ? "font-bold" : "font-medium")}>
        {wallpaper.name}
      </span>
    </button>
  );
};

const CATEGORY_ICONS: Record<string, { icon: typeof Orbit; color: string }> = {
  Space: { icon: Orbit, color: "#5e5ce6" },
  Sky: { icon: CloudSun, color: "#2596d1" },
  Water: { icon: Waves, color: "#2193a8" },
  Meadows: { icon: Sprout, color: "#2aa14a" },
  Flowers: { icon: Flower2, color: "#ff2d55" },
  Animals: { icon: PawPrint, color: "#ec8200" },
  Abstract: { icon: Shapes, color: "#af52de" },
  Minimal: { icon: Minus, color: "#8e8e93" },
};

const collections = [
  { name: "All", wallpapers: WALLPAPERS, icon: Images, color: "#0a84ff" },
  ...BACKDROP_CATEGORIES.map((name) => ({
    name,
    wallpapers: WALLPAPERS.filter((w) => w.category === name),
    ...(CATEGORY_ICONS[name] ?? { icon: Images, color: "#8e8e93" }),
  })),
];

export const SettingsWindow = () => {
  const current = useWallpaperStore((s) => getWallpaper(s.currentId));
  const { current: pane, push, back, forward } = useHistoryState(current.category);
  const active = collections.find((item) => item.name === pane) ?? collections[0];
  const openPane = (name: string) => name !== pane && push(name);

  return (
    <div className="flex h-full min-h-0">
      <WindowSidebar label="Settings">
        <p className={styles.sidebarLabel}>Wallpaper</p>
        {collections.map(({ name, icon: Icon, color, wallpapers }) => (
          <button
            key={name}
            type="button"
            aria-current={name === pane ? "page" : undefined}
            onClick={() => openPane(name)}
            className={styles.row}
          >
            <span className={styles.rowTile} style={{ background: color }}><Icon aria-hidden /></span>
            {name}
            <span className={styles.count}>{wallpapers.length}</span>
          </button>
        ))}
      </WindowSidebar>

      <section className={cn(styles.pane, "flex min-w-0 flex-1 flex-col overflow-hidden")} aria-label="Settings pane">
        <WindowToolbar title="Wallpaper" back={back} forward={forward} />

        <div className="px-3 pb-3 sm:hidden">
          <select
            aria-label="Wallpaper category"
            className="h-9 w-full rounded-xl bg-(--window-card) px-3 text-sm"
            value={pane}
            onChange={(event) => openPane(event.target.value)}
          >
            {collections.map(({ name, wallpapers }) => (
              <option key={name} value={name}>
                {name} ({wallpapers.length})
              </option>
            ))}
          </select>
        </div>

        <div
          key={pane}
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-1 pb-5 sm:pr-[18px]"
        >
          <div className="flex items-center gap-4 rounded-[18px] bg-(--window-card) p-3">
            <div className="relative h-24 w-[46%] shrink-0 overflow-hidden rounded-xl sm:h-32">
              <WallpaperPreview wallpaper={current} mode="preview" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-[17px] font-bold">{current.name}</h3>
              <p className="mt-0.5 text-xs text-(--window-muted)">{current.category} · Dynamic</p>
              <a
                href="https://backdrops.fun/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 rounded text-[11px] text-(--window-muted) hover:text-(--window-ink)"
              >
                Backdrops by Palak Sharma <ArrowUpRight className="size-3 shrink-0" aria-hidden />
              </a>
            </div>
          </div>

          <h3 className="mt-4 mb-2.5 px-1 text-[13px] font-bold">{active.name}</h3>
          <div className="grid grid-cols-2 gap-3.5 px-1 sm:grid-cols-3">
            {active.wallpapers.map((w) => (
              <WallpaperCard key={w.id} wallpaper={w} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SettingsWindow;
