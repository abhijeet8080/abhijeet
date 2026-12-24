import { serif } from "@/app/fonts";
import { cn } from "@/lib/utils";
import { MailWindow } from "./_components/MailWindow";
import { SocialApps } from "./_components/SocialApps";

export const ContactSection = () => (
  <section
    id="contact"
    aria-labelledby="contact-heading"
    className="relative z-10 flex w-full scroll-mt-7 flex-col justify-center px-4 py-16 sm:px-8 lg:min-h-screen lg:py-12"
  >
    <h2
      id="contact-heading"
      className={cn(serif.className, "on-wallpaper text-center text-5xl leading-none tracking-tight sm:text-6xl")}
    >
      Let’s talk
    </h2>
    <MailWindow />
    <SocialApps />
  </section>
);
