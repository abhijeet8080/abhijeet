import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { BackLink } from "@/components/common/back-link";
import { GlassLink } from "@/components/common/glass-link";
import { wallHeading } from "@/components/common/wall-heading";
import { Widget } from "@/components/common/widget";
import { profile, socials } from "@/constant";
import { cn } from "@/lib/utils";
import page from "./page.png";

const PDF = "/resume.pdf";

const facts = [
  { label: "Based in", value: `${profile.curr_location.city}, ${profile.curr_location.state}` },
  { label: "Education", value: `${profile.education.degree} in ${profile.education.major}` },
];

const contacts = ["Email", "LinkedIn", "GitHub"].flatMap((name) => socials.find((social) => social.name === name) ?? []);

/** The resume as a sheet of paper on the wallpaper, tall enough to show the whole page at once. */
export const ResumePaper = () => (
  <div className="mx-auto grid w-full max-w-2xl gap-x-11 gap-y-6 px-4 pt-10 pb-28 tracking-normal [--wall-shadow-small:var(--wall-shadow-read)] sm:px-8 lg:min-h-screen lg:max-w-[72rem] lg:grid-cols-[auto_1fr] lg:content-center lg:pb-8">
    <header className="on-wallpaper flex flex-col lg:col-start-2 lg:self-end">
      <BackLink href="/">Back to desktop</BackLink>
      <h1 className={cn(wallHeading, "mt-2 text-6xl sm:text-7xl xl:text-8xl")}>Resume</h1>
      <p className="mt-3 text-lg leading-snug font-semibold text-pretty [text-shadow:var(--wall-shadow-small)] sm:text-xl">
        {profile.work.title} at {profile.work.company}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <GlassLink
          href={PDF}
          prefetch={false}
          download={`${profile.name.first}_${profile.name.last}_Resume.pdf`}
          className="sm:px-5"
        >
          <Download className="size-4 shrink-0" aria-hidden />
          Download PDF
        </GlassLink>
        <GlassLink href={PDF} prefetch={false} target="_blank" rel="noopener noreferrer" className="sm:px-5">
          Open full size
          <ArrowUpRight className="size-4 shrink-0" aria-hidden />
        </GlassLink>
      </div>
    </header>

    <a
      href={PDF}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden rounded shadow-[0_1px_3px_rgb(0_0_0/0.3),0_14px_40px_rgb(0_0_0/0.3)] outline-none focus-visible:ring-4 focus-visible:ring-[rgb(var(--wall-ink))] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-[clamp(30rem,calc((100vh-5rem)*0.7727),42rem)]"
    >
      <Image
        src={page}
        alt={`${profile.name.full}'s resume, one page with skills, experience, projects and education`}
        loading="eager"
        sizes="(min-width: 1024px) 42rem, 100vw"
        className="h-auto w-full"
      />
    </a>

    <Widget className="py-2 sm:py-2 lg:col-start-2 lg:self-start">
      <dl className="divide-y divide-[rgb(var(--wall-ink)/0.25)]">
        {facts.map(({ label, value }) => (
          <div key={label} className="py-4">
            <dt className="text-[0.95rem] font-bold">{label}</dt>
            <dd className="mt-0.5 text-[0.95rem] text-pretty">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-wrap gap-x-5 border-t border-[rgb(var(--wall-ink)/0.25)] py-1.5">
        {contacts.map(({ name, url }) => (
          <li key={name}>
            <a
              href={url}
              {...(url?.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex min-h-11 items-center gap-0.5 rounded-md text-[0.95rem] font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current"
            >
              {name}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </Widget>
  </div>
);
