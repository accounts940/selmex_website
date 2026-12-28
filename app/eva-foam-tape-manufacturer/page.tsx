import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import { foamPage } from "@/lib/guides";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: { absolute: `${foamPage.title} | Selmex` },
  description: foamPage.description,
  alternates: { canonical: "/eva-foam-tape-manufacturer" },
  openGraph: { title: foamPage.title, description: foamPage.description, url: "/eva-foam-tape-manufacturer", images: "/opengraph-image" },
};

export default function Page() {
  return <ArticlePage a={foamPage} path="/eva-foam-tape-manufacturer" image={img.collage} />;
}
