import type { MetadataRoute } from "next";
import { products, siteUrl } from "@/lib/content";
import { sectors } from "@/lib/sectors";
import { testReportSlugs } from "@/lib/testReports";
import { delhiPage, foamPage, guides, printedPage } from "@/lib/guides";

/** last real change of the page texts: update it when you edit them, so search engines trust the date */
const UPDATED = "2026-12-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", lastModified = UPDATED) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/products", 0.9, "weekly"),
    ...products.map((p) => page(`/products/${p.slug}`, 0.8)),
    ...testReportSlugs.map((slug) => page(`/products/${slug}/test-report`, 0.5)),
    page(`/${delhiPage.slug}`, 0.8, "monthly", delhiPage.updated),
    page(`/${foamPage.slug}`, 0.8, "monthly", foamPage.updated),
    page(`/${printedPage.slug}`, 0.8, "monthly", printedPage.updated),
    page("/guides", 0.6),
    ...guides.map((g) => page(`/guides/${g.slug}`, 0.6, "monthly", g.updated)),
    page("/industries", 0.7),
    ...sectors.map((s) => page(`/industries/${s.slug}`, 0.6)),
    page("/about", 0.6),
    page("/contact", 0.7),
    page("/catalogue", 0.5),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
