import type { ComponentProps } from "react";
import Link from "next/link";

/** A link inside a note's text. */
export const NoteLink = (props: ComponentProps<typeof Link>) => (
  <Link
    className="rounded-sm font-semibold underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-2 focus-visible:ring-current"
    {...props}
  />
);
