"use client";

import { AnimatePresence, motion } from "motion/react";
import { OS_MENU_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/utils";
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
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -4 }}
          transition={OS_MENU_TRANSITION}
          className={cn(
            styles.popover,
            "absolute left-0 top-full z-50 mt-1.5 min-w-[220px] origin-top-left rounded-xl p-1.5",
            className
          )}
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
                    ? "text-os-ink/35"
                    : "text-os-ink/95"
                )}
              >
                <span className="truncate">{item.label}</span>
                {item.shortcut && (
                  <span
                    className={cn(
                      "shrink-0 text-[12px]",
                      item.disabled
                        ? "text-os-ink/25"
                        : "text-os-ink/55 group-hover:text-white/80"
                    )}
                  >
                    {item.shortcut}
                  </span>
                )}
              </button>
            )
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuDropdown;