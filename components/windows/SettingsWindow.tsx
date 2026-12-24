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
  SunMoon,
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
import { useSystemStore, type Appearance } from "@/store/systemStore";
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

const APPEARANCE = "Appearance";

const collections = [
  { name: "All", wallpapers: WALLPAPERS, icon: Images, color: "#0a84ff" },
  ...BACKDROP_CATEGORIES.map((name) => ({
    name,
    wallpapers: WALLPAPERS.filter((w) => w.category === name),
    ...(CATEGORY_ICONS[name] ?? { icon: Images, color: "#8e8e93" }),
  })),
];

const APPEARANCES: { value: Appearance; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "auto", label: "Auto" },
];

/** A miniature window over the visitor's own wallpaper. */
const AppearanceThumb = ({ light, className }: { light: boolean; className?: string }) => {
  const wallpaper = useWallpaperStore((s) => getWallpaper(s.currentId));
  return (
    <span className={cn("absolute inset-0 block overflow-hidden", className)}>
      <WallpaperPreview wallpaper={wallpaper} mode="thumbnail" />
      <span
        className={cn(
          "absolute top-[24%] left-[20%] flex h-full w-full gap-1 rounded-lg p-1 shadow-lg",
          light ? "bg-white" : "bg-[#1e1f22]"
        )}
      >
        <span className={cn("flex w-1/4 gap-0.5 rounded-md p-1", light ? "bg-[#dfe6e6]" : "bg-[#464b50]")}>
          <span className="size-1 rounded-full bg-[#ff5f57]" />
          <span className="size-1 rounded-full bg-[#febc2e]" />
          <span className="size-1 rounded-full bg-[#28c840]" />
        </span>
        <span className={cn("mt-1 h-1.5 w-1/4 rounded-full", light ? "bg-black/20" : "bg-white/25")} />
      </span>
    </span>
  );
};

const AppearancePane = () => {
  const appearance = useSystemStore((s) => s.appearance);
  const setAppearance = useSystemStore((s) => s.setAppearance);

  return (
    <fieldset className="rounded-[18px] bg-(--window-card) p-4">
      <legend className="sr-only">Appearance</legend>
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {APPEARANCES.map(({ value, label }) => (
          <label key={value} className="group flex flex-col items-center gap-2 text-xs">
            <input
              type="radio"
              name="appearance"
              value={value}
              checked={appearance === value}
              onChange={() => {
                playPop();
                setAppearance(value);
              }}
              className="peer sr-only"
            />
            <span className="relative block h-16 w-full overflow-hidden rounded-xl outline-offset-2 peer-checked:outline-3 peer-checked:outline-(--window-blue) peer-focus-visible:outline-3 peer-focus-visible:outline-(--window-ink) sm:h-24">
              <AppearanceThumb light={value !== "dark"} />
              {value === "auto" && <AppearanceThumb light={false} className="[clip-path:inset(0_0_0_50%)]" />}
            </span>
            <span className="font-medium peer-checked:font-bold">{label}</span>
          </label>
        ))}
      </div>
      <p className="mt-4 text-xs text-(--window-muted)">
        Changes windows. Auto follows the wallpaper, as menus and panels always do.
      </p>
    </fieldset>
  );
};

export const SettingsWindow = () => {
  const current = useWallpaperStore((s) => getWallpaper(s.currentId));
  const { current: pane, push, back, forward } = useHistoryState(current.category);
  const active = collections.find((item) => item.name === pane) ?? collections[0];
  const openPane = (name: string) => name !== pane && push(name);

  return (
    <div className="flex h-full min-h-0">
      <WindowSidebar label="Settings">
        <button
          type="button"
          aria-current={pane === APPEARANCE ? "page" : undefined}
          onClick={() => openPane(APPEARANCE)}
          className={cn(styles.row, "mb-2")}
        >
          <span className={cn(styles.rowTile, "bg-[#3a3a3c]")}><SunMoon aria-hidden /></span>
          {APPEARANCE}
        </button>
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
        <WindowToolbar title={pane === APPEARANCE ? APPEARANCE : "Wallpaper"} back={back} forward={forward} />

        <div className="px-3 pb-3 sm:hidden">
          <select
            aria-label="Settings section"
            className="h-9 w-full rounded-xl bg-(--window-card) px-3 text-sm"
            value={pane}
            onChange={(event) => openPane(event.target.value)}
          >
            <option value={APPEARANCE}>{APPEARANCE}</option>
            {collections.map(({ name, wallpapers }) => (
              <option key={name} value={name}>
                Wallpaper: {name} ({wallpapers.length})
              </option>
            ))}
          </select>
        </div>

        <div
          key={pane}
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-1 pb-5 sm:pr-[18px]"
        >
          {pane === APPEARANCE ? (
            <AppearancePane />
          ) : (
            <>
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
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default SettingsWindow;
