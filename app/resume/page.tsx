import type { Metadata } from "next";
import { ResumePaper } from "@/components/sections/resume";
import { constructMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/constant/seo";

export const metadata: Metadata = constructMetadata(PAGE_SEO.resume);

export default function ResumePage() {
  return (
    <main className="relative z-10 min-h-screen">
      <ResumePaper />
    </main>
  );
}
