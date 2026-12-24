import { serif } from "@/app/fonts";
import { profile } from "@/constant";
import { cn } from "@/lib/utils";
import { Widget } from "@/components/common/widget";

const { degree, major, uni, batch, location } = profile.education;

export const EducationWidget = ({ className }: { className?: string }) => (
  <Widget className={className}>
    <p className="text-sm font-semibold">Education</p>
    <div className="mt-auto pt-6">
      <p className={cn(serif.className, "text-3xl leading-none tracking-tight text-balance")}>
        {degree}, {major}
      </p>
      <p className="mt-3 text-sm font-semibold text-pretty">
        {uni}, {location.city}
        <span className="block">{batch.replace(" - ", " to ")}</span>
      </p>
    </div>
  </Widget>
);
