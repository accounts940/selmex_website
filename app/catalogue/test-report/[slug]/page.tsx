/* eslint-disable @next/next/no-img-element -- plain <img> so every image is loaded for the PDF */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { company, productBySlug } from "@/lib/content";
import { REPORT_NOTE, SHEET_NOTE, allSingles, isSheet, otherReportName, reportsFor, testReportSlugs, type TestReport } from "@/lib/testReports";

/** a report page name: a product, or the file name of a single tape */
const find = (key: string) => {
  const one = allSingles.find((x) => x.report.file === key);
  const slug = one ? one.slug : key;
  const product = productBySlug(slug);
  return { slug, product, name: one?.report.name ?? product?.name ?? otherReportName(slug), photo: one?.report.product ?? (product ? slug : undefined), reports: one ? [one.report] : reportsFor(slug) };
};

/** A4 sheets for the test report PDFs (scripts/build-test-reports.ps1). Buyers use /products/…/test-report. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${find(slug).name ?? "Product"} ${isSheet(slug) ? "Technical Data Sheet" : "Test Report"}`, robots: { index: false, follow: false } };
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [...testReportSlugs, ...allSingles.map((x) => x.report.file)].map((slug) => ({ slug }));
}

const list = (items: string[], full: boolean) => (
  <ul className={full ? "mt-[1.2mm] space-y-[0.7mm]" : "mt-[2.4mm] space-y-[1.6mm]"}>
    {items.map((x) => (
      <li key={x} className={`flex gap-[2mm] ${full ? "text-[7.8pt] leading-[1.32]" : "text-[8.6pt] leading-[1.42]"} text-[#2b3150]`}>
        <span className="mt-[1.35mm] size-[1.3mm] shrink-0 rounded-full bg-red" />
        {x}
      </li>
    ))}
  </ul>
);

function Sheet({ r, product, photo, n, of }: { r: TestReport; product: string; photo?: string; n: number; of: number }) {
  const boxes = [{ title: "Why choose this product", items: r.why }, { title: "Where to use it", items: r.uses }, ...(r.more ?? [])];
  const rows = r.tables.reduce((a, t) => a + t.rows.length, 0);
  const full = !!r.more?.length || rows > 13;
  const pad = full ? (rows > 11 ? "py-[1.05mm]" : "py-[1.3mm]") : rows > 9 ? "py-[1.8mm]" : rows > 6 ? "py-[2.4mm]" : "py-[2.9mm]";
  const gap = full ? "mt-[3.4mm]" : "mt-[5mm]";
  return (
    <section className="report-sheet relative mx-auto flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-white shadow-[0_20px_60px_-30px_rgba(16,18,74,0.45)] print:shadow-none">
      <header className="flex items-center justify-between px-[13mm] pb-[5mm] pt-[8mm]">
        <div className="flex items-center gap-[4mm]">
          <img src="/images/og/logo-white.jpg" alt="Selmex" className="h-[12mm]" />
          <div className="border-l-[0.5mm] border-red pl-[4mm]">
            <div className="font-display text-[12.5pt] font-semibold leading-tight text-navy">Selmex Industries Pvt. Ltd.</div>
            <div className="mt-[0.8mm] text-[6.2pt] font-semibold uppercase tracking-[0.2em] text-red">{company.tagline}</div>
          </div>
        </div>
        <div className="text-right text-[7.4pt] leading-[1.6] text-muted">
          <div>{company.phone} · WhatsApp +91 88825 76457</div>
          <div>{company.email} · {company.website}</div>
        </div>
      </header>

      <div className={`relative mx-[13mm] flex ${full ? "h-[37mm]" : "h-[48mm]"} shrink-0 items-center overflow-hidden rounded-[5mm] bg-[linear-gradient(115deg,#10124a_0%,#191c68_45%,#2e3192_100%)] text-white`}>
        <div className="relative z-[1] w-[122mm] pl-[9mm]">
          <div className="flex items-center gap-[2.5mm] text-[7pt] font-semibold uppercase tracking-[0.2em] text-[#ff9a9e]">
            <span className="h-[0.5mm] w-[7mm] bg-red" /> {r.sheet ? "Technical data sheet" : "Product test report"}
          </div>
          <h1 className="mt-[2.5mm] font-display text-[19pt] font-semibold leading-[1.12] tracking-[-0.02em]">{r.name}</h1>
          <div className="mt-[2mm] text-[9pt] text-[#c9cbea]">{r.code}</div>
        </div>
        <div className="absolute inset-y-0 right-0 w-[52mm] bg-[#eceef3]">
          {photo ? (
            <img src={`/images/og/fade/${photo}.jpg`} alt={product} className="h-full w-full object-contain" />
          ) : (
            <span className="flex h-full w-full items-center justify-center bg-white">
              <img src="/images/og/logo-white.jpg" alt="Selmex" className="w-[36mm]" />
            </span>
          )}
          <span className="absolute inset-y-0 left-0 w-[1mm] bg-red" />
        </div>
      </div>

      {r.intro && <p className={`mx-[13mm] ${gap} text-[8.6pt] leading-[1.45] text-muted`}>{r.intro}</p>}
      {(r.conditions || r.date) && (
        <div className={`mx-[13mm] ${gap} flex flex-wrap gap-x-[8mm] gap-y-[1mm] text-[8.4pt] text-muted`}>
          {r.conditions && <span><b className="font-semibold text-ink">Test conditions:</b> {r.conditions}</span>}
          {r.date && <span><b className="font-semibold text-ink">Date:</b> {r.date}</span>}
        </div>
      )}

      <div className={`mx-[13mm] ${gap} grid grid-cols-4 gap-[3mm]`}>
        {r.keys.map(([label, value, unit]) => (
          <div key={label} className="overflow-hidden rounded-[3mm] bg-surface pb-[3mm] ring-1 ring-[#e3e6ee]">
            <div className="h-[0.9mm] bg-[linear-gradient(90deg,#e1232b,#2e3192)]" />
            <div className="px-[3.5mm] pt-[2.4mm]">
              <div className="text-[7.4pt] text-muted">{label}</div>
              <div className={`mt-[1mm] font-display font-semibold leading-none tracking-[-0.02em] text-navy ${value.length > 6 ? "text-[13.5pt]" : "text-[18pt]"}`}>{value}</div>
              <div className="mt-[1.4mm] text-[7.4pt] text-muted">{unit}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={`mx-[13mm] ${gap} space-y-[3mm]`}>
        {r.tables.map((t) => (
          <div key={t.title} className="overflow-hidden rounded-[3mm] ring-1 ring-[#dfe2ec]">
            <table className={`w-full text-left ${full ? "text-[8.1pt]" : "text-[8.8pt]"}`}>
              <thead>
                <tr className="bg-navy-deep text-white">
                  {t.head.map((h, i) => (
                    <th key={h} className={`px-[4mm] py-[2.2mm] font-semibold ${i === 0 ? (t.head.length === 4 ? "w-[27%]" : t.compare ? "w-[28%]" : "w-[40%]") : t.compare ? (t.head.length === 4 ? "w-[24.3%]" : "w-[36%]") : t.head.length === 4 && i < 3 ? "w-[21%]" : ""}`}>{i === 0 && r.tables.length > 1 ? `${t.title}: ${h.toLowerCase()}` : h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((row, k) => (
                  <tr key={row[0]} className={k % 2 ? "bg-surface" : "bg-white"}>
                    {row.map((v, i) => (
                      <td key={i} className={`px-[4mm] ${pad} align-top ${i === 0 ? "text-muted" : i === 1 || t.compare || t.head.length > 4 ? "font-semibold text-ink" : "text-[#3b4263]"}`}>
                        {/ (PASS|BEST)$/.test(v) ? (
                          <span className="font-semibold text-ink">{v.slice(0, -5)} <span className="ml-[1.5mm] text-[7.4pt] font-bold text-[#137a44]">{v.slice(-4)}</span></span>
                        ) : (
                          v || "–"
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <div className={`mx-[13mm] ${gap} grid grid-cols-2 ${full ? "gap-[2.6mm]" : "gap-[3.5mm]"}`}>
        {boxes.map((b) => (
          <div key={b.title} className={`rounded-[3mm] bg-white px-[4.5mm] ${full ? "py-[2.4mm]" : "py-[4mm]"} ring-1 ring-[#dfe2ec]`}>
            <div className="font-display text-[10pt] font-semibold text-navy">{b.title}</div>
            {list(b.items, full)}
          </div>
        ))}
      </div>

      <div className="mt-auto px-[13mm] pb-[3.5mm] pt-[3mm] text-[7.4pt] leading-[1.45] text-muted">{r.note ?? (r.sheet ? SHEET_NOTE : REPORT_NOTE)}</div>
      <footer className="border-t-[0.9mm] border-red bg-navy-deep px-[13mm] py-[3.6mm] text-[7.2pt] leading-[1.55] text-[#d5d7ef]">
        <div className="flex justify-between gap-[6mm]">
          <span>Office: {company.offices[0].address}</span>
          <span className="shrink-0">CIN {company.cin}</span>
        </div>
        <div className="flex justify-between gap-[6mm]">
          <span>Works: {company.offices[1].address}</span>
          <span className="shrink-0">{of > 1 ? `Page ${n} of ${of}` : company.website}</span>
        </div>
      </footer>
    </section>
  );
}

export default async function PrintReport({ params }: { params: Promise<{ slug: string }> }) {
  const { name, photo, reports } = find((await params).slug);
  if (!name || !reports) notFound();
  return (
    <div className="space-y-10 overflow-x-auto bg-surface pb-24 pt-32 print:space-y-0 print:overflow-visible print:bg-white print:p-0">
      <style>{`
        @page { size: A4; margin: 0; }
        @media print {
          body > :not(main) { display: none !important; }
          html, body { background: #fff !important; }
          .report-sheet { margin: 0 !important; }
          .report-sheet:not(:last-child) { break-after: page; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
      {reports.map((r, i) => (
        <Sheet key={r.id} r={r} product={name} photo={photo} n={i + 1} of={reports.length} />
      ))}
    </div>
  );
}
