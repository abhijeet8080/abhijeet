import { serif } from "@/app/fonts";
import { cn } from "@/lib/utils";

/** Classes for a heading over the wallpaper. Dark text needs the stronger glow, or it gets lost over grass. */
export const wallHeading = cn(
  serif.className,
  "leading-none tracking-tight [text-shadow:var(--wall-shadow)] in-data-[wallpaper-ink=dark]:[text-shadow:var(--wall-shadow-small)]"
);
