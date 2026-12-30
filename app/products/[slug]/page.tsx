import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight, Factory, Ruler, ShieldCheck, Truck } from "lucide-react";
import Quote from "@/components/home/Quote";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Reveal, { Eyebrow } from "@/components/Reveal";
import Icon from "@/components/Icon";
import ProductActions from "@/components/product/ProductActions";
import JsonLd from "@/components/JsonLd";
import Faqs from "@/components/Faqs";
import { buyerInfo } from "@/lib/buyerInfo";
import { foamPage, guidesForProduct } from "@/lib/guides";
import { company, productBySlug, products, siteUrl, type Product } from "@/lib/content";
import { productDetails } from "@/lib/productDetails";
import { isSheet, productReport, productReportPage, productReportPdf } from "@/lib/testReports";
import { sectorsForProduct } from "@/lib/sectors";
import { img } from "@/lib/images";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  const role = imported(p) || p.slug === "tape-dispenser" ? "Supplier" : "Manufacturer & supplier";
  const description = `${p.blurb} ${role} in Delhi NCR, India.`;
  return {
    title: { absolute: `${searchNames[p.slug] ?? p.name} ${imported(p) || p.slug === "tape-dispenser" ? "Supplier" : "Manufacturer & Supplier"} in India | Selmex` },
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      title: `${p.name} | Selmex Industries`,
      description,
      url: `/products/${p.slug}`,
    },
  };
}

/** names buyers search for, used in the Google title */
const searchNames: Record<string, string> = { "gasket-eva-tape": "EVA Foam & Gasket Tape", "spacer-tape": "EVA Foam Spacer Tape" };

/** sealants and adhesives, and tapes marked "supplied", are supplied by Selmex, not made in the tape plant */
const imported = (p: Product) => p.category === "Sealants & Adhesives" || !!p.supplied;

const promises = [
  { icon: Factory, title: "Factory direct", text: "Manufactured and supplied from our Bahadurgarh plant." },
  { icon: Ruler, title: "Custom specification", text: "Width, length, thickness, colour and print to order." },
  { icon: ShieldCheck, title: "Batch-tested quality", text: "Adhesion, thickness and length checked every batch." },
  { icon: Truck, title: "Pan-India & export", text: "Dispatch to distributors, industries and overseas buyers." },
];

const brands: Record<string, string> = { "silicone-sealant-789": "Glass Seal", "nail-free-glue": "Superr Bond", "pu-foam": "Hacker" };

const supplyPromises = [
  { icon: Factory, title: "Direct supply", text: "Supplied by Selmex from our Bahadurgarh works." },
  { icon: Ruler, title: "Help with selection", text: "Tell us the surface and the joint, and we will guide you." },
  { icon: ShieldCheck, title: "One supplier", text: "Order sealants and adhesives together with your tapes." },
  { icon: Truck, title: "Pan-India & export", text: "Dispatch to distributors, industries and overseas buyers." },
];

const tapeSupplyPromises = supplyPromises.map((x) =>
  x.title === "One supplier" ? { ...x, text: "Order it together with all your other tapes." } : x.title === "Help with selection" ? { ...x, text: "Tell us the job and the size, and we will guide you." } : x,
);

