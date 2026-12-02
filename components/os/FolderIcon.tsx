import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./FolderIcon.module.css";

interface FolderIconProps {
  className?: string;
  tone?: "sky" | "mint" | "violet" | "amber" | "rose";
  symbol?: ReactNode;
}

export const FolderIcon = ({ className, tone, symbol }: FolderIconProps) => (
  <span className={cn(styles.icon, "w-full", className)} data-tone={tone} aria-hidden="true">
    <span className={styles.back} />
    <span className={styles.paper} />
    <span className={styles.front}>{symbol}</span>
  </span>
);
