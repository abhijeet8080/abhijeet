import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serif } from "@/app/fonts";
import { profile } from "@/constant";
import { cn } from "@/lib/utils";
import { Widget } from "@/components/common/widget";

// The first sentence is the headline, the rest is the story.
const [intro] = profile.about;
const headlineEnd = intro.indexOf(". ") + 1;
const headline = intro.slice(0, headlineEnd);
const story = intro.slice(headlineEnd).trim();

export const StoryWidget = ({ className }: { className?: string }) => (
  <Widget className={cn("lg:p-8", className)}>
    <h2
      id="about-heading"
      className={cn(serif.className, "[text-shadow:var(--wall-shadow)] text-4xl leading-none tracking-tight text-balance sm:text-5xl")}
    >
      {headline}
    </h2>
    <p className="mt-5 text-base leading-relaxed text-pretty sm:text-lg sm:leading-relaxed">{story}</p>
    <Link
      href="/about"
      className="mt-auto inline-flex items-center gap-1.5 self-start rounded-md pt-6 font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current"
    >
      More about me
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  </Widget>
);
