import { serif } from "@/app/fonts";
import { selected_works } from "@/constant";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./_components/ProjectCard";

export const WorkSection = () => (
  <section
    id="work"
    aria-labelledby="work-heading"
    className="relative z-10 flex w-full scroll-mt-7 flex-col justify-center px-4 py-16 sm:px-8 lg:min-h-screen lg:py-10"
  >
    <h2
      id="work-heading"
      className={cn(serif.className, "on-wallpaper text-center text-5xl leading-none tracking-tight sm:text-6xl")}
    >
      Things I built
    </h2>
    <div className="mx-auto mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:gap-4 lg:max-w-5xl lg:auto-rows-fr lg:grid-cols-2">
      {selected_works.map((project) => (
        <ProjectCard key={project.slug} {...project} />
      ))}
    </div>
  </section>
);
