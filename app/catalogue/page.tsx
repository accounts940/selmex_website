/* eslint-disable @next/next/no-img-element -- plain <img> so every image is loaded for print/PDF */
import type { Metadata } from "next";
import { Award, Building2, Factory, FileDown, FlaskConical, Layers, Mail, MapPin, Phone, Ruler, ShieldCheck } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { catalogueUrl, company, productCategories, products, type Product } from "@/lib/content";
import { productDetails } from "@/lib/productDetails";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description: "Selmex Industries product catalogue — packaging, construction and HVAC tapes, double-sided and electrical tapes, sealants, films and foams.",
  alternates: { canonical: "/catalogue" },
};

// compact 560px JPGs keep the PDF small (made from public/images/products)
const pic = (slug: string) => `/images/og/${slug}.jpg`;
// same photos with the soft edge baked in (CSS masks do not render in some PDF viewers, e.g. WhatsApp)
const faded = (slug: string) => `/images/og/fade/${slug}.jpg`;
const PER_PAGE = 4;

const quality = [
  { icon: Layers, title: "Graded raw materials", text: "Films, papers, foams and adhesives checked on arrival before production." },
  { icon: FlaskConical, title: "Precision coating", text: "Uniform adhesive coating for consistent tack, hold and smooth unwind." },
  { icon: ShieldCheck, title: "Batch-tested", text: "Thickness, adhesion and length verified batch by batch before dispatch." },
  { icon: Ruler, title: "Made to specification", text: "Width, length, micron, colour and custom print produced to your order." },
];

const sheet =
  "catalogue-sheet relative mx-auto flex h-[297mm] w-[210mm] flex-col overflow-hidden shadow-[0_20px_60px_-30px_rgba(16,18,74,0.45)] print:shadow-none";

function Page({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <section className={`${sheet} bg-white`}>
      <header className="flex items-center justify-between px-[12mm] pt-[9mm]">
        <img src="/images/og/logo-white.jpg" alt="Selmex" className="h-[8mm]" />
        <div className="flex items-center gap-[3mm] text-[7.5pt] font-semibold uppercase tracking-[0.22em] text-navy/60">
          Product Catalogue <span className="h-[3mm] w-px bg-line" /> <span className="text-red">{String(n).padStart(2, "0")}</span>
        </div>
      </header>
      <div className="mx-[12mm] mt-[4mm] h-[0.6mm] rounded-full bg-gradient-to-r from-red via-red/40 to-navy/10" />
      <div className="min-h-0 flex-1 px-[12mm] pb-[6mm] pt-[6mm]">{children}</div>
      <footer className="flex items-center justify-between px-[12mm] pb-[7mm] text-[7pt] text-muted">
        <span>{company.name}</span>
        <span>{company.website} · {company.phone} · WhatsApp +91 88825 76457</span>
      </footer>
    </section>
  );
}

