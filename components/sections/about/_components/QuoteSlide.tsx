"use client";

import { profile } from "@/constant";

interface QuoteSlideProps {
  quote: string;
}

export const QuoteSlide = ({ quote }: QuoteSlideProps) => {
  return (
    <div className="flex flex-col justify-center gap-3 py-2">
      <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
        {"// Core Philosophy"}
      </span>
      <blockquote className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-white italic leading-tight">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <span className="font-mono text-xs text-neutral-400 self-end font-medium">
        — {profile.name.first}
      </span>
    </div>
  );
};
