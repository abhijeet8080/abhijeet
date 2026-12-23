"use client";

import { playClick } from "@/lib/sounds";
import { PROJECTS_WINDOW, useWindowStore } from "@/store/windowStore";
import { MacFolderIcon } from "./icons";

export const DesktopProjects = () => {
  const openWindow = useWindowStore((state) => state.openWindow);

  return (
    <button
      type="button"
      data-os-chrome
      data-on-desktop
      aria-label="Open Projects folder"
      onClick={() => {
        playClick();
        openWindow(...PROJECTS_WINDOW);
      }}
      className="group absolute top-12 right-3 z-20 flex w-[78px] flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 font-[system-ui] tracking-normal hover:bg-[rgb(var(--wall-contrast)/15%)] focus-visible:outline-2 focus-visible:outline-[rgb(var(--wall-ink))] sm:right-7 sm:w-[92px] sm:gap-1 sm:py-2"
    >
      <MacFolderIcon className="-my-1 w-14 transition-transform group-active:scale-95 sm:w-[72px]" />
      <span className="rounded-full bg-[rgb(var(--wall-contrast)/45%)] px-2.5 py-0.5 text-xs font-semibold text-[rgb(var(--wall-ink))] shadow-sm transition-colors duration-700">
        Projects
      </span>
    </button>
  );
};