function Card({ p }: { p: Product }) {
  const d = productDetails[p.slug];
  return (
    <article className="flex h-full min-h-0 flex-col overflow-hidden rounded-[5mm] bg-[#f6f7fb] ring-1 ring-[#e7e9f1]">
      <div className="relative h-[63mm] shrink-0 overflow-hidden bg-[#eceef3]">
        {/* product renders sit slightly above centre in their square, so the square starts at the top edge */}
        <img src={faded(p.slug)} alt={p.name} className="absolute left-1/2 top-[1mm] h-[67mm] w-[67mm] -translate-x-1/2 object-cover" />
        <span className="absolute left-[4mm] top-[4mm] rounded-full bg-white/90 px-[2.6mm] py-[0.9mm] text-[6.5pt] font-bold uppercase tracking-[0.14em] text-navy ring-1 ring-black/5">
          {p.category}
        </span>
        {p.badge && (
          <span className="absolute right-[4mm] top-[4mm] rounded-full bg-red px-[2.6mm] py-[0.9mm] text-[6.5pt] font-bold uppercase tracking-[0.14em] text-white">{p.badge}</span>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-[5mm] pb-[4.5mm] pt-[4mm]">
        <h3 className="font-display text-[14pt] font-semibold leading-[1.12] text-navy-ink">{p.name}</h3>
        <p className="mt-[1.5mm] text-[8.3pt] leading-[1.45] text-muted">{p.blurb}</p>

        {d && (
          <dl className="mt-[3mm] shrink-0 overflow-hidden rounded-[2.5mm] bg-white text-[8pt] ring-1 ring-[#e7e9f1]">
            {d.options.slice(0, 3).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[25mm_1fr] gap-[2mm] border-b border-[#eef0f5] px-[3mm] py-[1.5mm] last:border-0">
                <dt className="font-semibold text-muted">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        {d && (
          <p className="mt-[2.5mm] text-[7.8pt] leading-[1.45] text-ink">
            <span className="font-bold uppercase tracking-[0.12em] text-red">Uses </span>
            {d.uses.slice(0, 3).join(" · ")}
          </p>
        )}
      </div>
    </article>
  );
}

export default function CataloguePage() {
  const ordered = productCategories.flatMap((c) => products.filter((p) => p.category === c));
  const pages: Product[][] = [];
  for (let i = 0; i < ordered.length; i += PER_PAGE) pages.push(ordered.slice(i, i + PER_PAGE));
  const hero = ["bopp-packaging-tape", "acrylic-foam-tape", "aluminium-foil-tape", "masking-tape"];

  return (
    <div className="catalogue bg-surface pb-24 pt-32 print:bg-white print:p-0">
      <style>{`
        @page { size: A4; margin: 0; }
        @media print {
          body > :not(main) { display: none !important; }
          html, body { background: #fff !important; }
          .catalogue-sheet { break-after: page; margin: 0 !important; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      <div className="mx-auto mb-10 flex max-w-[210mm] flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-end print:hidden">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Online catalogue</div>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.02em] text-navy-ink">Selmex Product Catalogue</h1>
          <p className="mt-2 text-muted">{products.length} products · {pages.length + 3} pages</p>
        </div>
        <a href={catalogueUrl} download className="btn-shine inline-flex items-center gap-2 rounded-md bg-red px-6 py-3.5 font-semibold text-white hover:bg-red-deep">
          <FileDown className="size-4" /> Download PDF
        </a>
      </div>

      <div className="space-y-10 overflow-x-auto px-3 print:space-y-0 print:overflow-visible print:px-0">
        {/* ── cover ── */}
        <section className={`${sheet} bg-white`}>
          {/* soft brand light */}
          <div className="absolute -right-[50mm] top-[40mm] size-[190mm] rounded-full bg-[radial-gradient(closest-side,rgba(46,49,146,0.10),transparent)]" />
          <div className="absolute -left-[40mm] top-[10mm] size-[120mm] rounded-full bg-[radial-gradient(closest-side,rgba(225,35,43,0.07),transparent)]" />

          <div className="relative flex items-center justify-between px-[16mm] pt-[14mm]">
            <div className="flex items-center gap-[4mm]">
              <img src="/images/og/logo-white.jpg" alt="Selmex" className="h-[13mm]" />
              <div className="border-l-[0.5mm] border-red pl-[4mm]">
                <div className="font-display text-[14pt] font-semibold leading-tight text-navy">Selmex Industries Pvt. Ltd.</div>
                <div className="mt-[0.8mm] text-[6.5pt] font-semibold uppercase tracking-[0.2em] text-red">{company.tagline}</div>
              </div>
            </div>
            <div className="text-right text-[7.5pt] font-semibold uppercase leading-[1.6] tracking-[0.22em] text-navy/55">
              Product Catalogue
              <br />
              <span className="text-red">Edition {new Date().getFullYear()}</span>
            </div>
          </div>

          <div className="relative px-[16mm] pt-[20mm]">
            <div className="flex items-center gap-[3mm] text-[8.5pt] font-bold uppercase tracking-[0.28em] text-red">
              <span className="h-[0.8mm] w-[10mm] rounded-full bg-red" /> Since {company.established}
            </div>
            <h2 className="mt-[5mm] font-display text-[46pt] font-semibold leading-[0.98] tracking-[-0.035em] text-navy-ink">
              Packaging &amp;
              <br />
              <span className="bg-gradient-to-r from-navy to-red bg-clip-text text-transparent">Bonding</span> Solutions
            </h2>
            <p className="mt-[6mm] max-w-[115mm] text-[11pt] leading-relaxed text-muted">
              Tapes, sealants, films and foams — manufactured in India, made to specification and tested batch by batch.
            </p>
          </div>

          {/* hero product */}
          <div className="relative mx-auto mt-[4mm] h-[118mm] w-[178mm]">
            <div className="absolute left-1/2 top-[6mm] size-[106mm] -translate-x-1/2 overflow-hidden rounded-full bg-[#eceef3] ring-[3mm] ring-white shadow-[0_30px_60px_-30px_rgba(16,18,74,0.35)]">
              <img
                src={faded("bopp-packaging-tape")}
                alt="Selmex BOPP packaging tape"
                className="absolute left-1/2 top-[-3mm] size-[112mm] max-w-none -translate-x-1/2 object-cover"
              />
            </div>
            {[
              { s: "acrylic-foam-tape", c: "left-0 top-[8mm]" },
              { s: "aluminium-foil-tape", c: "right-0 top-[8mm]" },
              { s: "double-sided-pet-tape", c: "left-[8mm] bottom-0" },
              { s: "masking-tape", c: "right-[8mm] bottom-0" },
            ].map(({ s, c }) => (
              <div key={s} className={`absolute ${c} size-[38mm] overflow-hidden rounded-full bg-[#eceef3] ring-[2mm] ring-white shadow-[0_18px_40px_-20px_rgba(16,18,74,0.45)]`}>
                <img src={pic(s)} alt="" className="size-full scale-[1.3] object-cover" />
              </div>
            ))}
          </div>

          {/* navy footer band */}
          <div className="absolute inset-x-0 bottom-0 bg-navy-ink text-white">
            <div className="h-[1.2mm] bg-gradient-to-r from-red via-red to-navy" />
            <div className="grid grid-cols-[1fr_1fr_1fr_1.6fr] items-center gap-[6mm] px-[16mm] py-[9mm]">
              {[
                [String(company.established), "Established"],
                [`${products.length}+`, "Products"],
                [`${productCategories.length}+`, "Categories"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display text-[20pt] font-semibold leading-none">{v}</div>
                  <div className="mt-[1.5mm] text-[7pt] uppercase tracking-[0.18em] text-white/55">{l}</div>
                </div>
              ))}
              <div className="border-l border-white/15 pl-[6mm] text-[8.5pt] leading-[1.7] text-white/80">
                <div className="font-semibold text-white">{company.website}</div>
                <div>{company.phone}</div>
                <div>WhatsApp +91 88825 76457</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── quality promise + range ── */}
        <Page n={2}>
          <div className="text-[8pt] font-bold uppercase tracking-[0.22em] text-red">Our quality promise</div>
          <h2 className="mt-[3mm] max-w-[150mm] font-display text-[26pt] font-semibold leading-[1.05] tracking-[-0.02em] text-navy-ink">
            Built to perform. Tested to last.
          </h2>
          <p className="mt-[4mm] max-w-[160mm] text-[10pt] leading-relaxed text-muted">
            Since {company.established}, {company.name} has manufactured tapes and packaging materials at its plant in Bahadurgarh, Haryana. Every
            roll is produced to a defined specification and checked before it leaves the factory — so you get the same performance in every order.
          </p>

          <div className="mt-[8mm] grid grid-cols-2 gap-[4mm]">
            {quality.map(({ icon: I, title, text }) => (
              <div key={title} className="flex gap-[4mm] rounded-[4mm] bg-[#f6f7fb] p-[5mm] ring-1 ring-[#e7e9f1]">
                <span className="grid size-[11mm] shrink-0 place-items-center rounded-[3mm] bg-gradient-to-br from-navy to-navy-deep text-white">
                  <I className="size-[5.5mm]" />
                </span>
                <div>
                  <div className="font-display text-[11pt] font-semibold text-navy-ink">{title}</div>
                  <div className="mt-[1mm] text-[8.5pt] leading-[1.45] text-muted">{text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-[10mm] flex items-center gap-[3mm]">
            <Award className="size-[5mm] text-red" />
            <div className="text-[8pt] font-bold uppercase tracking-[0.22em] text-navy">The range</div>
          </div>
          <div className="mt-[4mm] grid grid-cols-2 gap-x-[8mm]">
            {productCategories.map((c) => {
              const list = products.filter((p) => p.category === c);
              return (
                <div key={c} className="border-b border-line py-[3.5mm]">
                  <div className="flex items-baseline justify-between">
                    <div className="font-display text-[10.5pt] font-semibold text-navy-ink">{c}</div>
                    <div className="text-[8pt] font-semibold text-red">{list.length}</div>
                  </div>
                  <div className="mt-[1mm] text-[7.8pt] leading-[1.45] text-muted">{list.map((p) => p.name).join(" · ")}</div>
                </div>
              );
            })}
          </div>
        </Page>

        {/* ── products: 4 per page ── */}
        {pages.map((list, i) => (
          <Page key={i} n={i + 3}>
            <div className="grid h-full grid-cols-2 grid-rows-[repeat(2,minmax(0,1fr))] gap-[5mm]">
              {list.map((p) => (
                <Card key={p.slug} p={p} />
              ))}
              {list.length % 2 === 1 && (
                <div className="flex flex-col justify-center rounded-[5mm] bg-gradient-to-br from-navy-ink via-navy-deep to-navy p-[8mm] text-white">
                  <Ruler className="size-[8mm] text-[#ff7a7f]" />
                  <div className="mt-[5mm] font-display text-[17pt] font-semibold leading-tight">Need a custom size or print?</div>
                  <p className="mt-[3mm] text-[9pt] leading-relaxed text-white/70">
                    Every product can be made to your width, length, thickness, colour and branding — jumbo rolls, cut rolls and private label.
                  </p>
                  <div className="mt-[5mm] text-[9pt] font-semibold">WhatsApp +91 88825 76457</div>
                </div>
              )}
            </div>
          </Page>
        ))}

        {/* ── back cover ── */}
        <section className={`${sheet} bg-white`}>
          <div className="absolute -right-[60mm] -top-[40mm] size-[170mm] rounded-full bg-[radial-gradient(closest-side,rgba(46,49,146,0.09),transparent)]" />

          <div className="relative flex items-center justify-between px-[16mm] pt-[14mm]">
            <img src="/images/og/logo-white.jpg" alt="Selmex" className="h-[11mm]" />
            <div className="text-[7.5pt] font-semibold uppercase tracking-[0.22em] text-navy/55">Contact</div>
          </div>

          <div className="relative px-[16mm] pt-[18mm]">
            <div className="flex items-center gap-[3mm] text-[8.5pt] font-bold uppercase tracking-[0.28em] text-red">
              <span className="h-[0.8mm] w-[10mm] rounded-full bg-red" /> Get a quote
            </div>
            <h2 className="mt-[5mm] max-w-[160mm] font-display text-[34pt] font-semibold leading-[1.02] tracking-[-0.03em] text-navy-ink">
              Tell us the product, size and quantity.
              <span className="text-muted"> We&apos;ll send bulk pricing.</span>
            </h2>

            {/* quick contact */}
            <div className="mt-[12mm] grid grid-cols-3 gap-[4mm]">
              {[
                { icon: <WhatsAppIcon className="size-[6mm]" />, label: "WhatsApp", value: "+91 88825 76457", cls: "bg-[#25D366] text-white" },
                { icon: <Phone className="size-[5.5mm]" />, label: "Call", value: company.phone, cls: "bg-red text-white" },
                { icon: <Mail className="size-[5.5mm]" />, label: "Email", value: company.email, cls: "bg-navy text-white" },
              ].map((c) => (
                <div key={c.label} className="rounded-[4mm] bg-[#f6f7fb] p-[5mm] ring-1 ring-[#e7e9f1]">
                  <span className={`grid size-[11mm] place-items-center rounded-[3mm] ${c.cls}`}>{c.icon}</span>
                  <div className="mt-[4mm] text-[7pt] font-bold uppercase tracking-[0.18em] text-muted">{c.label}</div>
                  <div className="mt-[1mm] text-[10.5pt] font-semibold text-navy-ink">{c.value}</div>
                </div>
              ))}
            </div>

            {/* locations */}
            <div className="mt-[6mm] grid grid-cols-2 gap-[4mm]">
              {company.offices.map((o, i) => (
                <div key={o.label} className="rounded-[4mm] p-[6mm] ring-1 ring-[#e7e9f1]">
                  <div className="flex items-center gap-[3mm]">
                    <span className="grid size-[9mm] place-items-center rounded-[2.5mm] bg-navy/[0.07] text-navy">
                      {i === 0 ? <Building2 className="size-[4.5mm]" /> : <Factory className="size-[4.5mm]" />}
                    </span>
                    <div>
                      <div className="font-display text-[11pt] font-semibold text-navy-ink">{i === 0 ? "Corporate Office" : "Manufacturing Plant"}</div>
                      <div className="text-[7pt] font-bold uppercase tracking-[0.16em] text-red">{o.city}</div>
                    </div>
                  </div>
                  <div className="mt-[4mm] flex gap-[2mm] text-[9pt] leading-[1.5] text-ink">
                    <MapPin className="mt-[0.6mm] size-[3.8mm] shrink-0 text-red" />
                    {o.address}
                  </div>
                  <div className="mt-[2.5mm] text-[8.5pt] leading-[1.6] text-muted">
                    {o.phones.join(" · ")}
                    {o.emails.map((e) => (
                      <div key={e}>{e}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[6mm] flex items-center gap-[3mm] rounded-[4mm] bg-[#f6f7fb] px-[5mm] py-[4mm] text-[8.5pt] text-muted ring-1 ring-[#e7e9f1]">
              <Ruler className="size-[4.5mm] shrink-0 text-red" />
              Custom widths, lengths, thickness, colours and printing available on every product. Specifications shown are typical values.
            </div>

            {/* range strip */}
            <div className="mt-[9mm] flex justify-between">
              {["kraft-paper-tape", "cross-filament-tape", "cloth-duct-tape", "pvc-insulation-tape", "floor-marking-tape", "nitrile-foam-tape"].map((s) => (
                <div key={s} className="size-[25mm] overflow-hidden rounded-full bg-[#eceef3] ring-[1.5mm] ring-white shadow-[0_14px_30px_-16px_rgba(16,18,74,0.45)]">
                  <img src={pic(s)} alt="" className="size-full scale-[1.3] object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* navy footer band */}
          <div className="absolute inset-x-0 bottom-0 bg-navy-ink text-white">
            <div className="h-[1.2mm] bg-gradient-to-r from-red via-red to-navy" />
            <div className="flex items-center justify-between px-[16mm] py-[9mm]">
              <div>
                <div className="font-display text-[16pt] font-semibold">{company.website}</div>
                <div className="mt-[1mm] text-[8pt] uppercase tracking-[0.2em] text-white/55">{company.tagline}</div>
              </div>
              <div className="text-right text-[7.5pt] leading-[1.7] text-white/55">
                {company.name}
                <br />© {new Date().getFullYear()} · All rights reserved
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
