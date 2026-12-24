import type { ReactNode } from "react";
import { NotesWindow } from "@/components/sections/notes";

export default function NotesLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative z-10 min-h-screen">
      <NotesWindow>{children}</NotesWindow>
    </main>
  );
}
