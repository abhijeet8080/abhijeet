import { serif } from "@/app/fonts";
import { Widget } from "@/components/common/widget";
import { skillsData } from "@/constant/skills";
import { cn } from "@/lib/utils";
import { SkillIcon } from "./_components/SkillIcon";

/** Skills as app icons, in one open folder per group. */
export const SkillsSection = () => (
  <section
    id="skills"
    aria-labelledby="skills-heading"
    className="relative z-10 flex w-full scroll-mt-7 flex-col justify-center px-4 py-16 sm:px-8 lg:min-h-screen lg:py-20"
  >
    <h2
      id="skills-heading"
      className={cn(serif.className, "on-wallpaper text-center text-5xl leading-none tracking-tight sm:text-6xl")}
    >
      What I build with
    </h2>
    <div className="mx-auto mt-8 grid w-full max-w-2xl gap-3 sm:gap-4 lg:max-w-5xl lg:grid-cols-2">
      {skillsData.map((group) => (
        <Widget key={group.title}>
          <h3
            className={cn(serif.className, "text-[1.7rem] leading-none tracking-tight [text-shadow:var(--wall-shadow)]")}
          >
            {group.title}
          </h3>
          <ul className="-mx-2 mt-5 grid grid-cols-4 gap-x-1 gap-y-4 sm:grid-cols-5">
            {group.data.map((skill) => (
              <SkillIcon key={skill.title} {...skill} />
            ))}
          </ul>
        </Widget>
      ))}
    </div>
  </section>
);
