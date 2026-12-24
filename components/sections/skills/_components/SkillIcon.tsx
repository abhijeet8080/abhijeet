import { AppTile } from "@/components/common/app-tile";
import type { Skill } from "@/constant/skills";

/** A skill as a Mac app icon with its name below. */
export const SkillIcon = ({ title, ...icon }: Skill) => (
  <li className="flex flex-col items-center gap-1.5 text-center text-xs leading-tight font-semibold">
    <AppTile {...icon} className="size-13 text-[1.4rem] sm:size-14" />
    {title}
  </li>
);
