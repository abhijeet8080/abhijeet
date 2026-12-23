import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./WindowSurface.module.css";

export const WindowSidebar = ({ label, children }: { label: string; children: ReactNode }) => (
  <nav aria-label={label} className={cn(styles.sidebar, "flex min-h-0 flex-col")}>
    <div className={styles.sidebarTop} data-window-drag />
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-2.5" data-lenis-prevent>
      {children}
    </div>
  </nav>
);

interface WindowToolbarProps {
  title: string;
  back: (() => void) | null;
  forward: (() => void) | null;
  children?: ReactNode;
}

export const WindowToolbar = ({ title, back, forward, children }: WindowToolbarProps) => (
  <header className={cn(styles.toolbar, "cursor-default select-none")} data-window-drag>
    <div className={styles.capsule}>
      <button type="button" aria-label="Back" disabled={!back} onClick={back ?? undefined}>
        <ChevronLeft className="size-[18px]" aria-hidden />
      </button>
      <button type="button" aria-label="Forward" disabled={!forward} onClick={forward ?? undefined}>
        <ChevronRight className="size-[18px]" aria-hidden />
      </button>
    </div>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </header>
);
