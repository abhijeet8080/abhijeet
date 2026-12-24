import type { Metadata } from "next";
import { ProjectGallery } from "@/components/sections/projects";
import { constructMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/constant/seo";

export const metadata: Metadata = constructMetadata(PAGE_SEO.projects);

export default function ProjectsPage() {
  return (
    <main className="relative z-10 min-h-screen">
      <ProjectGallery />
    </main>
  );
}
