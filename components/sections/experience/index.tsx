import { serif } from "@/app/fonts";
import { experience } from "@/constant";
import { cn } from "@/lib/utils";
import { ExperienceWindow } from "./_components/ExperienceWindow";

const [latest] = experience;

export const ExperienceSection = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="relative z-10 flex w-full scroll-mt-7 flex-col justify-center px-4 py-16 sm:px-8 lg:min-h-screen lg:py-20"
  >
    <h2
      id="experience-heading"
      className={cn(serif.className, "on-wallpaper text-center text-5xl leading-none tracking-tight text-balance sm:text-6xl")}
    >
      {latest.current ? "Now at" : "Last at"} {latest.company}
    </h2>
    <ExperienceWindow />
  </section>
);
