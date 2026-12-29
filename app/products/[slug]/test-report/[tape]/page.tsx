import type { Metadata } from "next";
import ReportPage from "@/components/report/ReportPage";
import { allSingles, singleReport } from "@/lib/testReports";

type Params = { params: Promise<{ slug: string; tape: string }> };

/** test report of one tape only, for products with a side by side report */
export const dynamicParams = false;
export function generateStaticParams() {
  return allSingles.map(({ slug, report }) => ({ slug, tape: report.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, tape } = await params;
  const r = singleReport(slug, tape);
  if (!r) return {};
  const title = `${r.name} ${r.sheet ? "Technical Data Sheet" : "Test Report"}`;
  const description = r.sheet
    ? `Technical data sheet for ${r.name}: typical values for this tape. View online or download the PDF.`
    : `Test report for Selmex ${r.name}: tested values for this tape only. View online or download the PDF.`;
  return {
    title,
    description,
    // Google shows the side by side page, so the two do not compete
    alternates: { canonical: `/products/${slug}/test-report` },
    openGraph: { title: `${title} | Selmex Industries`, description, url: `/products/${slug}/test-report/${tape}`, images: `/products/${slug}/opengraph-image` },
  };
}

export default async function SingleReportPage({ params }: Params) {
  const { slug, tape } = await params;
  return <ReportPage slug={slug} tape={tape} />;
}
