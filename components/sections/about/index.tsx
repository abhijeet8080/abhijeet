"use client";

import { useState, useRef } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";
import { profile } from "@/constant";
import { SectionHeader } from "@/components/common";
import { scrollToY } from "@/lib/navigation";

import { StatementCard, type SlideItem } from "./_components/StatementCard";
import { OriginCard } from "./_components/OriginCard";
import { EducationSlide } from "./_components/EducationSlide";
import { CodingStatsSlide } from "./_components/CodingStatsSlide";
import { QuoteSlide } from "./_components/QuoteSlide";

const PINNED_LAYOUT = "(min-width: 768px) and (min-height: 720px)";

const DEFAULT_SLIDES: SlideItem[] = [
  profile.about[0],
  <EducationSlide key="edu" />,
  <CodingStatsSlide key="stats" />,
  <QuoteSlide key="quote" quote={profile.quote} />,
];

interface AboutSectionProps {
  slides?: SlideItem[];
  imageSrc?: string | string[];
}

export const AboutSection = ({
  slides,
  imageSrc = "/images/me.jpg",
}: AboutSectionProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = slides?.length ? slides : DEFAULT_SLIDES;
  const totalItems = items.length;
  const selectedIndex = Math.min(activeIndex, totalItems - 1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!window.matchMedia(PINNED_LAYOUT).matches) return;
    const index = Math.floor(progress * totalItems);
    setActiveIndex(Math.max(0, Math.min(index, totalItems - 1)));
  });

  const handleSelectIndex = (index: number) => {
    if (index < 0 || index >= totalItems) return;
    setActiveIndex(index);

    const container = containerRef.current;
    if (!container || !window.matchMedia(PINNED_LAYOUT).matches) return;

    const rect = container.getBoundingClientRect();
    const start = window.scrollY + rect.top;
    const distance = Math.max(0, rect.height - window.innerHeight);
    // Land inside the chosen slide's range so scroll updates agree with the selection.
    const progress = index === 0 ? 0 : (index + 0.5) / totalItems;
    scrollToY(start + progress * distance, 0);
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full scroll-mt-7 [@media(min-width:768px)_and_(min-height:720px)]:h-[320vh]"
    >
      <div className="w-full px-6 py-12 md:px-12 lg:px-20 [@media(min-width:768px)_and_(min-height:720px)]:sticky [@media(min-width:768px)_and_(min-height:720px)]:top-20">
        <div className="mx-auto w-full max-w-5xl">
          <SectionHeader number="02" title="About" align="left" />
          <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 md:grid-cols-3">
            <StatementCard
              slides={items}
              activeIndex={selectedIndex}
              onSelectIndex={handleSelectIndex}
            />
            <OriginCard
              imageSrc={imageSrc}
              activeIndex={selectedIndex}
              onSelectIndex={handleSelectIndex}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
