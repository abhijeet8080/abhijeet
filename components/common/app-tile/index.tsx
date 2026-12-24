import type { ComponentType } from "react";
import { cn } from "@/lib/utils";

export interface AppMark {
  /** A logo, or the letters that are the logo. */
  mark: ComponentType<{ className?: string }> | string;
  /** Colour of the icon's tile. */
  tile: string;
  /** Colour of the mark. White if left out. */
  ink?: string;
}

/** A Mac app icon. `className` sets its size, and the text size its letters take. */
export const AppTile = ({
  mark: Mark,
  tile,
  ink = "#FFFFFF",
  className,
}: AppMark & { className?: string }) => (
  <span
    aria-hidden
    className={cn(
      "relative grid shrink-0 place-items-center rounded-[24%] leading-none font-bold shadow-[0_2px_6px_rgb(0_0_0/0.3),inset_0_1px_rgb(255_255_255/0.28),inset_0_0_0_0.5px_rgb(255_255_255/0.16)] [text-shadow:none]",
      "after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white/15 after:to-transparent after:to-55%",
      className
    )}
    style={{ backgroundColor: tile, color: ink }}
  >
    {typeof Mark === "string" ? Mark : <Mark className="size-[58%]" />}
  </span>
);
