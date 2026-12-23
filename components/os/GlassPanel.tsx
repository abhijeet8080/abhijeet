"use client";

import { useRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { PanelGlass, redrawGlass } from "./GlassSlab";
import styles from "./DesktopChrome.module.css";

interface GlassPanelProps
  extends Omit<HTMLMotionProps<"div">, "children" | "className"> {
  size: "menu" | "card" | "large";
  live?: boolean;
  /** Classes for the element that places and animates the panel. */
  wrapperClassName?: string;
  /** Classes for the element that holds the content. */
  paneClassName?: string;
  children: ReactNode;
}

/** One sheet of liquid glass, frosted behind its content and clear at the rim. */
export const GlassPanel = ({
  size,
  live,
  wrapperClassName,
  paneClassName,
  children,
  ...props
}: GlassPanelProps) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div {...props} className={wrapperClassName} onUpdate={() => redrawGlass(ref.current)}>
      <div
        ref={ref}
        data-glass-host=""
        className={cn(
          styles.slab,
          size === "card" && styles.slabCard,
          size === "menu" && styles.slabMenu
        )}
      >
        <PanelGlass live={live} />
        <div className={cn(styles.slabPane, paneClassName)}>{children}</div>
      </div>
    </motion.div>
  );
};
