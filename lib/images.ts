/**
 * Product photos come from the Selmex brochure (public/images/products).
 * hero / facility / factory / printed / port are still TEMPORARY stock photos
 * (Unsplash, free licence) — replace with local files in /public/images when available.
 */
import { products } from "@/lib/content";

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const plantCredit = {
  text: "Photo: Acheolg / Wikimedia Commons, CC BY-SA 4.0 (cropped)",
  href: "https://commons.wikimedia.org/wiki/File:Dual_Shaft_Slitting_machine.jpg",
};

export const productImage = (slug: string) => `/images/products/${slug}.webp`;

export const img = {
  hero: u("1553413077-190dd305871c"), // warehouse aisle
  facility: u("1769355104335-acef3aa4c9b6"), // packaging supplies
  factory: u("1717386255773-1e3037c81788"), // production line
  // automatic slitter-rewinder slitting kraft tape jumbo rolls (cropped).
  // Photo: Acheolg, CC BY-SA 4.0, via Wikimedia Commons — credit is shown on the image (see plantCredit)
  plant: "/images/plant-slitter.webp",
  printed: u("1617909517054-64d4958be1c9"), // printed tape on carton
  port: u("1578575437130-527eed3abbec"), // container port
  range: "/images/products/selmex-range.webp", // real Selmex product range (brochure)
  collage: "/images/products-collage.webp", // collage built from the studio product photos
  products: Object.fromEntries(products.map((p) => [p.slug, productImage(p.slug)])) as Record<string, string>,
};
