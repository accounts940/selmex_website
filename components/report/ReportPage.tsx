import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, ChevronRight, FileDown, FlaskConical, Info, MapPin, Thermometer } from "lucide-react";
import Reveal, { Eyebrow } from "@/components/Reveal";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import JsonLd from "@/components/JsonLd";
import { ResultsTable } from "@/components/report/ReportParts";
import { productBySlug, siteUrl, waHref } from "@/lib/content";
import { REPORT_NOTE, SHEET_NOTE, isSheet, otherReportName, reportsFor, singleReport, singleReports, testReportPdf } from "@/lib/testReports";
import { img } from "@/lib/images";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5 sm:p-7">
      <h3 className="font-display text-lg font-semibold text-navy-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((x) => (
          <li key={x} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink/85">
            <CheckCircle2 className="mt-0.5 size-[1.15rem] shrink-0 text-red" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** the test report page of a product. tape = id of one tape: shows that tape only */
export default function ReportPage({ slug, tape }: { slug: string; tape?: string }) {
  const product = productBySlug(slug);
  const name = product?.name ?? otherReportName(slug);
  const one = tape ? singleReport(slug, tape) : undefined;
  const reports = tape ? one && [one] : reportsFor(slug);
  if (!name || !reports) notFound();
  const p = { name };
  const singles = singleReports[slug];
  const sheet = isSheet(one ? one.file : slug);
  const word = sheet ? "data sheet" : "test report";
  const Word = sheet ? "Data sheet" : "Test report";
  const page = `/products/${slug}/test-report`;
  const url = `${siteUrl}/products/${slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
            ...(product ? [{ "@type": "ListItem", position: 3, name: p.name, item: url }] : []),
            { "@type": "ListItem", position: product ? 4 : 3, name: product ? Word : `${p.name} ${word}`, item: `${url}/test-report` },
            ...(one ? [{ "@type": "ListItem", position: 5, name: one.short, item: `${siteUrl}${page}/${one.id}` }] : []),
          ],
        }}
      />

      {/* ── top: product + download ── */}
      <section className="relative overflow-clip bg-surface pb-16 pt-36 sm:pt-44 lg:pb-20">
        <div className="pointer-events-none absolute -left-40 top-24 size-[480px] glow text-blue/10" />
        <div className="pointer-events-none absolute -right-40 bottom-0 size-[480px] glow text-red/10" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal now>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/products" className="hover:text-red">Products</Link>
              <ChevronRight className="size-3.5" />
              {product ? <Link href={`/products/${slug}`} className="hover:text-red">{p.name}</Link> : <span>{p.name}</span>}
              <ChevronRight className="size-3.5" />
              {one ? (
                <>
                  <Link href={page} className="hover:text-red">Test report</Link>
                  <ChevronRight className="size-3.5" />
                  <span className="font-medium text-navy">{one.short}</span>
                </>
              ) : (
                <span className="font-medium text-navy">{Word}</span>
              )}
            </nav>
          </Reveal>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <Reveal now>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-red ring-1 ring-black/5">
                <FlaskConical className="size-4" /> {sheet ? "Technical data sheet" : "Product test report"}
              </span>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-navy-ink text-balance sm:text-5xl">{one ? one.name : p.name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                {one
                  ? sheet
                    ? "Typical values for this tape, from the manufacturer's data sheet. View them here or download the PDF."
                    : "Tested values for this tape only. View them here or download the report as a PDF."
                  : singles
                    ? `${singles.length} similar tapes side by side, to help you compare. Need the report for one tape only? Choose it below.`
                    : sheet
                      ? `Typical values for this ${p.name}, from the manufacturer's data sheet. View them here or download the PDF.`
                      : `Tested values for our ${p.name}. View them here or download the report as a PDF.`}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={testReportPdf(one ? one.file : slug)}
                  download
                  className="btn-shine inline-flex items-center gap-2 rounded-md bg-red px-6 py-3.5 font-semibold text-white shadow-[0_8px_20px_-10px_rgba(225,35,43,0.8)] transition-colors hover:bg-red-deep"
                >
                  <FileDown className="size-4" /> Download {word} (PDF)
                </a>
                <Link
                  href={product ? `/products/${one?.product ?? slug}` : "/products"}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-6 py-3.5 font-semibold text-navy transition-colors hover:border-navy/30 hover:text-red"
                >
                  <ArrowLeft className="size-4" /> {product ? "Back to product" : "All products"}
                </Link>
              </div>
              {singles && (
                <nav aria-label="Choose a test report" className="mt-8 flex flex-wrap gap-2">
                  {[{ href: page, text: singles.length === 2 ? "Compare both" : `Compare all ${singles.length}`, on: !one }, ...singles.map((r) => ({ href: `${page}/${r.id}`, text: `${r.short} only`, on: r === one }))].map((x) => (
                    <Link
                      key={x.href}
                      href={x.href}
                      scroll={false}
                      aria-current={x.on ? "page" : undefined}
                      className={`rounded-full px-4 py-2.5 text-sm font-medium ring-1 transition-colors duration-300 ${x.on ? "bg-navy text-white ring-navy" : "bg-white text-ink ring-black/[0.07] hover:text-red hover:ring-red/30"}`}
                    >
                      {x.text}
                    </Link>
                  ))}
                </nav>
              )}
            </Reveal>

            <Reveal now delay={0.1}>
              <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-3xl bg-[radial-gradient(120%_90%_at_50%_30%,#f7f8fc_0%,#eef0f6_55%,#e3e7f1_100%)] shadow-[0_30px_70px_-40px_rgba(25,28,104,0.6)] ring-1 ring-black/5 lg:max-w-none">
                {(product && !one) || one?.product ? (
                  <div className="absolute inset-y-1 left-1/2 aspect-square -translate-x-1/2 [mask-image:radial-gradient(closest-side,#000_80%,transparent_100%)]">
                    <Image src={img.products[one?.product ?? slug]} alt={one ? one.name : p.name} fill priority sizes="(min-width:1024px) 38vw, 92vw" className="object-cover" />
                  </div>
                ) : (
                  // one tape without its own photo, or no product photo yet: the sheet of the report itself
                  <Image src={`/images/reports/${one ? one.file : slug}${sheet ? "-data-sheet" : ""}.webp`} alt={`${one ? one.name : p.name} ${word}, first page`} width={840} height={1188} priority sizes="(min-width:1024px) 26vw, 64vw" className="absolute left-1/2 top-[9%] w-[66%] -translate-x-1/2 rounded-md shadow-[0_24px_50px_-24px_rgba(16,18,74,0.55)] ring-1 ring-black/5" />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── one block per report ── */}
      {reports.map((r, i) => (
        <section key={r.id} id={r.id} className={`scroll-mt-20 py-16 lg:py-24 ${i % 2 ? "bg-surface" : "bg-white"}`}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                <div className="max-w-2xl">
                  <Eyebrow>{r.code}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-navy-ink sm:text-4xl">{r.name}</h2>
                  {r.intro && <p className="mt-4 leading-relaxed text-muted">{r.intro}</p>}
                </div>
                {(r.conditions || r.date) && (
                  <dl className="space-y-2 text-sm">
                    {r.conditions && (
                      <div className="flex items-start gap-2.5">
                        <Thermometer className="mt-0.5 size-4 shrink-0 text-red" />
                        <dt className="shrink-0 font-semibold text-ink">Test conditions</dt>
                        <dd className="text-muted">{r.conditions}</dd>
                      </div>
                    )}
                    {r.date && (
                      <div className="flex items-start gap-2.5">
                        <CalendarDays className="mt-0.5 size-4 shrink-0 text-red" />
                        <dt className="shrink-0 font-semibold text-ink">Date</dt>
                        <dd className="text-muted">{r.date}</dd>
                      </div>
                    )}
                  </dl>
                )}
              </div>
            </Reveal>

            {/* the figures buyers look for first */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {r.keys.map(([label, value, unit], k) => (
                <Reveal key={label} delay={k * 0.06} className="h-full">
                  <div className={`relative h-full overflow-hidden rounded-2xl px-4 py-6 ring-1 ring-black/5 sm:px-6 ${i % 2 ? "bg-white" : "bg-surface"}`}>
                    <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-red to-navy" />
                    <div className="text-[0.8rem] font-medium text-muted sm:text-sm">{label}</div>
                    <div className={`mt-2 font-display font-semibold leading-none tracking-[-0.03em] text-navy ${value.length > 6 ? "text-[1.65rem] sm:text-3xl" : "text-3xl sm:text-[2.6rem]"}`}>{value}</div>
                    <div className="mt-2 text-[0.8rem] text-muted sm:text-sm">{unit}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
              <div className="min-w-0 space-y-6">
                {r.tables.map((t) => (
                  <Reveal key={t.title}>
                    <ResultsTable t={t} caption={`${r.name} · ${r.code}`} />
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.1} className="space-y-5">
                <List title="Why choose this product" items={r.why} />
                <List title="Where to use it" items={r.uses} />
                {r.more?.map((m) => <List key={m.title} title={m.title} items={m.items} />)}
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {/* ── note + contact ── */}
      <section className="bg-white pb-20 pt-4 lg:pb-28">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          <p className="flex items-start gap-3 rounded-2xl bg-surface p-5 text-sm leading-relaxed text-muted ring-1 ring-black/5 sm:px-7">
            <Info className="mt-0.5 size-4 shrink-0 text-navy" />
            {reports[0].note ?? (sheet ? SHEET_NOTE : REPORT_NOTE)}
          </p>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-ink via-navy-deep to-navy px-6 py-10 text-white sm:px-12 sm:py-12">
              <div className="pointer-events-none absolute -right-20 -top-24 size-80 glow text-red/35" />
              <div className="relative flex flex-wrap items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">Questions about this {sheet ? "data sheet" : "report"}?</h2>
                  <p className="mt-3 leading-relaxed text-white/75">Tell us your application and size. Our sales team will help you choose the right product.</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-white/60">
                    <MapPin className="size-4" /> Bahadurgarh, Haryana, India
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href={product ? `/products/${slug}#quote` : "/contact"} className="btn-shine group inline-flex items-center gap-2 rounded-md bg-red px-6 py-3.5 font-semibold text-white transition-colors hover:bg-red-deep">
                    Request bulk quote <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={waHref(`Hello Selmex, I have a question about the ${word} for ${one ? one.name : p.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <WhatsAppIcon /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
