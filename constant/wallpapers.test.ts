import { statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DEFAULT_WALLPAPER_ID, getWallpaper, WALLPAPERS } from "./wallpapers";

describe("wallpaper catalog", () => {
  it("restores Backdrops choices and replaces retired wallpaper IDs", () => {
    for (const wallpaper of WALLPAPERS) {
      expect(getWallpaper(wallpaper.id)).toBe(wallpaper);
    }
    expect(getWallpaper("golden-hour-village").id).toBe(DEFAULT_WALLPAPER_ID);
    expect(getWallpaper("sonoma").id).toBe(DEFAULT_WALLPAPER_ID);
  });

  it("ships a local Backdrops video and still for every wallpaper", () => {
    for (const wallpaper of WALLPAPERS) {
      for (const asset of [wallpaper.src, wallpaper.poster]) {
        expect(asset).toMatch(/^\/wallpapers\/backdrops\//);
        expect(statSync(join("public", asset)).size).toBeGreaterThan(0);
      }
    }
  });
});
