import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serif } from "@/app/fonts";
import { AppTile } from "@/components/common/app-tile";
import { Widget } from "@/components/common/widget";
import type { Project } from "@/constant/projects";
import { cn } from "@/lib/utils";
import { demos } from "@/components/common/project-demo";

const link =
  "inline-flex items-center gap-0.5 rounded-md py-1 text-sm font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current";

const ExternalLink = ({ href, project, children }: { href: string; project: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${children}: ${project}`} className={link}>
    {children}
    <ArrowUpRight className="size-3.5" aria-hidden />
  </a>
);

/** A project as a glass card, with a small example of it at work. */
export const ProjectCard = ({ name, slug, description, links }: Project) => {
  const demo = demos[slug];
  const onNpm = links.live?.includes("npmjs.com");

  return (
    <Widget>
      <article data-analytics-project={slug} className="flex grow flex-col">
        <div className="flex items-center gap-3">
          {demo && <AppTile {...demo.icon} className="size-11" />}
          <h3 className={cn(serif.className, "text-4xl leading-none tracking-tight [text-shadow:var(--wall-shadow)]")}>
            {name}
          </h3>
        </div>
        <p className="mt-3 text-[0.95rem] leading-normal text-pretty">{demo?.summary ?? description}</p>
        <div className="flex grow flex-col justify-center py-4">{demo?.example}</div>
        <div className="flex flex-wrap gap-x-5">
          <Link href={`/projects/${slug}`} aria-label={`Case study: ${name}`} className={link}>
            Case study
          </Link>
          {links.live && (
            <ExternalLink href={links.live} project={name}>
              {onNpm ? "npm" : "Live"}
            </ExternalLink>
          )}
          {links.github && (
            <ExternalLink href={links.github} project={name}>
              GitHub
            </ExternalLink>
          )}
        </div>
      </article>
    </Widget>
  );
};
