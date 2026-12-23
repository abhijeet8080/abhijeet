"use client";

import { GlassButton } from "@/components/liquid-glass/glass-button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const pill = "min-h-11 sm:min-h-12 sm:px-7 sm:text-base tracking-wide";

export const ActionBtn = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
      <GlassButton
        asChild
        material="tinted"
        pull={false}
        className={`${pill} border border-white/25 bg-[#172c46]/85 text-white backdrop-blur-md hover:bg-[#203b5b]/90`}
      >
        <Link href="#contact">Contact Me</Link>
      </GlassButton>
      <GlassButton
        asChild
        pull={false}
        tint={0.72}
        icon={<ArrowUpRight aria-hidden />}
        className={`${pill} [--glass-tint:#161d29]`}
        style={{
          backgroundColor: "rgb(22 29 41 / 72%)",
          color: "white",
          borderColor: "rgb(255 255 255 / 22%)",
        }}
      >
        <Link href="/resume" target="_blank" rel="noopener noreferrer">
          View Resume
        </Link>
      </GlassButton>
    </div>
  );
};
