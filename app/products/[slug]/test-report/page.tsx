import type { Metadata } from "next";
import ReportPage from "@/components/report/ReportPage";
import { productBySlug } from "@/lib/content";
import { isSheet, otherReportName, testReportSlugs } from "@/lib/testReports";

type Params = { params: Promise<{ slug: string }> };

// only products that have a report get this page
export const dynamicParams = false;
export function generateStaticParams() {
  return testReportSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  const p = product ?? { slug, name: otherReportName(slug) };
  if (!p.name) return {};
  const sheet = isSheet(slug);
  const title = `${p.name} ${sheet ? "Technical Data Sheet" : "Test Report"}`;
  const description = sheet
    ? `Technical data sheet for ${p.name}: typical thickness, adhesion, strength and other values. View online or download the PDF.`
    : `Test report for Selmex ${p.name}: thickness, adhesion, strength and other tested values. View online or download the PDF.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${p.slug}/test-report` },
    openGraph: { title: `${title} | Selmex Industries`, description, url: `/products/${p.slug}/test-report`, images: product ? `/products/${p.slug}/opengraph-image` : "/opengraph-image" },
  };
}

export default async function TestReportPage({ params }: Params) {
  return <ReportPage slug={(await params).slug} />;
}
