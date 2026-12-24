import { afterEach, describe, expect, it, vi } from "vitest";
import { getWallpaper, WALLPAPERS } from "@/constant/wallpapers";
import { firstWallpaperScript } from "./firstWallpaper";

const load = (localStorage: object) => {
  const window: { firstWallpaper?: string } = {};
  const root = { dataset: {} as Record<string, string>, style: { setProperty: vi.fn() } };
  new Function("window", "document", "localStorage", firstWallpaperScript)(
    window,
    { documentElement: root },
    localStorage
  );
  return { wallpaper: getWallpaper(window.firstWallpaper!), id: window.firstWallpaper, root };
};

describe("first wallpaper", () => {
  afterEach(() => vi.restoreAllMocks());

  it("never repeats on the next refresh and matches its poster and ink", () => {
    const saved = new Map<string, string>();
    const storage = {
      getItem: (key: string) => saved.get(key) ?? null,
      setItem: (key: string, value: string) => saved.set(key, value),
      removeItem: (key: string) => saved.delete(key),
    };
    let last: string | undefined;
    for (let i = 0; i < 300; i++) {
      const { id, wallpaper, root } = load(storage);
      expect(wallpaper.id).toBe(id);
      expect(id).not.toBe(last);
      expect(root.style.setProperty).toHaveBeenCalledWith("--first-wallpaper", `url("${wallpaper.poster}")`);
      expect(root.dataset.wallpaperInk).toBe(wallpaper.darkText ? "dark" : "light");
      last = id;
    }
  });

  it("can pick every wallpaper, even when storage is blocked", () => {
    const blocked = { getItem: () => { throw new Error("blocked"); } };
    const picked = WALLPAPERS.map((_, i) => {
      vi.spyOn(Math, "random").mockReturnValue((i + 0.5) / WALLPAPERS.length);
      return load(blocked).id;
    });
    expect(picked).toEqual(WALLPAPERS.map((w) => w.id));
  });
});
