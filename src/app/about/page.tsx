import type { Metadata } from "next";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import { pageMetadata, siteUrl } from "@/lib/data/seo";

export const metadata: Metadata = {
  title: pageMetadata.about.title,
  description: pageMetadata.about.description,
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: pageMetadata.about.title,
    description: pageMetadata.about.description,
    url: `${siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <div style={{ paddingTop: "5rem" }}>
      <About />
      <Experience />
    </div>
  );
}
