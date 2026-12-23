import { statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_WALLPAPER_ID,
  getWallpaper,
  WALLPAPERS,
} from "./wallpapers";

describe("wallpaper catalog", () => {
  it("restores each saved choice unambiguously and falls back for unknown IDs", () => {
    for (const wallpaper of WALLPAPERS.filter((item) => item.available)) {
      expect(getWallpaper(wallpaper.id)).toBe(wallpaper);
    }
    expect(getWallpaper("removed-wallpaper").id).toBe(DEFAULT_WALLPAPER_ID);
  });

  it("ships a local video and a still for every available video wallpaper", () => {
    for (const wallpaper of WALLPAPERS) {
      if (!wallpaper.available || wallpaper.type !== "video") continue;
      for (const asset of [wallpaper.src, wallpaper.poster]) {
        expect(asset, wallpaper.id).toBeTruthy();
        expect(statSync(join("public", asset!)).size).toBeGreaterThan(0);
      }
    }
  });
});
