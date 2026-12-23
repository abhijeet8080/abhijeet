"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useDragControls,
  useReducedMotion,
} from "motion/react";
import { Maximize2, Minimize2, Minus, X } from "lucide-react";
import { useWindowStore, type AppWindowData } from "@/store/windowStore";
import { playPop } from "@/lib/sounds";
import { OS_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { redrawGlass, PanelGlass } from "./GlassSlab";
import styles from "./WindowSurface.module.css";

interface AppWindowProps {
  win: AppWindowData;
  width?: number;
  height?: number;
  children: React.ReactNode;
}

const MENU_BAR_HEIGHT = 28; // h-7

export const AppWindow = ({
  win,
  width = 660,
  height = 420,
  children,
}: AppWindowProps) => {
  const {
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    destroyWindow,
  } = useWindowStore();

  const controls = useAnimationControls();
  const dragControls = useDragControls();
  const isActive = useWindowStore((s) => s.activeWindowId === win.id);
  const reduceMotion = useReducedMotion();

  const surfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const transition = { duration: reduceMotion ? 0 : 0.25, ease: OS_EASE };

    if (win.isClosing) {
      playPop();
      void controls.start({ opacity: 0, scale: 0.92, y: 12, transition })
        .then(() => destroyWindow(win.id));
    } else if (win.isMinimized) {
      playPop();
      void controls.start({ opacity: 0, scale: 0.4, y: 320, transition });
    } else {
      void controls.start({ opacity: 1, scale: 1, y: 0, transition });
    }
  }, [controls, destroyWindow, reduceMotion, win.id, win.isClosing, win.isMinimized]);

  const cascade = win.spawnIndex * 28;

  const isDismissed = win.isMinimized || win.isClosing;
  const left = `calc(50% - ${width / 2}px + ${cascade - 56}px)`;
  const top = `calc(50% - ${height / 2}px + ${cascade - 70}px)`;
  const ZoomIcon = win.isMaximized ? Minimize2 : Maximize2;

  return (
    <motion.div
      drag={!win.isMaximized}
      transformTemplate={win.isMaximized ? () => "none" : undefined}
      dragListener={false}
      dragControls={dragControls}
      dragMomentum={false}
      dragElastic={0}
      onDrag={() => redrawGlass(surfaceRef.current)}
      onPointerDown={() => focusWindow(win.id)}
      data-app-window
      inert={isDismissed}
      aria-hidden={isDismissed}
      style={{
        zIndex: win.zIndex,
        left: win.isMaximized
          ? 0
          : `clamp(8px, ${left}, max(8px, calc(100vw - ${width + 8}px)))`,
        top: win.isMaximized
          ? MENU_BAR_HEIGHT
          : `clamp(${MENU_BAR_HEIGHT + 8}px, ${top}, max(${MENU_BAR_HEIGHT + 8}px, calc(100dvh - ${height + 64}px)))`,
        width: win.isMaximized ? "100%" : `min(${width}px, calc(100vw - 16px))`,
        height: win.isMaximized
          ? `calc(100dvh - ${MENU_BAR_HEIGHT}px)`
          : `min(${height}px, calc(100dvh - 100px))`,
        maxWidth: "100vw",
      }}
      className={cn("fixed", isDismissed && "pointer-events-none")}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 24 }}
        ref={surfaceRef}
        data-glass-host=""
        animate={controls}
        onUpdate={() => redrawGlass(surfaceRef.current)}
        role="group"
        aria-label={win.title}
        onPointerDown={(event) => {
          // Any toolbar moves the window, except from the controls on it.
          const target = event.target as HTMLElement;
          if (win.isMaximized || !target.closest("[data-window-drag]")) return;
          if (target.closest("button, a, select, input, [role=radiogroup]")) return;
          dragControls.start(event);
        }}
        className={cn(
          styles.window,
          win.type === "terminal" && styles.terminal,
          "flex h-full flex-col",
          win.isMaximized && styles.maximized,
          isActive && styles.active,
        )}
      >
        {/* Only the front window is live glass; the ones behind stay frosted. */}
        <PanelGlass large enabled={isActive && !win.isMaximized} />
        <div className={styles.shadow} aria-hidden />
        <div className={styles.controls}>
          <button
            type="button"
            onClick={() => closeWindow(win.id)}
            className={cn(styles.control, styles.close)}
            aria-label="Close"
          >
            <span className={styles.light} aria-hidden>
              <X size={9} strokeWidth={2.5} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => minimizeWindow(win.id)}
            className={cn(styles.control, styles.minimize)}
            aria-label="Minimize"
          >
            <span className={styles.light} aria-hidden>
              <Minus size={9} strokeWidth={2.5} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => maximizeWindow(win.id)}
            className={cn(styles.control, styles.zoom)}
            aria-label={win.isMaximized ? "Restore window size" : "Zoom"}
          >
            <span className={styles.light} aria-hidden>
              <ZoomIcon size={8} strokeWidth={2.5} />
            </span>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-[inherit]" data-lenis-prevent>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AppWindow;
