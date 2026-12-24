import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { serif } from "@/app/fonts";
import { AppTile } from "@/components/common/app-tile";
import { GlassLink } from "@/components/common/glass-link";
import { demos } from "@/components/common/project-demo";
import { Widget } from "@/components/common/widget";
import { CASE_STUDIES, type CaseStudy as Study } from "@/constant/caseStudies";
import { findStackIcon } from "@/constant/stackIcons";
import { cn } from "@/lib/utils";

const heading = cn(
  serif.className,
  "leading-none tracking-tight [text-shadow:var(--wall-shadow)] in-data-[wallpaper-ink=dark]:[text-shadow:var(--wall-shadow-small)]"
);
const cardTitle = cn(heading, "text-[2rem]");
const line = "border-[rgb(var(--wall-ink)/0.25)]";

/** A project as an App Store page: its icon and name, then what it does and how. */
export const CaseStudy = ({ slug, name, tagline, status, links, metrics, overview, features, architecture, stack }: Study) => {
  const { icon, example } = demos[slug];
  const index = CASE_STUDIES.findIndex((study) => study.slug === slug);
  const others = [...CASE_STUDIES.slice(index + 1), ...CASE_STUDIES.slice(0, index)];

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-10 pb-28 tracking-normal [--wall-shadow-small:var(--wall-shadow-read)] sm:px-8 lg:max-w-[68rem]">
      <Link
        href="/projects"
        className="on-wallpaper inline-flex min-h-11 items-center gap-2 rounded-md text-[0.95rem] font-semibold underline-offset-4 outline-none [text-shadow:var(--wall-shadow-small)] hover:underline focus-visible:ring-2 focus-visible:ring-current"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All projects
      </Link>

      <header className="on-wallpaper mt-2 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
        <AppTile {...icon} className="size-24 sm:size-36" />
        <div>
          <h1 className={cn(heading, "text-6xl sm:text-8xl")}>{name}</h1>
          <p className="mt-3 max-w-2xl text-lg leading-snug font-semibold text-pretty [text-shadow:var(--wall-shadow-small)] sm:text-xl">
            {tagline}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {links.live && (
              <GlassLink href={links.live} target="_blank" rel="noopener noreferrer">
                {links.live.includes("npmjs.com") ? "npm" : "Live"}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden />
              </GlassLink>
            )}
            {links.github && (
              <GlassLink href={links.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <ArrowUpRight className="size-4 shrink-0" aria-hidden />
              </GlassLink>
            )}
            <p className="px-2 text-[0.95rem] font-semibold [text-shadow:var(--wall-shadow-small)]">{status}</p>
          </div>
        </div>
      </header>

      <Widget className="mt-7 sm:py-5">
        <dl className="grid grid-cols-2 gap-y-5 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className={cn(line, "flex flex-col-reverse justify-end gap-1.5 even:border-l even:pl-5 lg:not-first:border-l lg:not-first:pl-5")}
            >
              <dt className="text-sm">{metric.label}</dt>
              <dd className={cn(heading, "text-3xl sm:text-4xl")}>{metric.value}</dd>
            </div>
          ))}
        </dl>
      </Widget>

      <section aria-labelledby="overview" className="mt-3 sm:mt-4">
        <h2 id="overview" className="sr-only">
          Overview
        </h2>
        <Widget className="grid gap-6 sm:py-5 lg:grid-cols-[1fr_21rem] lg:items-center lg:gap-9">
          <div className="flex flex-col gap-3 text-base leading-normal text-pretty">
            {overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {example}
        </Widget>
      </section>

      <section aria-labelledby="features" className="mt-14">
        <h2 id="features" className={cn(heading, "on-wallpaper text-4xl sm:text-5xl")}>
          Key features
        </h2>
        {/* Three to a row. When that leaves two over, they share the last row. */}
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
          {features.map((feature, i) => (
            <li
              key={feature.title}
              className={cn(
                "grid lg:col-span-2",
                features.length % 3 === 2 && i >= features.length - 2 && "lg:col-span-3",
                features.length % 2 === 1 && i === features.length - 1 && "sm:max-lg:col-span-2"
              )}
            >
              <Widget className="sm:p-5">
                <AppTile mark={feature.icon} tile={icon.tile} className="size-9" />
                <h3 className="mt-3 text-[1.05rem] leading-snug font-bold">{feature.title}</h3>
                <p className="mt-1 text-[0.95rem] leading-normal text-pretty">{feature.description}</p>
              </Widget>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-2">
        <Widget>
          <section aria-labelledby="how-it-works">
            <h2 id="how-it-works" className={cardTitle}>
              How it works
            </h2>
            <ol className="mt-4 flex flex-col gap-2.5 text-[0.95rem] leading-normal">
              {architecture.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span aria-hidden className="w-3 shrink-0 font-bold">
                    {i + 1}
                  </span>
                  <span className="text-pretty">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </Widget>
        <Widget>
          <section aria-labelledby="stack">
            <h2 id="stack" className={cardTitle}>
              Stack
            </h2>
            <ul className="-mx-2 mt-5 grid grid-cols-4 gap-x-1 gap-y-4 sm:grid-cols-6">
              {stack.map((tool) => {
                const toolIcon = findStackIcon(tool);
                return (
                  <li
                    key={tool}
                    className="flex flex-col items-center gap-1.5 text-center text-xs leading-tight font-semibold text-balance"
                  >
                    {toolIcon && <AppTile {...toolIcon} className="size-12 text-xl" />}
                    {tool}
                  </li>
                );
              })}
            </ul>
          </section>
        </Widget>
      </div>

      <nav aria-labelledby="more-projects" className="mt-14">
        <h2 id="more-projects" className={cn(heading, "on-wallpaper text-4xl sm:text-5xl")}>
          More projects
        </h2>
        <Widget className="mt-5 p-3 sm:p-3">
          <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/projects/${other.slug}`}
                  className="flex items-center gap-3 rounded-2xl p-3 text-lg font-semibold underline-offset-4 outline-none hover:bg-[rgb(var(--wall-ink)/0.1)] focus-visible:ring-2 focus-visible:ring-current"
                >
                  <AppTile {...demos[other.slug].icon} className="size-12" />
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </Widget>
      </nav>
    </div>
  );
};
