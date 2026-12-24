import { AppTile } from "@/components/common/app-tile";
import { WidgetGlass } from "@/components/os/GlassSlab";
import { cn } from "@/lib/utils";
import type { Animal } from "../constants";

interface TileProps {
  number: number;
  animal: Animal;
  isUp: boolean;
  isFound: boolean;
  onFlip: () => void;
}

/** A piece of the dock's clear glass. Its icon turns over on top of it. */
export const Tile = ({ number, animal, isUp, isFound, onFlip }: TileProps) => (
  <button
    type="button"
    data-glass-host=""
    data-analytics-private
    onClick={onFlip}
    aria-label={isUp ? `Tile ${number}: ${animal.name}${isFound ? ", found" : ""}` : `Tile ${number}`}
    className={cn(
      // An outline, as the glass takes away its host's own shadow, and so any ring.
      "on-wallpaper group relative isolate size-(--tile) rounded-[calc(var(--tile)*0.24)] border border-white/45 bg-white/15 backdrop-blur-md outline-none perspective-distant focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current focus-visible:outline-solid",
      // The glass draws no shadow, so `before` adds one: it keeps the edge visible on white.
      "before:absolute before:-inset-px before:-z-2 before:rounded-[inherit] before:shadow-[0_0_0_1px_rgb(0_0_0/0.22),0_6px_18px_rgb(0_0_0/0.2)]",
      !isUp && "cursor-pointer"
    )}
  >
    <WidgetGlass />
    <span aria-hidden className="absolute inset-0 rounded-[inherit] transition-colors group-hover:bg-white/20" />
    <AppTile
      mark={animal.mark}
      tile={animal.tile}
      className={cn(
        "absolute -inset-px transition-transform duration-500 ease-out backface-hidden motion-reduce:transition-none",
        !isUp && "rotate-y-180"
      )}
    />
  </button>
);
