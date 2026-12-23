"use client";

import { AnimatePresence } from "motion/react";
import { OS_MENU_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { GlassPanel } from "./GlassPanel";
import styles from "./DesktopChrome.module.css";

export interface MenuItem {
  label?: string;
  shortcut?: string;
  disabled?: boolean;
  divider?: boolean;
  action?: () => void;
}

interface MenuDropdownProps {
  isOpen: boolean;
  items: MenuItem[];
  className?: string;
}

export const MenuDropdown = ({
  isOpen,
  items,
  className,
}: MenuDropdownProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <GlassPanel
          size="menu"
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -4 }}
          transition={OS_MENU_TRANSITION}
          wrapperClassName={cn(
            "absolute left-0 top-full z-50 mt-1.5 min-w-[230px] origin-top-left",
            className
          )}
          paneClassName={cn(styles.menuPane, "p-1")}
        >
          {items.map((item, i) =>
            item.divider ? (
              <div key={`divider-${i}`} className="mx-2 my-1 h-px bg-os-ink/10" />
            ) : (
              <button
                key={`${item.label}-${i}`}
                type="button"
                disabled={item.disabled}
                onClick={item.action}
                className={cn(
                  styles.menuItem,
                  "group flex min-h-7 w-full cursor-default items-center justify-between gap-6 rounded-[7px] px-2.5 text-left text-[13px] select-none",
                  item.disabled
                    ? "text-os-ink/55"
                    : "text-os-ink/95"
                )}
              >
                <span className="truncate">{item.label}</span>
                {item.shortcut && (
                  <span
                    className={cn(
                      "shrink-0 text-[12px]",
                      item.disabled
                        ? "text-os-ink/55"
                        : "text-os-ink/80 group-hover:text-white/85 group-focus-visible:text-white/85"
                    )}
                  >
                    {item.shortcut}
                  </span>
                )}
              </button>
            )
          )}
        </GlassPanel>
      )}
    </AnimatePresence>
  );
};

export default MenuDropdown;