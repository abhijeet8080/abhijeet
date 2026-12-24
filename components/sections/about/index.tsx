import { EducationWidget } from "./_components/EducationWidget";
import { GithubWidget } from "./_components/GithubWidget";
import { PhotoWidget } from "./_components/PhotoWidget";
import { QuoteWidget } from "./_components/QuoteWidget";
import { StoryWidget } from "./_components/StoryWidget";
import { TimeWidget } from "./_components/TimeWidget";

/** Widgets laid out on the open wallpaper, as they are on a Mac's desktop. */
export const AboutSection = () => (
  <section
    id="about"
    aria-labelledby="about-heading"
    className="relative z-10 flex w-full scroll-mt-7 items-center px-4 py-16 sm:px-8 lg:min-h-screen lg:py-20"
  >
    <div className="mx-auto grid w-full max-w-2xl grid-flow-row-dense auto-rows-[minmax(11rem,auto)] grid-cols-2 gap-3 sm:gap-4 lg:max-w-5xl lg:auto-rows-[minmax(12rem,auto)] lg:grid-cols-4">
      <PhotoWidget className="row-span-2" />
      <StoryWidget className="col-span-2 lg:row-span-2" />
      <TimeWidget />
      <GithubWidget />
      <QuoteWidget className="col-span-2" />
      <EducationWidget className="col-span-2" />
    </div>
  </section>
);
