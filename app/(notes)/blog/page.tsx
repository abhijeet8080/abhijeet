import type { Metadata } from "next";
import { Note } from "@/components/sections/notes";
import { constructMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/constant/seo";

export const metadata: Metadata = constructMetadata({
  ...PAGE_SEO.blog,
  // Empty placeholder page — indexing it now would put a near-content
  // page under the domain and dilute topical authority. Drop this once
  // real posts exist, and list the page in NotesWindow.
  noIndex: true,
});

export default function BlogPage() {
  return (
    <Note title="Nothing here yet.">
      <p>
        I&apos;m writing about building production AI systems — voice agents,
        cited RAG pipelines, agent SDKs, and the reliability work in between.
        Check back soon.
      </p>
    </Note>
  );
}
