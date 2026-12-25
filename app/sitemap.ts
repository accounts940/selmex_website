import type { MetadataRoute } from "next";
import { products, siteUrl } from "@/lib/content";
import { sectors } from "@/lib/sectors";
import { testReportSlugs } from "@/lib/testReports";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/products", 0.9, "weekly"),
    ...products.map((p) => page(`/products/${p.slug}`, 0.8)),
    ...testReportSlugs.map((slug) => page(`/products/${slug}/test-report`, 0.5)),
    page("/industries", 0.7),
    ...sectors.map((s) => page(`/industries/${s.slug}`, 0.6)),
    page("/about", 0.6),
    page("/contact", 0.7),
    page("/catalogue", 0.5),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
