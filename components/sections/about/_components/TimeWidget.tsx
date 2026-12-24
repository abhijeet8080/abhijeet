"use client";

import { useEffect, useState } from "react";
import { serif } from "@/app/fonts";
import { profile } from "@/constant";
import { cn } from "@/lib/utils";
import { Widget } from "@/components/common/widget";

const timeZone = "Asia/Kolkata";
const clock = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
const weekday = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long" });

export const TimeWidget = ({ className }: { className?: string }) => {
  // Empty until mounted: the server does not know when the page will be read.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const interval = setInterval(update, 10_000);
    return () => clearInterval(interval);
  }, []);

  const [time, period] = now ? clock.format(now).split(/\s/) : ["", ""];

  return (
    <Widget className={className}>
      <p className="text-sm font-semibold">{profile.curr_location.city}</p>
      <div className="mt-auto">
        <p className={cn(serif.className, "[text-shadow:var(--wall-shadow)] min-h-[1em] text-5xl leading-none tracking-tight tabular-nums sm:text-6xl")}>
          {time}
          <span className="ml-1 text-2xl">{period}</span>
        </p>
        <p className="mt-2 min-h-5 text-sm">{now && `${weekday.format(now)}, my time`}</p>
      </div>
    </Widget>
  );
};
