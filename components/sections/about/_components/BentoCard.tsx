"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SectionGradiendBg } from "../../../mics/bg/SectionGradiendBg";

interface BentoCardProps {
  className?: string;
  children: ReactNode;
  gradientColors?: string[];
}

export const BentoCard = ({
  className,
  children,
  gradientColors,
}: BentoCardProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -4, scale: 1.005 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[28px] border border-border bg-card p-6 shadow-2xl text-foreground transition-colors duration-300 hover:border-card-border-hover hover:shadow-accent/5",
        className,
      )}
    >
      {/* Diagonal Gradient Background Accent if provided — runs from the
          top-left corner down to the bottom-right, fading into the card
          surface rather than sitting flat across the top. */}
      {gradientColors && (
        <div
          className="absolute inset-0 w-full h-full overflow-hidden opacity-30 pointer-events-none group-hover:opacity-45 transition-opacity"
          style={{
            maskImage: "linear-gradient(135deg, black 0%, black 30%, transparent 70%)",
            WebkitMaskImage: "linear-gradient(135deg, black 0%, black 30%, transparent 70%)",
          }}
        >
          <SectionGradiendBg colors={gradientColors} shape="wave" />
        </div>
      )}

      <div className="relative z-10 flex flex-1 flex-col h-full">
        {children}
      </div>
    </motion.div>
  );
};
