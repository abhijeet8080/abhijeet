import type { ReactNode } from "react";
import { WidgetGlass } from "@/components/os/GlassSlab";
import { cn } from "@/lib/utils";

interface WidgetProps {
  className?: string;
  children: ReactNode;
}

/** A card of the dock's clear glass. Its text follows the wallpaper, as the name does. */
export const Widget = ({ className, children }: WidgetProps) => (
  <div
    data-glass-host=""
    className={cn(
      // The glass draws no shadow, so `before` adds one: it keeps the edge visible on white.
      "on-wallpaper relative isolate flex flex-col rounded-[28px] border border-white/30 bg-white/15 p-5 font-medium tracking-normal [text-shadow:var(--wall-shadow-small)] backdrop-blur-md sm:p-6",
      "before:absolute before:-inset-px before:-z-2 before:rounded-[inherit] before:shadow-[0_0_0_0.5px_rgb(0_0_0/0.2),0_10px_30px_rgb(0_0_0/0.18)]",
      className
    )}
  >
    <WidgetGlass />
    {children}
  </div>
);
