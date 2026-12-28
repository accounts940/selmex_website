import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import ContactMaps from "@/components/ContactMaps";
import { delhiPage } from "@/lib/guides";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: { absolute: `${delhiPage.title} | Selmex` },
  description: delhiPage.description,
  alternates: { canonical: "/tape-manufacturer-delhi-ncr" },
  openGraph: { title: delhiPage.title, description: delhiPage.description, url: "/tape-manufacturer-delhi-ncr", images: "/opengraph-image" },
};

export default function Page() {
  return (
    <ArticlePage a={delhiPage} path="/tape-manufacturer-delhi-ncr" image={img.collage}>
      <div className="pb-24">
        <ContactMaps />
      </div>
    </ArticlePage>
  );
}
