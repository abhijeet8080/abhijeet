"use client";

import { useMemo, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BentoCard } from "./BentoCard";
import { StatementSlide } from "./StatementSlide";
import { cn } from "@/lib/utils";
import { useAccentStore } from "@/store/accentStore";
import { paletteFromAccent } from "@/lib/dominantColor";

export type SlideItem = string | ReactNode;

interface StatementCardProps {
  slides: SlideItem[];
  activeIndex: number;
  onSelectIndex?: (index: number) => void;
}

const SLIDE_LABELS = ["01 BRIEF", "02 EDU", "03 STATS", "04 QUOTE"];

export const StatementCard = ({
  slides,
  activeIndex,
  onSelectIndex,
}: StatementCardProps) => {
  const currentSlide = slides[activeIndex] ?? slides[0];
  const totalSlides = slides.length;
  const reduceMotion = useReducedMotion();

  const accent = useAccentStore((s) => s.accent);
  const wallpaperPalette = useAccentStore((s) => s.palette);
  // Prefer the wallpaper's own colors so the card gradient matches the
  // desktop background; fall back to a palette synthesized from the accent.
  const gradientColors = useMemo(
    () => (wallpaperPalette.length ? wallpaperPalette : paletteFromAccent(accent)),
    [wallpaperPalette, accent]
  );

  return (
    <BentoCard
      gradientColors={gradientColors}
      className="sm:col-span-2 md:col-span-2 flex flex-col justify-between min-h-72 sm:min-h-80 relative overflow-hidden p-6 sm:p-8"
    >
      {/* Header Tab Badge */}
      <div className="flex items-center justify-end pb-4 border-b border-neutral-800/80 mb-4">
        <span className="font-mono text-xs text-neutral-500 font-semibold">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(totalSlides).padStart(2, "0")}
        </span>
      </div>

      <div className="relative flex min-h-44 flex-col justify-center py-2 sm:min-h-48">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={activeIndex}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.2 } }}
            exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.08 } }}
            className="w-full"
          >
            {typeof currentSlide === "string" ? (
              <StatementSlide text={currentSlide} />
            ) : (
              currentSlide
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Monospace Interactive Slide Switcher Pills */}
      {totalSlides > 1 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-800/80 pt-4" role="group" aria-label="About slides">
          {slides.map((_, i) => (
            <motion.button
              key={i}
              type="button"
              aria-pressed={i === activeIndex}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectIndex?.(i)}
              className={cn(
                "font-mono text-[11px] font-semibold px-3 py-1 rounded-lg border transition-all duration-200 cursor-pointer",
                i === activeIndex
                  ? "border-accent/40 bg-accent/15 text-accent shadow-sm"
                  : "border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200",
              )}
            >
              {SLIDE_LABELS[i] || `SLIDE ${i + 1}`}
            </motion.button>
          ))}
        </div>
      )}
    </BentoCard>
  );
};
