import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/case-study";
import { constructMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { CASE_STUDIES, getCaseStudy } from "@/constant/caseStudies";
import { SITE_SEO } from "@/constant/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () =>
  CASE_STUDIES.map((study) => ({ slug: study.slug }));

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return constructMetadata({ title: "Project not found", noIndex: true });
  }
  return constructMetadata({
    title: `${study.name} — Case Study`,
    description: study.tagline,
    path: `/projects/${study.slug}`,
    keywords: [
      study.name,
      "Abhijeet Kadam",
      "case study",
      ...study.stack.slice(0, 6),
    ],
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: study.name,
      description: study.tagline,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      author: { "@type": "Person", name: SITE_SEO.author.name },
      url: `${SITE_SEO.siteUrl}/projects/${study.slug}`,
    },
    generateBreadcrumbJsonLd([
      { name: "Projects", url: "/projects" },
      { name: study.name, url: `/projects/${study.slug}` },
    ]),
  ];

  return (
    <main className="relative z-10 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudy {...study} />
    </main>
  );
}
