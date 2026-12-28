import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import { printedPage } from "@/lib/guides";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: { absolute: `${printedPage.title} | Selmex` },
  description: printedPage.description,
  alternates: { canonical: "/custom-printed-tape" },
  openGraph: { title: printedPage.title, description: printedPage.description, url: "/custom-printed-tape", images: "/opengraph-image" },
};

export default function Page() {
  return <ArticlePage a={printedPage} path="/custom-printed-tape" image={img.printed} />;
}
