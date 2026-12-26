import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { products } from "@/lib/content";
import { img } from "@/lib/images";
import type { Sector } from "@/lib/sectors";
import Reveal, { Eyebrow } from "@/components/Reveal";
import Icon from "@/components/Icon";
import SectorQuoteButton from "@/components/SectorQuoteButton";

/**
 * One industry: intro + photo cards for catalogue products + "also supplied" list.
 * later: about how tall it is (px); it is then prepared a moment after the page opens (LaterSections.tsx).
 */
export default function SectorSection({ s, index, standalone = false, later }: { s: Sector; index?: number; standalone?: boolean; later?: [computer: number, phone: number] }) {
  // variants that share one catalogue product (e.g. Transparent / Brown / Printed BOPP) become one card
  const groups = new Map<string, string[]>();
  for (const i of s.items) if (i.slug) groups.set(i.slug, [...(groups.get(i.slug) ?? []), i.name]);
  const withPhoto = [...groups.entries()].map(([slug, names]) => ({ slug, names }));
  const onRequest = s.items.filter((i) => !i.slug);

  return (
    <section
      id={s.slug}
      className={`scroll-mt-40 border-t border-line py-16 first:border-t-0 lg:py-20 ${later ? "later" : ""}`}
      style={later && ({ "--hd": `${later[0]}px`, "--hm": `${later[1]}px` } as CSSProperties)}
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:gap-14">
        {/* intro */}
        <Reveal className="lg:sticky lg:top-40 lg:self-start">
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy to-navy-deep text-white shadow-[0_14px_30px_-14px_rgba(25,28,104,0.8)]">
              <Icon name={s.icon} className="size-6" strokeWidth={1.7} />
            </span>
            {index !== undefined && (
              <span className="font-display text-sm font-semibold text-navy/40">{String(index).padStart(2, "0")}</span>
            )}
          </div>
          {standalone ? (
            <Eyebrow>{s.items.length} products</Eyebrow>
          ) : (
            <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">{s.name}</h2>
          )}
          <p className="mt-4 leading-relaxed text-muted">{s.intro}</p>
          {!standalone && <div className="mt-3 text-sm font-medium text-navy">{s.items.length} products</div>}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <SectorQuoteButton industry={s.name} />
            {!standalone && (
              <Link href={`/industries/${s.slug}`} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-red">
                Sector page
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </Reveal>

        <div>
          {/* catalogue products with photos */}
          {withPhoto.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {withPhoto.map((it, i) => {
                const p = products.find((x) => x.slug === it.slug)!;
                const studio = p.fit === "studio";
                // chips only for names that add something beyond the product's own name
                const norm = (t: string) => t.replace(/\(.*?\)/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
                const variants = it.names.filter((n) => norm(n) !== norm(p.name));
                return (
                  <Reveal key={it.slug} delay={(i % 4) * 0.05}>
                    <div className="group relative h-full overflow-hidden rounded-xl border border-line bg-white transition duration-500 hover:-translate-y-1 hover:border-blue/30 hover:shadow-[0_24px_44px_-26px_rgba(25,28,104,0.55)]">
                      <div
                        className={`relative aspect-square overflow-hidden ${
                          studio
                            ? "bg-[radial-gradient(120%_90%_at_50%_30%,#f7f8fc_0%,#eef0f6_55%,#e3e7f1_100%)]"
                            : "bg-[radial-gradient(120%_90%_at_50%_0%,#3b3fb0_0%,#2e3192_40%,#191c68_100%)]"
                        }`}
                      >
                        <div className={`absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] ${studio ? "" : "p-5"}`}>
                          <div className={`relative size-full ${studio ? "[mask-image:radial-gradient(closest-side,#000_70%,transparent_100%)]" : ""}`}>
                            <Image
                              src={img.products[p.slug]}
                              alt={p.name}
                              fill
                              sizes="(min-width:1280px) 14vw, (min-width:640px) 22vw, 45vw"
                              className={studio ? "object-cover" : "object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.4)]"}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="font-display text-[0.95rem] font-semibold leading-snug text-ink">{p.name}</div>
                        {variants.length > 0 ? (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {variants.map((v) => (
                              <span key={v} className="rounded border border-navy/15 bg-blue-soft/60 px-1.5 py-0.5 text-[0.68rem] font-medium leading-tight text-navy">
                                {v}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <div className="mt-1 text-xs text-muted">{p.category}</div>
                        )}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* everything else in the sector */}
          {onRequest.length > 0 && (
            <Reveal delay={0.1} className={withPhoto.length ? "mt-8" : ""}>
              <div className="rounded-xl border border-line bg-surface p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Also supplied</div>
                  <div className="text-xs text-muted">Specifications and pricing on request</div>
                </div>
                <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {onRequest.map((it) => (
                    <li key={it.name} className="flex items-start gap-3 text-[0.95rem] text-ink">
                      <Check className="mt-0.5 size-4 shrink-0 text-navy" strokeWidth={2.4} />
                      {it.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
