"use client";

import { toast } from "sonner";
import { AppTile } from "@/components/common/app-tile";
import { socials } from "@/constant/social";

const TILES: Record<string, string> = {
  GitHub: "#18181B",
  LinkedIn: "#0A66C2",
  X: "#0A0A0A",
  Instagram: "#D6336C",
  Discord: "#5865F2",
  Email: "#1D8FE8",
};

const app =
  "flex w-20 cursor-pointer flex-col items-center gap-1 rounded-xl text-xs leading-tight font-semibold outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-transparent";

const copy = async (name: string, handle: string) => {
  try {
    await navigator.clipboard.writeText(handle);
    toast.success(`${name} username copied`, { description: handle });
  } catch {
    toast(`${name} username`, { description: handle });
  }
};

/** Where else to find me, as Mac apps. One without a profile page copies its username. */
export const SocialApps = () => (
  <ul className="on-wallpaper mx-auto mt-6 grid grid-cols-3 gap-x-6 gap-y-4 tracking-normal [text-shadow:none] sm:grid-cols-6 sm:gap-x-1">
    {socials.map(({ name, handle, url, icon }) => {
      const content = (
        <>
          <AppTile mark={icon} tile={TILES[name] ?? "#3A3A3C"} className="size-12" />
          <span className="rounded-full bg-[rgb(var(--wall-contrast)/45%)] px-2 py-0.5">{name}</span>
        </>
      );
      return (
        <li key={name}>
          {url ? (
            <a
              href={url}
              title={handle}
              {...(url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className={app}
            >
              {content}
            </a>
          ) : (
            <button type="button" title={handle} aria-label={`Copy ${name} username`} onClick={() => copy(name, handle)} className={app}>
              {content}
            </button>
          )}
        </li>
      );
    })}
  </ul>
);
