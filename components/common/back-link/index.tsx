import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** The way back, at the top of a page that sits on the open wallpaper. */
export const BackLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link
    href={href}
    className="on-wallpaper inline-flex min-h-11 items-center gap-2 self-start rounded-md text-[0.95rem] font-semibold underline-offset-4 outline-none [text-shadow:var(--wall-shadow-small)] hover:underline focus-visible:ring-2 focus-visible:ring-current"
  >
    <ArrowLeft className="size-4" aria-hidden />
    {children}
  </Link>
);
