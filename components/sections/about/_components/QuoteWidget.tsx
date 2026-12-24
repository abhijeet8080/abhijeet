import { serif } from "@/app/fonts";
import { profile } from "@/constant";
import { cn } from "@/lib/utils";
import { Widget } from "@/components/common/widget";

export const QuoteWidget = ({ className }: { className?: string }) => (
  <Widget className={cn("justify-center", className)}>
    <blockquote
      className={cn(serif.className, "[text-shadow:var(--wall-shadow)] text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl sm:leading-[1.05]")}
    >
      {profile.quote}
    </blockquote>
  </Widget>
);
