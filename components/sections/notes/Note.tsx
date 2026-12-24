import type { ReactNode } from "react";
import { wallHeading } from "@/components/common/wall-heading";
import { cn } from "@/lib/utils";

interface NoteProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** One page of the Notes window. On a wide screen it scrolls inside the window; on a phone the page does. */
export const Note = ({ title, subtitle, children }: NoteProps) => (
  <article
    data-lenis-prevent
    className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:overflow-y-auto lg:overscroll-contain lg:rounded-r-[27px] lg:px-11 lg:py-10"
  >
    <h1 className={cn(wallHeading, "text-5xl sm:text-6xl")}>{title}</h1>
    {subtitle && <p className="mt-3 font-semibold text-pretty">{subtitle}</p>}
    <div className="mt-7 flex max-w-[42.5rem] flex-col gap-4 text-base leading-relaxed text-pretty sm:text-[1.05rem]">
      {children}
    </div>
  </article>
);

export const NoteSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-4 first:mt-0">
    <h2 className={cn(wallHeading, "mb-2 text-3xl")}>{title}</h2>
    {children}
  </section>
);
