import type { ReactNode } from "react";
import { ArrowRight, BookOpen, Braces, Bug, Mic, Phone } from "lucide-react";
import type { AppMark } from "@/components/common/app-tile";
import { cn } from "@/lib/utils";

const Bubble = ({ className, children }: { className?: string; children: ReactNode }) => (
  <span
    className={cn(
      "w-fit max-w-full rounded-2xl bg-white/20 px-3.5 py-2 text-sm leading-snug font-semibold inset-ring inset-ring-[rgb(var(--wall-ink)/0.25)]",
      className
    )}
  >
    {children}
  </span>
);

// Two waves of different length, so the bars rise and fall like speech.
const voice = Array.from({ length: 52 }, (_, i) => Math.round(8 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 38));

interface ProjectDemo {
  icon: AppMark;
  /** The project in one line. */
  summary: string;
  /** A small example of it at work. */
  example: ReactNode;
}

export const demos: Record<string, ProjectDemo> = {
  rika: {
    icon: { mark: Mic, tile: "#EA6A12" },
    summary: "Joins your Zoom, Google Meet and Teams calls, then answers questions about them.",
    example: (
      <div className="flex flex-col gap-2">
        <Bubble className="self-end">@Rika what did I miss?</Bubble>
        <Bubble>
          The launch moved to Friday. <span className="underline underline-offset-2">Sara, 12:04</span>
        </Bubble>
      </div>
    ),
  },
  aria: {
    icon: { mark: Phone, tile: "#7C4DE8" },
    summary: "Answers inbound calls, detects the caller’s language and books appointments.",
    example: (
      <div aria-hidden className="flex h-12 items-center justify-between gap-0.5 sm:max-w-96">
        {voice.map((height, i) => (
          <span
            key={i}
            className="w-1 min-w-0 rounded-full bg-current shadow-[0_0_3px_rgb(var(--wall-contrast)/0.6)]"
            style={{ height }}
          />
        ))}
      </div>
    ),
  },
  redai: {
    icon: { mark: Braces, tile: "#D8323C" },
    summary: "A TypeScript agent SDK on npm, with no agent framework underneath.",
    example: (
      <Bubble className="block font-mono">npm i @abhijeetkadam/redai</Bubble>
    ),
  },
  notebooklm: {
    icon: { mark: BookOpen, tile: "#0E9A78" },
    summary: "Ask your PDFs, websites and videos anything, and get cited answers.",
    example: (
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {["PDF", "DOCX", "Website", "YouTube"].map((source) => (
            <Bubble key={source}>{source}</Bubble>
          ))}
          <ArrowRight className="size-4 max-sm:hidden" aria-hidden />
        </div>
        <Bubble>
          An answer that opens its source <span className="underline underline-offset-2">1</span>
        </Bubble>
      </div>
    ),
  },
  bugbot: {
    icon: { mark: Bug, tile: "#C2417F" },
    summary: "Reviews your pull requests and leaves comments on the lines that need them.",
    example: (
      <div className="flex flex-col gap-2">
        <Bubble className="font-mono">if (retries = 3) return;</Bubble>
        <Bubble className="self-end">This sets retries. Did you mean ===?</Bubble>
      </div>
    ),
  },
};