export default async function ProductPage({ params }: Params) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const d = productDetails[p.slug];
  const sectors = sectorsForProduct(p.slug);
  const alsoSee = p.category === "Double-Sided Tapes" ? ["acrylic-foam-tape", "gasket-eva-tape"] : [];
  const related = products.filter((x) => (x.category === p.category || alsoSee.includes(x.slug)) && x.slug !== p.slug).sort((a, b) => alsoSee.indexOf(a.slug) - alsoSee.indexOf(b.slug));
  const url = `${siteUrl}/products/${p.slug}`;
  const info = buyerInfo[p.slug];
  const guides = [
    ...(foamPage.products.includes(p.slug) ? [{ href: `/${foamPage.slug}`, title: "Our full EVA and foam tape range" }] : []),
    ...guidesForProduct(p.slug).map((g) => ({ href: `/guides/${g.slug}`, title: g.title })),
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.blurb,
            image: `${siteUrl}${img.products[p.slug]}`,
            category: p.category,
            url,
            brand: { "@type": "Brand", name: brands[p.slug] ?? "Selmex" },
            ...(imported(p) ? {} : { manufacturer: { "@type": "Organization", name: company.name, url: siteUrl } }),
            additionalProperty: d?.options.map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
              { "@type": "ListItem", position: 3, name: p.name, item: url },
            ],
          },
        ]}
      />

      {/* ── hero: product visual + key info ── */}
      <section className="relative overflow-clip bg-surface pb-20 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute -left-40 top-24 size-[480px] glow text-blue/10" />
        <div className="pointer-events-none absolute -right-40 bottom-0 size-[480px] glow text-red/10" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal now>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-red">Home</Link>
              <ChevronRight className="size-3.5" />
              <Link href="/products" className="hover:text-red">Products</Link>
              <ChevronRight className="size-3.5" />
              <span className="font-medium text-navy">{p.name}</span>
            </nav>
          </Reveal>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <Reveal now>
              <div className="tilt-card group relative aspect-square overflow-hidden rounded-3xl bg-[#eef0f6] shadow-[0_30px_70px_-40px_rgba(25,28,104,0.6)] ring-1 ring-black/5">
                <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_30%,#f7f8fc_0%,#eef0f6_55%,#e3e7f1_100%)]" />
                <div className="absolute -bottom-20 -left-12 size-72 glow text-blue/20 transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-8" />
                <div className="absolute -bottom-24 -right-16 size-64 glow text-red/15 transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-8" />
                <div className="absolute inset-4 transition-transform duration-[1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04] [mask-image:radial-gradient(closest-side,#000_80%,transparent_100%)]">
                  <Image src={img.products[p.slug]} alt={p.name} fill priority sizes="(min-width:1024px) 45vw, 92vw" className="object-cover" />
                </div>
                <span className="glass-cream absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-navy">
                  {p.category}
                </span>
                {p.badge && (
                  <span className="absolute right-5 top-5 rounded-full bg-red px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg">
                    {p.badge}
                  </span>
                )}
              </div>
            </Reveal>

            <Reveal now delay={0.1}>
              <Eyebrow>{p.category}</Eyebrow>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-navy-ink sm:text-5xl text-balance">
                {p.name}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{p.blurb}</p>

              <div className="mt-7 flex flex-wrap gap-2">
                {p.specs.map((s) => (
                  <span key={s} className="rounded-md border border-navy/15 bg-white px-3 py-1.5 text-sm font-medium text-navy">
                    {s}
                  </span>
                ))}
              </div>

              {d?.variants && (
                <div className="mt-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Available in</div>
                  <div className="mt-2 text-sm font-medium text-ink">{d.variants.join(" · ")}</div>
                </div>
              )}

              <ProductActions name={p.name} slug={p.slug} report={productReport(p.slug) && { page: productReportPage(p.slug), pdf: productReportPdf(p.slug) }} sheet={isSheet(p.slug)} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── applications + specifications ── */}
      {d && (
        <section className="later [--hd:593px] [--hm:1199px] mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Applications</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-navy-ink sm:text-4xl">Where it&apos;s used</h2>
            <ul className="mt-8 space-y-4">
              {d.uses.map((u) => (
                <li key={u} className="flex items-start gap-3 text-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-red" />
                  {u}
                </li>
              ))}
            </ul>

            {sectors.length > 0 && (
              <div className="mt-10">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Industries</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sectors.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/industries/${s.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:border-blue/30 hover:text-red"
                    >
                      <Icon name={s.icon} className="size-4" strokeWidth={1.8} />
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5">
              <div className="bg-gradient-to-r from-navy-deep to-navy px-7 py-5 text-white">
                <div className="font-display text-lg font-semibold">Specifications</div>
                <div className="text-sm text-white/65">Standard range — custom specifications on request</div>
              </div>
              <dl className="divide-y divide-line">
                {d.options.map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-7 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                    <dt className="text-sm font-semibold text-muted">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </section>
      )}

      {/* ── how to choose + buyer questions ── */}
      {info && (
        <section className="later [--hd:695px] [--hm:1300px] mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-navy-ink sm:text-4xl">How to choose {p.name}</h2>
            {info.about.map((t) => (
              <p key={t} className="mt-5 leading-relaxed text-muted">{t}</p>
            ))}
            {guides.length > 0 && (
              <ul className="mt-8 space-y-3">
                {guides.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="group inline-flex items-start gap-2 font-semibold text-navy hover:text-red">
                      <ArrowRight className="mt-1 size-4 shrink-0 text-red transition-transform group-hover:translate-x-1" />
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="sr-only">Common questions about {p.name}</h2>
            <Faqs items={info.faqs} />
          </Reveal>
        </section>
      )}

      {/* ── why buy from Selmex ── */}
      <section className="later [--hd:310px] [--hm:926px] bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {(p.supplied ? tapeSupplyPromises : imported(p) ? supplyPromises : promises).map(({ icon: I, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-black/5">
                <span className="grid size-11 place-items-center rounded-xl bg-navy/[0.07] text-navy">
                  <I className="size-5" />
                </span>
                <div className="mt-4 font-display font-semibold text-navy-ink">{title}</div>
                <div className="mt-1 text-sm leading-relaxed text-muted">{text}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <FeaturedProducts items={related} later eyebrow="Related products" title={`More ${p.category.replace(/[A-Z][a-z]+/g, (w) => w.toLowerCase())}`} />
      )}

      <Quote product={p.name} />
    </>
  );
}
