"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { toast } from "sonner";
import { usePathname } from "next/navigation";

import {
  AboutIcon,
  CodeIcon,
  ExperienceIcon,
  FinderIcon,
  LaunchpadIcon,
  MailIcon,
  SettingsIcon,
  TerminalIcon,
  TrashIcon,
  MacFolderIcon,
} from "./icons";
import { cn } from "@/lib/utils";
import { DockGlass, redrawGlass } from "./GlassSlab";
import styles from "./DesktopChrome.module.css";
import { PROJECTS_WINDOW, useWindowStore, type WindowType } from "@/store/windowStore";
import { useSystemStore } from "@/store/systemStore";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSectionNavigation } from "@/lib/navigation";
import { playClick } from "@/lib/sounds";

/** Grace period before hiding once the pointer leaves the dock/edge-zone — avoids flicker. */
const HIDE_DELAY_MS = 350;
/** How long the dock stays revealed after a window is minimized, so you can see where it went. */
const MINIMIZE_PEEK_MS = 1500;
/** How long the dock stays revealed after an upward scroll. */
const SCROLL_PEEK_MS = 1600;

type IconComponent = React.ComponentType<{ className?: string }>;

type DockAction =
  | { kind: "scroll"; target: string }
  | { kind: "spotlight" }
  | { kind: "window"; id: string; type: WindowType; title: string }
  | { kind: "trash" };

interface DockApp {
  id: string;
  name: string;
  icon: IconComponent;
  action: DockAction;
  /** Finder is always "running" like on macOS */
  alwaysRunning?: boolean;
}

const APPS: DockApp[] = [
  { id: "finder", name: "Finder", icon: FinderIcon, action: { kind: "window", id: PROJECTS_WINDOW[0], type: PROJECTS_WINDOW[1], title: PROJECTS_WINDOW[2] }, alwaysRunning: true },
  { id: "launchpad", name: "Launchpad", icon: LaunchpadIcon, action: { kind: "spotlight" } },
  { id: "about", name: "About", icon: AboutIcon, action: { kind: "scroll", target: "about" } },
  { id: "experience", name: "Experience", icon: ExperienceIcon, action: { kind: "scroll", target: "experience" } },
  { id: "skills", name: "Skills", icon: CodeIcon, action: { kind: "scroll", target: "skills" } },
  { id: "contact", name: "Contact", icon: MailIcon, action: { kind: "scroll", target: "contact" } },
  { id: "terminal", name: "Terminal", icon: TerminalIcon, action: { kind: "window", id: "terminal", type: "terminal", title: "Terminal — zsh" } },
  { id: "settings", name: "System Settings", icon: SettingsIcon, action: { kind: "window", id: "settings", type: "settings", title: "System Settings" } },
];

const WORK_FOLDER: DockApp = { id: "work", name: "Work", icon: MacFolderIcon, action: { kind: "scroll", target: "work" } };
const TRASH: DockApp = { id: "trash", name: "Trash", icon: TrashIcon, action: { kind: "trash" } };

/** Pointer distance (px) at which an icon stops magnifying. */
const MAGNIFY_RADIUS = 150;

interface DockCellProps {
  label: string;
  ariaLabel?: string;
  mouseX: MotionValue<number>;
  iconSize: [number, number];
  isRunning?: boolean;
  /** Bounce like a launching macOS app when activated. */
  bounces?: boolean;
  onActivate: () => void;
  className?: string;
  children: React.ReactNode;
}

/**
 * One dock slot. Its width follows the magnified icon so neighbours make room,
 * but its height stays fixed: icons rise out of the shelf, as on macOS.
 */
const DockCell = ({
  label,
  ariaLabel = label,
  mouseX,
  iconSize: [base, max],
  isRunning = false,
  bounces = false,
  onActivate,
  className,
  children,
}: DockCellProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [iconRef, animate] = useAnimate<HTMLSpanElement>();
  const reducedMotion = useReducedMotion();

  const target = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || !Number.isFinite(x)) return base;
    const distance = Math.abs(x - bounds.x - bounds.width / 2);
    if (distance >= MAGNIFY_RADIUS) return base;
    // Cosine falloff gives the smooth wave of the macOS dock.
    return base + ((max - base) * (1 + Math.cos((distance / MAGNIFY_RADIUS) * Math.PI))) / 2;
  });
  const size = useSpring(target, { mass: 0.1, stiffness: 320, damping: 24 });

  const handleClick = () => {
    if (bounces && !reducedMotion && iconRef.current) {
      animate(
        iconRef.current,
        { y: [0, -26, 0, -12, 0] },
        { duration: 0.85, times: [0, 0.28, 0.56, 0.78, 1], ease: ["easeOut", "easeIn", "easeOut", "easeIn"] }
      );
    }
    onActivate();
  };

  return (
    <motion.div
      ref={ref}
      style={{ width: size, height: base }}
      className={cn(styles.dockCell, "relative shrink-0")}
    >
      <div className="group absolute inset-x-0 bottom-0 aspect-square">
        <span aria-hidden className={styles.dockLabel}>
          {label}
        </span>
        <button
          type="button"
          onClick={handleClick}
          className="block h-full w-full cursor-default rounded-[24%]"
          aria-label={ariaLabel}
        >
          <span ref={iconRef} className={cn("grid h-full w-full place-items-center", className)}>
            {children}
          </span>
        </button>
      </div>
      <span className={styles.dockDot} data-running={isRunning} />
    </motion.div>
  );
};

