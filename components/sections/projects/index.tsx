"use client";

import { Tabs } from "@base-ui/react/tabs";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppTile } from "@/components/common/app-tile";
import { BackLink } from "@/components/common/back-link";
import { demos } from "@/components/common/project-demo";
import { wallHeading } from "@/components/common/wall-heading";
import { Widget } from "@/components/common/widget";
import { selected_works, works } from "@/constant/projects";
import { cn } from "@/lib/utils";

const projects = [...selected_works, ...works];

const ExternalLink = ({ href, project, children }: { href: string; project: string; children: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${children}: ${project}`}
    className="inline-flex min-h-11 items-center gap-0.5 rounded-md text-[0.95rem] font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current"
  >
    {children}
    <ArrowUpRight className="size-4" aria-hidden />
  </a>
);

/** Every project, as in Finder's Gallery view: one shown large, and the icons to switch between them. */
export const ProjectGallery = () => (
  <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pt-10 pb-28 tracking-normal [--wall-shadow-small:var(--wall-shadow-read)] sm:px-8 lg:max-w-[68rem] lg:justify-center lg:pb-10">
    <BackLink href="/">Back to desktop</BackLink>
    <h1 className={cn(wallHeading, "on-wallpaper mt-2 text-5xl sm:text-6xl")}>All projects</h1>

    <Widget className="mt-6 p-0 sm:p-0">
      <Tabs.Root defaultValue={projects[0].slug}>
        {projects.map(({ slug, name, links }) => {
          const { icon, summary, example } = demos[slug];
          return (
            // All stay in the page, so every case study link is there without a click.
            <Tabs.Panel
              key={slug}
              value={slug}
              keepMounted
              data-analytics-project={slug}
              className="grid min-h-[27rem] content-center gap-7 rounded-t-[inherit] p-5 outline-none focus-visible:ring-2 focus-visible:ring-current motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in sm:p-8 lg:min-h-[23rem] lg:grid-cols-[1fr_23rem] lg:items-center lg:gap-11 lg:px-11"
            >
              <div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <AppTile {...icon} className="size-18 sm:size-26" />
                  <h2 className={cn(wallHeading, "text-5xl sm:text-7xl")}>{name}</h2>
                </div>
                <p className="mt-5 max-w-xl text-lg leading-snug font-semibold text-pretty sm:text-xl">{summary}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
                  <Link
                    href={`/projects/${slug}`}
                    aria-label={`Case study: ${name}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-white/20 px-6 font-semibold inset-ring inset-ring-[rgb(var(--wall-ink)/0.3)] outline-none hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-current"
                  >
                    Case study
                  </Link>
                  {links.live && (
                    <ExternalLink href={links.live} project={name}>
                      {links.live.includes("npmjs.com") ? "npm" : "Live"}
                    </ExternalLink>
                  )}
                  {links.github && (
                    <ExternalLink href={links.github} project={name}>
                      GitHub
                    </ExternalLink>
                  )}
                </div>
              </div>
              {example}
            </Tabs.Panel>
          );
        })}

        <Tabs.List
          aria-label="Projects"
          activateOnFocus
          className="grid grid-cols-5 gap-1 border-t border-[rgb(var(--wall-ink)/0.25)] p-2 sm:gap-2 sm:p-4 lg:px-6"
        >
          {projects.map(({ slug, name }) => (
            <Tabs.Tab
              key={slug}
              value={slug}
              className="flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-2xl py-3 text-[0.64rem] font-semibold tracking-tight outline-none [text-shadow:inherit] hover:bg-[rgb(var(--wall-ink)/0.08)] focus-visible:ring-2 focus-visible:ring-current data-active:bg-[rgb(var(--wall-ink)/0.16)] data-active:inset-ring data-active:inset-ring-[rgb(var(--wall-ink)/0.25)] sm:text-sm sm:tracking-normal"
            >
              <AppTile {...demos[slug].icon} className="size-11 sm:size-15" />
              {name}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.Root>
    </Widget>
  </div>
);
