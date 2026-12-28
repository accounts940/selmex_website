import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { guideBySlug, guides } from "@/lib/guides";
import { img } from "@/lib/images";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  const url = `/guides/${g.slug}`;
  return { title: { absolute: `${g.title} | Selmex` }, description: g.description, alternates: { canonical: url }, openGraph: { type: "article", title: g.title, description: g.description, url, images: "/opengraph-image" } };
}

export default async function GuidePage({ params }: Params) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  return <ArticlePage a={g} path={`/guides/${g.slug}`} image={img.collage} parent={{ name: "Buying guides", href: "/guides" }} guide />;
}
