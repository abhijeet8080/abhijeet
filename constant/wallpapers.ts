export interface Wallpaper {
  id: string;
  name: string;
  category: string;
  src: string;
  poster: string;
  /** Use dark lettering for scenes with a nearly white center. */
  darkText: boolean;
}

export const DEFAULT_WALLPAPER_ID = "backdrops-koi-pond";
export const DEFAULT_ACCENT = "#5296F5";
export const DEFAULT_OS_ACCENT = "#2F7FE9";
export const DEFAULT_PALETTE = ["#2F7FE9", "#4354CB", "#49BADF"];

// https://github.com/palakonweb/backdrops-fun — see public/wallpapers/backdrops/LICENSE.txt
const scenes: Record<string, [slug: string, name: string, darkText?: boolean][]> = {
  Space: [
    ["singularity", "Singularity"],
    ["milky-way", "Milky Way"],
    ["orion-nebula", "Orion Nebula"],
    ["event-horizon", "Event Horizon"],
    ["saturn", "Saturn"],
    ["orbital-ascent", "Orbital Ascent"],
    ["orbital-drift", "Orbital Drift"],
    ["perihelion", "Perihelion"],
    ["cinder", "Cinder"],
    ["vesper", "Vesper"],
    ["calypso", "Calypso"],
    ["lightfall", "Lightfall"],
    ["space-spiral", "Space Spiral"],
    ["space-tidal", "Space Tidal"],
    ["space-lightfall", "Space Lightfall"],
    ["space-meadow", "Space Meadow"],
  ],
  Sky: [
    ["nocturne", "Nocturne"],
    ["afterglow", "Afterglow"],
    ["moonlit-cumulus", "Moonlit Cumulus"],
    ["aurora", "Aurora"],
    ["spiral-pines", "Spiral Pines"],
    ["night-city", "Night City"],
    ["sunstitch", "Sunstitch"],
  ],
  Water: [
    ["sunlit-sea", "Sunlit Sea"],
    ["opaline", "Opaline"],
    ["medusa", "Medusa"],
    ["koi-pond", "Koi Pond"],
    ["sunken-cave", "Sunken Cave"],
    ["cloud-mirror", "Cloud Mirror"],
  ],
  Meadows: [
    ["daisy-hollow", "Daisy Hollow"],
    ["lilac-dusk", "Lilac Dusk"],
    ["grass-field", "Grass Field", true],
    ["grass-footer", "Grass Footer", true],
    ["cosmos-express", "Cosmos Express"],
    ["clover-sky", "Clover Sky"],
    ["moon-meadow", "Moon Meadow"],
    ["dither-valley", "Dither Valley"],
  ],
  Flowers: [
    ["glow-petals", "Glow Petals"],
    ["silver-cosmos", "Silver Cosmos"],
    ["twin-poppies", "Twin Poppies"],
    ["still-lotus", "Still Lotus"],
  ],
  Animals: [
    ["flat-meadow-cat", "Flat Meadow", true],
    ["napping-meadow", "Napping Meadow"],
    ["ascii-cat", "ASCII Cat", true],
    ["ascii-bird", "ASCII Bird", true],
  ],
  Abstract: [
    ["cerulean", "Cerulean"],
    ["prism", "Prism"],
    ["aurum", "Aurum"],
    ["opal-silk", "Opal Silk"],
    ["selvedge", "Selvedge"],
    ["lucent", "Lucent"],
    ["duet", "Duet"],
    ["emberwave", "Emberwave"],
  ],
  Minimal: [
    ["pull-lamp", "Pull Lamp"],
    ["quarter-turn", "Quarter Turn"],
    ["almost", "Almost"],
  ],
};

export const BACKDROP_CATEGORIES = Object.keys(scenes);

export const WALLPAPERS: Wallpaper[] = Object.entries(scenes).flatMap(
  ([category, items]) =>
    items.map(([slug, name, darkText = false]) => ({
      id: `backdrops-${slug}`,
      name,
      category,
      darkText,
      src: `/wallpapers/backdrops/${slug}.mp4`,
      poster: `/wallpapers/backdrops/${slug}.webp`,
    }))
);

export const getWallpaper = (id: string) =>
  WALLPAPERS.find((w) => w.id === id) ??
  WALLPAPERS.find((w) => w.id === DEFAULT_WALLPAPER_ID) ??
  WALLPAPERS[0];
