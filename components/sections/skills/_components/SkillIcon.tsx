import type { skillsData } from "@/constant/skills";

type Skill = (typeof skillsData)[number]["data"][number];

/** A skill as a Mac app icon with its name below. */
export const SkillIcon = ({ title, mark: Mark, tile, ink = "#FFFFFF" }: Skill) => (
  <li className="flex flex-col items-center gap-1.5 text-center text-xs leading-tight font-semibold">
    <span
      aria-hidden
      className="relative grid size-13 place-items-center rounded-[24%] shadow-[0_2px_6px_rgb(0_0_0/0.3),inset_0_1px_rgb(255_255_255/0.28),inset_0_0_0_0.5px_rgb(255_255_255/0.16)] [text-shadow:none] after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white/15 after:to-transparent after:to-55% sm:size-14"
      style={{ backgroundColor: tile, color: ink }}
    >
      {typeof Mark === "string" ? (
        <span className="text-[1.4rem] leading-none font-bold">{Mark}</span>
      ) : (
        <Mark className="size-[58%]" />
      )}
    </span>
    {title}
  </li>
);
