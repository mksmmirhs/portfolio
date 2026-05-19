import type { Metadata } from "next";
import Skills from "@/components/sections/Skills";
import { pageMetadata, siteUrl } from "@/lib/data/seo";

export const metadata: Metadata = {
  title: pageMetadata.skills.title,
  description: pageMetadata.skills.description,
  alternates: { canonical: `${siteUrl}/skills` },
  openGraph: {
    title: pageMetadata.skills.title,
    description: pageMetadata.skills.description,
    url: `${siteUrl}/skills`,
  },
};

export default function SkillsPage() {
  return (
    <div style={{ paddingTop: "5rem" }}>
      <Skills />
    </div>
  );
}
