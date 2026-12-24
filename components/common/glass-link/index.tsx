import type { ComponentProps } from "react";
import Link from "next/link";
import { ButtonGlass } from "@/components/os/GlassSlab";
import { cn } from "@/lib/utils";

/** A link as a pill of the dock's clear glass, which swells under the pointer. */
export const GlassLink = ({ className, children, ...props }: ComponentProps<typeof Link>) => (
  <Link
    data-glass-host=""
    className={cn(
      // An outline for focus, as the glass takes away any ring.
      // The glass draws no shadow, so `before` adds one: it keeps the edge visible on white.
      "on-wallpaper relative isolate before:absolute before:-inset-px before:-z-2 before:rounded-full before:shadow-[0_0_0_0.5px_rgb(0_0_0/0.2),0_6px_18px_rgb(0_0_0/0.16)] inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 text-sm font-semibold tracking-wide whitespace-nowrap select-none backdrop-blur-md outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current focus-visible:outline-solid sm:min-h-12 sm:px-7 sm:text-base",
      className
    )}
    {...props}
  >
    <ButtonGlass />
    {children}
  </Link>
);
