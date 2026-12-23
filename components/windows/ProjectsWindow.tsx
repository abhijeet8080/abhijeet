"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FileText,
  Grid2X2,
  List,
  Mic,
  NotebookPen,
  Star,
  GitPullRequest,
  Video,
} from "lucide-react";
import Image from "next/image";
import { WindowSidebar, WindowToolbar } from "@/components/os/WindowParts";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import styles from "@/components/os/WindowSurface.module.css";
import { selected_works, works } from "@/constant/projects";
import { cn } from "@/lib/utils";
import { useHistoryState } from "@/hooks/useHistoryState";
import { useWindowStore } from "@/store/windowStore";

const projects = [...selected_works, ...works];

const projectIcons = {
  rika: { folder: "blue", icon: Video },
  aria: { folder: "green", icon: Mic },
  redai: { folder: "purple", icon: Code2 },
  notebooklm: { folder: "orange", icon: NotebookPen },
  bugbot: { folder: "pink", icon: GitPullRequest },
} as const;

const locations = [
  { id: "all", name: "All Projects", icon: BriefcaseBusiness, count: projects.length },
  { id: "selected", name: "Selected Work", icon: Star, count: selected_works.length },
] as const;

type LocationId = (typeof locations)[number]["id"];

const views = [
  { value: "icons", label: <Grid2X2 aria-hidden />, "aria-label": "Icon view" },
  { value: "list", label: <List aria-hidden />, "aria-label": "List view" },
] as const;

const ProjectFolder = ({ slug, className }: { slug: string; className: string }) => {
  const appearance = projectIcons[slug as keyof typeof projectIcons];
  const Symbol = appearance?.icon ?? BriefcaseBusiness;
  return (
    <span className={cn("relative block shrink-0", className)} aria-hidden>
      <Image
        src={`/icons/mactahoe/${appearance?.folder ?? "blue"}-folder.svg`}
        alt=""
        width={64}
        height={64}
        unoptimized
        draggable={false}
        className="h-auto w-full"
      />
      <Symbol className="absolute top-[56%] left-1/2 h-auto w-[27%] -translate-1/2 text-black/45" />
    </span>
  );
};

export const ProjectsWindow = ({ id }: { id: string }) => {
  const closeWindow = useWindowStore((state) => state.closeWindow);
  const { current, push, back, forward } = useHistoryState<{ location: LocationId; slug: string | null }>({
    location: "all",
    slug: null,
  });
  const { location, slug: openSlug } = current;
  const [view, setView] = useState<(typeof views)[number]["value"]>("icons");
  const scrollRef = useRef<HTMLDivElement>(null);
  const previousFolder = useRef<HTMLButtonElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const visibleProjects = location === "all" ? projects : selected_works;
  const openedProject = visibleProjects.find((project) => project.slug === openSlug);
  const title = locations.find((item) => item.id === location)?.name ?? "Projects";

  const openLocation = (next: LocationId) => {
    if (next === location && !openSlug) return;
    previousFolder.current = null;
    push({ location: next, slug: null });
  };

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    if (openSlug) headingRef.current?.focus({ preventScroll: true });
    else previousFolder.current?.focus({ preventScroll: true });
  }, [location, openSlug]);

  return (
    <div className="flex h-full min-h-0">
      <WindowSidebar label="Project locations">
        <p className={styles.sidebarLabel}>Portfolio</p>
        {locations.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={item.id === location ? "location" : undefined}
            onClick={() => openLocation(item.id)}
            className={styles.row}
          >
            <item.icon aria-hidden />
            {item.name}
            <span className={styles.count}>{item.count}</span>
          </button>
        ))}
      </WindowSidebar>

      <section aria-label="Project files" className={cn(styles.pane, "flex min-w-0 flex-1 flex-col overflow-hidden")}>
        <WindowToolbar title={openedProject?.name ?? title} back={back} forward={forward}>
          {!openedProject && (
            <GlassTabs
              aria-label="Folder views"
              options={views}
              value={view}
              onValueChange={setView}
              size="sm"
              className={styles.viewOptions}
              highlightClassName="bg-(--window-selected)"
            />
          )}
          <div className={styles.capsule}>
            <Link href="/projects" onNavigate={() => closeWindow(id)}>
              <span className="max-sm:sr-only">Projects page</span>
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </WindowToolbar>

        <div className="flex gap-1 px-3 pb-1 sm:hidden">
          {locations.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.id === location ? "location" : undefined}
              onClick={() => openLocation(item.id)}
              className={styles.row}
            >
              <item.icon aria-hidden />
              {item.name}
            </button>
          ))}
        </div>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ul
            hidden={!!openedProject}
            className={cn(
              "p-2 sm:px-3",
              !openedProject && (view === "icons"
                ? "grid grid-cols-2 gap-1 sm:grid-cols-4 sm:gap-y-3"
                : "space-y-1"),
            )}
          >
            {visibleProjects.map((project) => (
              <li key={project.slug} className="min-w-0">
                <button
                  type="button"
                  onClick={(event) => {
                    previousFolder.current = event.currentTarget;
                    push({ location, slug: project.slug });
                  }}
                  className={cn(
                    styles.file,
                    "flex w-full cursor-default items-center rounded-xl",
                    view === "icons" ? "flex-col gap-1 py-1" : "gap-2 px-2 py-0.5 text-left",
                  )}
                >
                  <span className={cn(styles.fileIcon, "rounded-xl", view === "icons" && "px-2")}>
                    <ProjectFolder slug={project.slug} className={view === "icons" ? "w-20 sm:w-[88px]" : "w-10"} />
                  </span>
                  <span className="min-w-0">
                    <span className={cn(styles.fileName, "block w-fit max-w-full truncate text-[13px] font-medium")}>{project.name}</span>
                    {view === "list" && (
                      <span className="block truncate px-2 text-xs text-(--window-muted)">
                        {project.technologies.slice(0, 3).join(" · ")}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {openedProject && (
            <div className="px-4 pt-2 pb-6 sm:px-5">
              <div className="flex items-center gap-3 sm:gap-4">
                <ProjectFolder slug={openedProject.slug} className="w-[72px] sm:w-[88px]" />
                <h3 ref={headingRef} tabIndex={-1} className="text-xl font-semibold outline-none">
                  {openedProject.name}
                </h3>
              </div>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-(--window-muted)">
                {openedProject.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/projects/${openedProject.slug}`}
                  onNavigate={() => closeWindow(id)}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full bg-(--window-blue) px-4 text-xs font-semibold text-white hover:brightness-110"
                >
                  <FileText className="size-4" aria-hidden />
                  Case study
                </Link>
                {openedProject.links.live && (
                  <a href={openedProject.links.live} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 rounded-full bg-(--window-selected) px-4 text-xs font-semibold hover:brightness-110">
                    Live site <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
                {openedProject.links.github && (
                  <a href={openedProject.links.github} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 rounded-full bg-(--window-selected) px-4 text-xs font-semibold hover:brightness-110">
                    Source code <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
