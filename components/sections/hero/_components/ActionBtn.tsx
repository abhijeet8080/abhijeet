import { ArrowUpRight } from "lucide-react";
import { GlassLink } from "@/components/common/glass-link";

export const ActionBtn = () => (
  <div className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:gap-4">
    <GlassLink href="#contact">Contact Me</GlassLink>
    <GlassLink href="/resume" target="_blank" rel="noopener noreferrer">
      View Resume
      <ArrowUpRight className="size-4 shrink-0" aria-hidden />
    </GlassLink>
  </div>
);
