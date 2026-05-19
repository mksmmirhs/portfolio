import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import { pageMetadata, siteUrl } from "@/lib/data/seo";

export const metadata: Metadata = {
  title: pageMetadata.contact.title,
  description: pageMetadata.contact.description,
  alternates: { canonical: `${siteUrl}/contact` },
  openGraph: {
    title: pageMetadata.contact.title,
    description: pageMetadata.contact.description,
    url: `${siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div style={{ paddingTop: "5rem" }}>
      <Contact />
    </div>
  );
}
