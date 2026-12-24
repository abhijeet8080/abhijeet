"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Hand, Mail, UserRound } from "lucide-react";
import { AppTile } from "@/components/common/app-tile";
import { BackLink } from "@/components/common/back-link";
import { Widget } from "@/components/common/widget";

// Add Blog here once it has a first post.
const notes = [
  { href: "/about", label: "About", mark: UserRound, tile: "#C77700" },
  { href: "/contact", label: "Contact", mark: Mail, tile: "#1E88E5" },
  { href: "/privacy", label: "Privacy", mark: Hand, tile: "#2F7D6B" },
];

/** The site's text pages in one window, as in the Notes app: the list on the left, the open page on the right. */
export const NotesWindow = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pt-12 pb-28 tracking-normal [--wall-shadow-small:var(--wall-shadow-read)] sm:px-8 lg:max-w-[69rem] lg:justify-center lg:py-12">
      <Widget className="p-0 sm:p-0 lg:h-[min(calc(100vh-6rem),52rem)] lg:flex-row">
        <div className="flex shrink-0 flex-col border-b border-[rgb(var(--wall-ink)/0.25)] p-3 lg:w-62 lg:border-r lg:border-b-0">
          <div className="px-3">
            <BackLink href="/">Back to desktop</BackLink>
          </div>
          <nav aria-label="Pages" className="mt-1 grid grid-cols-3 gap-1 lg:mt-3 lg:grid-cols-1">
            {notes.map(({ href, label, mark, tile }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 text-[0.95rem] font-semibold outline-none hover:bg-[rgb(var(--wall-ink)/0.08)] focus-visible:ring-2 focus-visible:ring-current aria-[current=page]:bg-[rgb(var(--wall-ink)/0.16)] aria-[current=page]:inset-ring aria-[current=page]:inset-ring-[rgb(var(--wall-ink)/0.25)] lg:justify-start lg:gap-3 lg:px-3"
              >
                <AppTile mark={mark} tile={tile} className="size-7" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
        {children}
      </Widget>
    </div>
  );
};
