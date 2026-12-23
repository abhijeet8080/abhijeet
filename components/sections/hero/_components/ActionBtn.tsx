import { ButtonGlass } from "@/components/os/GlassSlab";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// The glass draws no shadow, so `before` adds one: it keeps the edge visible on white.
const pill =
  "on-wallpaper relative isolate before:absolute before:-inset-px before:-z-2 before:rounded-full before:shadow-[0_0_0_0.5px_rgb(0_0_0/0.2),0_6px_18px_rgb(0_0_0/0.16)] inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 text-sm font-semibold tracking-wide whitespace-nowrap select-none backdrop-blur-md outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:min-h-12 sm:px-7 sm:text-base";

export const ActionBtn = () => (
  <div className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:gap-4">
    <Link href="#contact" data-glass-host="" className={pill}>
      <ButtonGlass />
      Contact Me
    </Link>
    <Link
      href="/resume"
      target="_blank"
      rel="noopener noreferrer"
      data-glass-host=""
      className={pill}
    >
      <ButtonGlass />
      View Resume
      <ArrowUpRight className="size-4 shrink-0" aria-hidden />
    </Link>
  </div>
);
