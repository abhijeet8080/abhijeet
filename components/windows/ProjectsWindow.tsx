"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronLeft,
  Code2,
  FileText,
  FolderClosed,
  Grid2X2,
  List,
  Mic,
  NotebookPen,
  GitPullRequest,
  Video,
} from "lucide-react";
import { FolderIcon } from "@/components/os/FolderIcon";
import styles from "@/components/os/WindowSurface.module.css";
import { selected_works, works } from "@/constant/projects";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/windowStore";

const projects = [...selected_works, ...works];

const projectIcons = {
  rika: { tone: "sky", icon: Video },
  aria: { tone: "mint", icon: Mic },
  redai: { tone: "violet", icon: Code2 },
  notebooklm: { tone: "amber", icon: NotebookPen },
  bugbot: { tone: "rose", icon: GitPullRequest },
} as const;

const locations = [
  { id: "all", name: "All Projects", icon: BriefcaseBusiness, color: "text-sky-300" },
  { id: "selected", name: "Selected Work", icon: FolderClosed, color: "text-amber-300" },
] as const;

const views = [
  { id: "icons", name: "Icon view", icon: Grid2X2 },
  { id: "list", name: "List view", icon: List },
] as const;

const ProjectFolder = ({ slug, className }: { slug: string; className: string }) => {
  const appearance = projectIcons[slug as keyof typeof projectIcons];
  const Symbol = appearance?.icon ?? BriefcaseBusiness;
  return <FolderIcon className={className} tone={appearance?.tone} symbol={<Symbol />} />;
};

export const ProjectsWindow = ({ id }: { id: string }) => {
  const closeWindow = useWindowStore((state) => state.closeWindow);
  const [location, setLocation] = useState<(typeof locations)[number]["id"]>("all");
  const [view, setView] = useState<(typeof views)[number]["id"]>("icons");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const previousFolder = useRef<HTMLButtonElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const visibleProjects = location === "all" ? projects : selected_works;
  const openedProject = visibleProjects.find((project) => project.slug === openSlug);
  const title = locations.find((item) => item.id === location)?.name;

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    if (openSlug) headingRef.current?.focus({ preventScroll: true });
    else previousFolder.current?.focus({ preventScroll: true });
  }, [location, openSlug]);

  return (
    <div className="flex h-full min-h-0 flex-col sm:flex-row">
      <nav
        aria-label="Project locations"
        className={cn(styles.sidebar, "flex shrink-0 gap-1 p-2 sm:w-40 sm:flex-col sm:p-2.5")}
      >
        <p className="hidden px-2 pt-2 pb-1 text-[11px] font-semibold text-(--window-muted) sm:block">
          Portfolio
        </p>
        {locations.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={item.id === location ? "location" : undefined}
            onClick={() => {
              previousFolder.current = null;
              setOpenSlug(null);
              setLocation(item.id);
            }}
            className={cn(
              "flex min-h-8 items-center gap-2 rounded-lg px-2.5 text-left text-xs font-medium text-(--window-muted) hover:bg-white/8 sm:text-[13px]",
              item.id === location && styles.selection,
              item.id === location && "text-white",
            )}
          >
            <item.icon className={cn("size-4 shrink-0", item.color)} aria-hidden />
            {item.name}
          </button>
        ))}
      </nav>

      <section
        aria-label="Project files"
        className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-(--window-content)"
      >
        <div className="flex min-h-11 shrink-0 items-center justify-between gap-3 border-b border-(--window-line) px-3 sm:px-4">
          {openedProject ? (
            <button
              type="button"
              onClick={() => setOpenSlug(null)}
              className="inline-flex min-h-8 items-center gap-1 rounded-lg pr-2 text-xs font-medium text-(--window-accent) hover:bg-white/8"
            >
              <ChevronLeft className="size-4" aria-hidden />
              {title}
            </button>
          ) : (
            <>
              <h2 className="truncate text-sm font-semibold">{title}</h2>
              <div role="group" aria-label="Folder views" className={cn(styles.viewOptions, "flex gap-0.5 p-0.5")}>
                {views.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.name}
                    aria-pressed={view === item.id}
                    onClick={() => setView(item.id)}
                    className="grid h-7 w-8 place-items-center rounded-md text-(--window-muted) hover:bg-white/8"
                  >
                    <item.icon className="size-3.5" aria-hidden />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ul
            hidden={!!openedProject}
            className={cn(
              "p-2 sm:p-4",
              !openedProject && (view === "icons"
                ? "grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-2"
                : "space-y-1"),
            )}
          >
            {visibleProjects.map((project) => (
              <li key={project.slug} className="min-w-0">
                <button
                  type="button"
                  onClick={(event) => {
                    previousFolder.current = event.currentTarget;
                    setOpenSlug(project.slug);
                  }}
                  className={cn(
                    "flex w-full items-center rounded-xl hover:bg-white/7 active:bg-white/12",
                    view === "icons" ? "min-h-23 flex-col justify-center px-2 py-2 sm:min-h-27" : "gap-3 px-3 py-2 text-left",
                  )}
                >
                  <ProjectFolder slug={project.slug} className={view === "icons" ? "w-[68px] sm:w-[86px]" : "w-9"} />
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-medium">{project.name}</span>
                    {view === "list" && (
                      <span className="block truncate text-xs text-(--window-muted)">
                        {project.technologies.slice(0, 3).join(" · ")}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {openedProject && (
            <div className="px-4 pt-5 pb-6 sm:px-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <ProjectFolder slug={openedProject.slug} className="w-[62px] sm:w-[76px]" />
                <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold outline-none">
                  {openedProject.name}
                </h2>
              </div>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-(--window-muted)">
                {openedProject.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/projects/${openedProject.slug}`}
                  onNavigate={() => closeWindow(id)}
                  className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-white/9 px-3 text-xs font-semibold hover:bg-white/15"
                >
                  <FileText className="size-4 text-(--window-accent)" aria-hidden />
                  Case study
                </Link>
                {openedProject.links.live && (
                  <a href={openedProject.links.live} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold hover:bg-white/9">
                    Live site <ArrowUpRight className="size-3.5 text-(--window-accent)" aria-hidden />
                  </a>
                )}
                {openedProject.links.github && (
                  <a href={openedProject.links.github} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold hover:bg-white/9">
                    Source code <ArrowUpRight className="size-3.5 text-(--window-accent)" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex min-h-8 shrink-0 items-center justify-between gap-2 border-t border-(--window-line) px-3 text-[11px] text-(--window-muted) sm:px-4">
          <span className="truncate">{openedProject ? `Projects / ${openedProject.name}` : `${visibleProjects.length} projects`}</span>
          <Link href="/projects" onNavigate={() => closeWindow(id)} className="shrink-0 rounded font-medium text-(--window-accent) hover:underline">
            Projects page
          </Link>
        </div>
      </section>
    </div>
  );
};
