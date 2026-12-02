"use client";

import { BriefcaseBusiness } from "lucide-react";
import { playClick } from "@/lib/sounds";
import { PROJECTS_WINDOW, useWindowStore } from "@/store/windowStore";
import { FolderIcon } from "./FolderIcon";

export const DesktopProjects = () => {
  const openWindow = useWindowStore((state) => state.openWindow);

  return (
    <button
      type="button"
      data-os-chrome
      aria-label="Open Projects folder"
      onClick={() => {
        playClick();
        openWindow(...PROJECTS_WINDOW);
      }}
      className="group absolute top-12 right-3 z-20 flex w-[78px] flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 font-[system-ui] tracking-normal text-white hover:bg-black/15 focus-visible:outline-2 focus-visible:outline-white sm:right-7 sm:w-[92px] sm:gap-1 sm:py-2"
    >
      <FolderIcon className="w-12 transition-transform group-active:scale-95 sm:w-16" symbol={<BriefcaseBusiness />} />
      <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-xs font-semibold shadow-sm">
        Projects
      </span>
    </button>
  );
};