/** Fake window preview shown for a minimized window. */
const MinimizedPreview = () => (
  <span className="flex h-[78%] w-[92%] flex-col overflow-hidden rounded-md border border-white/20 bg-zinc-900 shadow-lg">
    <span className="flex h-[18%] min-h-1.5 items-center gap-0.5 bg-zinc-700/70 px-1">
      <span className="h-[3px] w-[3px] rounded-full bg-[#FF5F57]" />
      <span className="h-[3px] w-[3px] rounded-full bg-[#FEBC2E]" />
      <span className="h-[3px] w-[3px] rounded-full bg-[#28C840]" />
    </span>
    <span className="flex flex-1 flex-col gap-[2px] p-1">
      <span className="h-[2px] w-4/5 rounded bg-zinc-600/70" />
      <span className="h-[2px] w-3/5 rounded bg-zinc-600/50" />
      <span className="h-[2px] w-2/3 rounded bg-zinc-600/40" />
    </span>
  </span>
);

export const Dock = () => {
  const mouseX = useMotionValue(Infinity);
  const shelfRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const goSection = useSectionNavigation();
  const isHome = pathname === "/";
  /** True while the hero section is on screen (only tracked on home). */
  const [heroInView, setHeroInView] = useState(true);
  /** The dock is pinned (always visible) only over the hero — the "desktop".
      Past the hero it returns to the usual auto-hide behavior. */
  const pinned = isHome && heroInView;

  // `hidden` is only ever changed inside real event handlers (or a store
  // subscription callback below) — never synchronously inside an effect
  // body, so a debounced hide can't race a reveal.
  const [hidden, setHidden] = useState(true);
  /** Mobile-only visibility driver: hide on scroll down, reveal on scroll up. */
  const [scrollHidden, setScrollHidden] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** True while the pointer is over the dock — scroll-down never hides it then. */
  const hoverRef = useRef(false);

  const clearHideTimer = useCallback(() => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  // Cancels any pending hide and shows the dock immediately.
  const reveal = useCallback(() => {
    clearHideTimer();
    setHidden(false);
  }, [clearHideTimer]);

  // Hides after a short grace period, so briefly crossing the gap between
  // the edge zone and the dock (or a jittery mouse) doesn't cause flicker —
  // reveal() cancels this if the pointer lands somewhere else that counts.
  const scheduleHide = useCallback(
    (delay = HIDE_DELAY_MS) => {
      clearHideTimer();
      hideTimer.current = setTimeout(() => setHidden(true), delay);
    },
    [clearHideTimer]
  );

  useEffect(() => clearHideTimer, [clearHideTimer]);

  // Watches the hero section: the dock stays pinned while it is on screen
  // and reverts to auto-hide behavior once you scroll past it.
  useEffect(() => {
    if (!isHome) return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.12 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, [isHome]);

  // Leaving the hero tucks the dock away (unless the pointer is on it).
  useEffect(() => {
    if (!pinned && !isMobile && !hoverRef.current) scheduleHide(300);
  }, [pinned, isMobile, scheduleHide]);

  const { windows, openWindow, focusWindow, minimizeWindow, activeWindowId } =
    useWindowStore();
  const toggleSpotlight = useSystemStore((s) => s.toggleSpotlight);

  // Compact static icons on touch, magnifying icons on desktop
  const iconSize: [number, number] = isMobile
    ? [36, 36]
    : reducedMotion
      ? [50, 50]
      : [50, 86];

  const minimizedWindows = Object.values(windows).filter(
    (w) => w.isOpen && w.isMinimized
  );

  /** A full-size window, not the wallpaper, is what shows through the glass. */
  const overWindow = Object.values(windows).some(
    (w) => w.isOpen && w.isMaximized && !w.isMinimized && !w.isClosing
  );

  // Peek the dock whenever a window is freshly minimized, like the genie
  // effect on macOS — the user should see where the window landed even if
  // their pointer isn't anywhere near the bottom edge. Subscribing directly
  // to the store (rather than diffing a derived count in an effect body)
  // keeps the setState call inside a callback that only runs in response to
  // an actual external change, not on every render.
  useEffect(() => {
    const countMinimized = (ws: typeof windows) =>
      Object.values(ws).filter((w) => w.isOpen && w.isMinimized).length;
    let prevCount = countMinimized(useWindowStore.getState().windows);

    return useWindowStore.subscribe((state) => {
      const nextCount = countMinimized(state.windows);
      if (nextCount > prevCount) {
        reveal();
        scheduleHide(MINIMIZE_PEEK_MS);
      }
      prevCount = nextCount;
    });
  }, [reveal, scheduleHide]);

  // Scroll-direction visibility: scrolling up reveals the dock (a quick peek
  // on desktop — re-hides unless hovered; persistent on mobile), scrolling
  // down tucks it away for more reading room. Works with Lenis since it
  // still emits native window scroll events.
  useEffect(() => {
    if (pinned) return; // dock stays visible on the home desktop

    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        const delta = y - lastY;
        lastY = y;
        if (Math.abs(delta) < 4) return; // ignore jitter

        if (delta < 0) {
          // Scrolling up → reveal
          if (isMobile) {
            setScrollHidden(false);
          } else {
            reveal();
            scheduleHide(SCROLL_PEEK_MS);
          }
        } else if (y > 80) {
          // Scrolling down (past the very top) → hide
          if (isMobile) {
            setScrollHidden(true);
          } else if (!hoverRef.current) {
            clearHideTimer();
            setHidden(true);
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile, pinned, reveal, scheduleHide, clearHideTimer]);

  const handleActivate = (app: DockApp) => {
    playClick();
    const action = app.action;

    if (action.kind === "scroll") return goSection(action.target);
    if (action.kind === "spotlight") return toggleSpotlight();
    if (action.kind === "trash") {
      toast("Trash is empty — your code is safe.");
      return;
    }

    // Window apps: open / focus / minimize like macOS
    const win = windows[action.id];
    if (!win || !win.isOpen || win.isClosing) {
      openWindow(action.id, action.type, action.title);
    } else if (win.isMinimized || activeWindowId !== action.id) {
      focusWindow(action.id);
    } else {
      minimizeWindow(action.id);
    }
  };

  const isRunning = (app: DockApp) =>
    app.alwaysRunning || !!windows[app.id]?.isOpen;

  const renderApp = (app: DockApp) => (
    <DockCell
      key={app.id}
      label={app.name}
      mouseX={mouseX}
      iconSize={iconSize}
      isRunning={isRunning(app)}
      bounces={app.action.kind === "window" && !windows[app.action.id]?.isOpen}
      onActivate={() => handleActivate(app)}
    >
      <app.icon className="w-full" />
    </DockCell>
  );

  return (
    <>
      {/* Bottom-edge hot zone: hovering here reveals the dock, independent of
          whether the pointer goes on to enter the dock itself. Skipped on
          mobile (no hover concept) and on pinned pages like home where the
          dock is always visible. */}
      {!isMobile && !pinned && (
        <div
          aria-hidden
          onMouseEnter={reveal}
          onMouseLeave={() => scheduleHide()}
          className="fixed inset-x-0 bottom-0 z-[590] h-3"
        />
      )}

      <motion.div
        data-os-chrome
        initial={{ y: "140%" }}
        animate={{
          y: (pinned ? false : isMobile ? scrollHidden : hidden)
            ? "140%"
            : "0%",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
        onUpdate={() => redrawGlass(shelfRef.current)}
        className="fixed bottom-2 left-1/2 z-[600] -translate-x-1/2"
      >
        <div
          onMouseEnter={() => {
            hoverRef.current = true;
            reveal();
          }}
          onMouseLeave={() => {
            hoverRef.current = false;
            if (!pinned) scheduleHide();
            mouseX.set(Infinity);
          }}
          onMouseMove={(e) => mouseX.set(e.clientX)}
          data-over-wallpaper={pinned && !overWindow}
          data-over-window={overWindow}
          className={cn(styles.dock, "relative rounded-[20px] md:rounded-[26px]")}
        >
          {/* The glass is its own layer, so magnified icons can rise out of it. */}
          <div ref={shelfRef} data-glass-host="" className={styles.dockShelf} aria-hidden>
            <DockGlass />
            <div className={styles.dockFrost} />
          </div>
          <div className="relative flex max-w-[calc(100vw-12px)] items-end gap-[3px] overflow-x-auto px-2 pt-2 pb-2.5 md:gap-0.5 md:overflow-visible md:px-3 md:pt-2.5 md:pb-3.5">
            {APPS.map(renderApp)}

            {/* Like macOS: folders, minimized windows and Trash sit past the divider */}
            <div className={styles.dockDivider} />
            {renderApp(WORK_FOLDER)}
            {minimizedWindows.map((w) => (
              <DockCell
                key={w.id}
                label={w.title}
                ariaLabel={`Restore ${w.title}`}
                mouseX={mouseX}
                iconSize={iconSize}
                onActivate={() => {
                  playClick();
                  focusWindow(w.id);
                }}
              >
                <MinimizedPreview />
              </DockCell>
            ))}
            {renderApp(TRASH)}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Dock;

