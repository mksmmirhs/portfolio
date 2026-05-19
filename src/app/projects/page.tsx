import type { Metadata } from "next";
import Projects from "@/components/sections/Projects";
import { pageMetadata, siteUrl } from "@/lib/data/seo";

export const metadata: Metadata = {
  title: pageMetadata.projects.title,
  description: pageMetadata.projects.description,
  alternates: { canonical: `${siteUrl}/projects` },
  openGraph: {
    title: pageMetadata.projects.title,
    description: pageMetadata.projects.description,
    url: `${siteUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div style={{ paddingTop: "5rem" }}>
      <Projects />
    </div>
  );
}
