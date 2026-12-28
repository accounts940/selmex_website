import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import PageHero from "@/components/PageHero";
import Quote from "@/components/home/Quote";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import Faqs from "@/components/Faqs";
import JsonLd from "@/components/JsonLd";
import { company, productBySlug, siteUrl } from "@/lib/content";
import type { Article } from "@/lib/guides";
import { img } from "@/lib/images";

/** Page layout for the buying guides and buyer pages (text: lib/guides.ts). */
export default function ArticlePage({ a, path, image, parent, guide = false, children }: { a: Article; path: string; image: string; parent?: { name: string; href: string }; guide?: boolean; children?: ReactNode }) {
  const url = siteUrl + path;
  const trail = [{ name: "Home", href: "" }, ...(parent ? [parent] : []), { name: a.h1.replace(/[.?]$/, ""), href: path }];
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: siteUrl + t.href })),
          },
          ...(guide
            ? [{
                "@context": "https://schema.org",
                "@type": "Article",
                headline: a.title,
                description: a.description,
                dateModified: a.updated,
                mainEntityOfPage: url,
                author: { "@type": "Organization", name: company.name, url: siteUrl },
                publisher: { "@id": `${siteUrl}/#organization` },
              }]
            : []),
        ]}
      />
      <PageHero eyebrow={a.eyebrow} title={a.h1} text={a.description} image={image} soft={image === img.collage} />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-20">
          {/* contents */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="On this page">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">On this page</div>
              <ul className="mt-4 space-y-3 border-l-2 border-line pl-4 text-sm font-medium">
                {a.sections.map((s) => (
                  <li key={s.h}>
                    <a href={`#${anchor(s.h)}`} className="text-navy transition-colors hover:text-red">{s.h}</a>
                  </li>
                ))}
                <li><a href="#questions" className="text-navy transition-colors hover:text-red">Common questions</a></li>
              </ul>
            </nav>
          </Reveal>

          <div className="min-w-0 max-w-3xl space-y-14">
            {a.sections.map((s) => (
              /* the id sits outside the fade-in, so "On this page" links stop at the right place */
              <div key={s.h} id={anchor(s.h)} className="scroll-mt-28">
              <Reveal>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-navy-ink sm:text-3xl">{s.h}</h2>
                {s.table && <Table {...s.table} />}
                {s.p?.map((t) => (
                  <p key={t} className="mt-5 text-lg leading-relaxed text-muted">{t}</p>
                ))}
                {s.list && (
                  <ul className="mt-6 space-y-3.5">
                    {s.list.map((t) => (
                      <li key={t} className="flex items-start gap-3 leading-relaxed text-ink">
                        <Check className="mt-0.5 size-5 shrink-0 text-red" strokeWidth={2.2} />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {children}

      <section id="questions" className="bg-surface py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Common questions</Eyebrow>
            <H2>Quick answers for buyers.</H2>
          </div>
          <Reveal><Faqs items={a.faqs} /></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 lg:pt-24">
        <Eyebrow>Products in this {guide ? "guide" : "range"}</Eyebrow>
        <H2>See sizes, grades and details.</H2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {a.products.map((slug, i) => {
            const p = productBySlug(slug);
            if (!p) return null;
            return (
              <li key={slug}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <Link
                    href={`/products/${slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-500 hover:-translate-y-1 hover:border-blue/30 sm:flex-row sm:items-center"
                  >
                    <span className="relative block aspect-square w-full shrink-0 bg-[#eef0f6] sm:w-32">
                      <Image src={img.products[slug]} alt={p.name} fill sizes="(min-width:640px) 128px, 45vw" className="object-cover" />
                    </span>
                    <span className="min-w-0 p-4 sm:p-5">
                      <span className="block font-display font-semibold leading-snug text-navy-ink">{p.name}</span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-red">
                        View details <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <Quote />
    </>
  );
}

const anchor = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  const cols = head.length;
  return (
    <>
      {/* computers and tablets */}
      <div className="mt-7 hidden overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5 sm:block">
        <table className="w-full table-fixed text-left text-[0.95rem]">
          {cols === 2 && <colgroup><col className="w-1/3" /><col /></colgroup>}
          <thead className="bg-gradient-to-r from-navy-deep to-navy text-white">
            <tr>{head.map((h) => <th key={h} scope="col" className={`py-4 font-display font-semibold ${cols > 3 ? "px-4" : "px-6"}`}>{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row" className={`py-4 align-top font-semibold text-navy ${cols > 3 ? "px-4" : "px-6"}`}>{r[0]}</th>
                {r.slice(1).map((c, i) => <td key={i} className={`py-4 align-top text-muted ${cols > 3 ? "px-4" : "px-6"}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* phones: one card per row, so nothing has to be scrolled sideways */}
      <dl className="mt-6 space-y-3 sm:hidden">
        {rows.map((r) => (
          <div key={r[0]} className="rounded-xl bg-white p-5 ring-1 ring-line">
            <dt className="font-display font-semibold text-navy">{r[0]}</dt>
            {r.slice(1).map((c, i) => (
              <dd key={i} className="mt-2 text-[0.95rem] leading-relaxed text-ink">
                <span className="text-muted">{head[i + 1]}: </span>
                {c}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </>
  );
}
