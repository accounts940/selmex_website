import { ogCard, ogSize } from "@/lib/og";
import { productBySlug, products } from "@/lib/content";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Selmex product";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug) ?? products[0];
  return ogCard({
    kicker: p.category,
    title: p.name,
    sub: p.specs.join(" · "),
    image: p.slug,
  });
}
