"use client";

import { Tabs } from "@base-ui/react/tabs";
import { ArrowUpRight } from "lucide-react";
import { serif } from "@/app/fonts";
import { AppTile } from "@/components/common/app-tile";
import { Widget } from "@/components/common/widget";
import { experience, type Experience } from "@/constant";
import { findToolIcon } from "@/constant/skills";
import { cn } from "@/lib/utils";

const pages = experience.flatMap((job) =>
  job.achievements.map((achievement) => ({ job, ...achievement, id: `${job.company}: ${achievement.title}` }))
);

const period = (job: Experience) => {
  const start = `${job.startDate.mm} ${job.startDate.yyyy}`;
  return `${start} to ${job.current ? "now" : `${job.endDate.mm} ${job.endDate.yyyy}`}`;
};

/** A Mac window with one page per achievement, listed in its sidebar. */
export const ExperienceWindow = () => (
  <Widget className="mx-auto mt-8 w-full max-w-2xl p-0 sm:p-0 lg:max-w-5xl">
    <Tabs.Root
      defaultValue={pages[0].id}
      orientation="vertical"
      className="grid grow md:grid-cols-[14rem_1fr] lg:min-h-[33rem] lg:grid-cols-[17rem_1fr]"
    >
      <Tabs.List
        aria-label="What I did"
        className="flex flex-col gap-1 border-b border-[rgb(var(--wall-ink)/0.25)] p-3 md:border-r md:border-b-0 md:p-4"
      >
        {pages.map(({ id, title }) => (
          <Tabs.Tab
            key={id}
            value={id}
            className="cursor-pointer rounded-xl px-3 py-2.5 text-left text-[0.95rem] font-semibold outline-none [text-shadow:inherit] hover:bg-[rgb(var(--wall-ink)/0.08)] focus-visible:ring-2 focus-visible:ring-current data-active:bg-[rgb(var(--wall-ink)/0.16)] data-active:inset-ring data-active:inset-ring-[rgb(var(--wall-ink)/0.25)]"
          >
            {title}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {pages.map(({ id, job, headline, detail }) => (
        <Tabs.Panel
          key={id}
          value={id}
          keepMounted
          className="flex flex-col rounded-[inherit] p-5 outline-none focus-visible:ring-2 focus-visible:ring-current sm:p-8 lg:p-10"
        >
          <p className="text-sm font-semibold text-pretty">
            {job.role}, {period(job)}
          </p>
          <h3
            className={cn(serif.className, "mt-4 text-4xl leading-none tracking-tight text-balance [text-shadow:var(--wall-shadow)] sm:text-5xl lg:text-6xl")}
          >
            {headline}
          </h3>
          <p className="mt-5 max-w-[38rem] text-base leading-relaxed text-pretty lg:text-lg lg:leading-relaxed">{detail}</p>
          <a
            href={job.companySite}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 self-start rounded-md font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current"
          >
            Visit {job.company}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <ul
            aria-label="Built with"
            className="-mx-2 mt-auto grid grid-cols-3 gap-x-1 gap-y-4 pt-8 sm:grid-cols-5 lg:grid-cols-9"
          >
            {job.technologies.map((tool) => {
              const icon = findToolIcon(tool);
              return (
                <li key={tool} className="flex flex-col items-center gap-1.5 text-center text-xs leading-tight font-semibold">
                  {icon && <AppTile {...icon} className="size-10 text-base" />}
                  {tool}
                </li>
              );
            })}
          </ul>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  </Widget>
);
