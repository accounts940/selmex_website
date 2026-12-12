"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Factory, FileDown, Ruler } from "lucide-react";
import { catalogueUrl, featuredProducts, type Product } from "@/lib/content";
import { sectors } from "@/lib/sectors";
import { img } from "@/lib/images";
import Reveal, { Eyebrow, H2, ease } from "@/components/Reveal";

type Props = {
  items?: Product[];
  eyebrow?: string;
  title?: string;
  /** full catalogue: 4 columns on wide screens */
  dense?: boolean;
  /** show a "By industry" filter */
  industryFilter?: boolean;
};

export default function FeaturedProducts({
  items = featuredProducts,
  eyebrow = "Featured products",
  title = "Best-selling tapes for packaging, construction and HVAC.",
  dense = false,
  industryFilter = false,
}: Props) {
  const tabs = ["All", ...Array.from(new Set(items.map((p) => p.category)))];
  const [tab, setTab] = useState("All");
  const [sector, setSector] = useState("");
  const inSector = sector ? new Set(sectors.find((s) => s.slug === sector)?.items.map((i) => i.slug)) : null;
  const list = items.filter((p) => (tab === "All" || p.category === tab) && (!inSector || inSector.has(p.slug)));

  return (
    <section id="products" className="relative overflow-clip bg-surface py-24 lg:py-32">
      {/* soft brand glows */}
      <div className="pointer-events-none absolute -left-40 top-20 size-[480px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 size-[480px] rounded-full bg-red/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <H2>{title}</H2>
          </div>

          {/* filter tabs */}
          <Reveal delay={0.1}>
            <div className="glass-light inline-flex flex-wrap gap-1 rounded-xl p-1.5 shadow-[0_10px_30px_-20px_rgba(25,28,104,0.5)]">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    tab === t ? "text-white" : "text-navy hover:text-red"
                  }`}
                >
                  {tab === t && (
                    <motion.span
                      layoutId="prod-tab"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-navy to-navy-deep shadow-md"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{t}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {industryFilter && (
          <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Factory className="size-4 text-red" />
              By industry
            </span>
            <div className="relative">
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="glass-light cursor-pointer appearance-none rounded-lg py-2.5 pl-4 pr-10 text-sm font-semibold text-navy shadow-[0_10px_30px_-20px_rgba(25,28,104,0.5)] outline-none focus:ring-2 focus:ring-navy/15"
              >
                <option value="">All industries</option>
                {sectors.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-navy" />
            </div>
            {sector && (
              <Link href={`/industries/${sector}`} className="text-sm font-semibold text-navy underline-offset-4 hover:text-red hover:underline">
                Full {sectors.find((s) => s.slug === sector)?.name} list →
              </Link>
            )}
          </Reveal>
        )}

        {list.length === 0 && (
          <p className="mt-14 rounded-xl border border-line bg-white p-8 text-center text-muted">
            No catalogue products in this combination — try “All” categories, or see the full industry list.
          </p>
        )}

        <motion.div layout className={`mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${dense ? "xl:grid-cols-4" : ""}`}>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}
              >
                <ProductCard p={p} index={items.indexOf(p) + 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* custom spec banner */}
        <Reveal delay={0.1} className="mt-10">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-deep via-navy to-navy-deep px-7 py-8 text-white sm:px-10">
            <div className="absolute -right-10 -top-16 size-56 rounded-full bg-red/40 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <span className="glass-dark grid size-14 shrink-0 place-items-center rounded-xl">
                  <Ruler className="size-6" />
                </span>
                <div>
                  <div className="font-display text-xl font-semibold">Need a specific width, micron or print?</div>
                  <div className="mt-1 text-white/70">We manufacture to your specification — jumbo rolls, cut rolls and private label.</div>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <a
                  href={catalogueUrl}
                  download
                  className="glass-dark inline-flex items-center gap-2 rounded-md px-5 py-3.5 font-semibold transition-colors hover:bg-white/15"
                >
                  <FileDown className="size-4" />
                  Catalogue PDF
                </a>
                <Link
                  href="#quote"
                  className="btn-shine group inline-flex items-center gap-2 rounded-md bg-red px-6 py-3.5 font-semibold transition-colors hover:bg-red-deep"
                >
                  Share your requirement
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProductCard({ p, index }: { p: Product; index: number }) {
  // spotlight that follows the cursor
  const sx = useMotionValue(50);
  const sy = useMotionValue(50);
  const x = useSpring(sx, { stiffness: 200, damping: 30 });
  const y = useSpring(sy, { stiffness: 200, damping: 30 });
  const spotlight = useSpotlight(x, y);
  const studio = p.fit === "studio";
  // gentle 3D tilt that follows the mouse (desktop pointers only)
  const rotateX = useTransform(y, [0, 100], [3.5, -3.5]);
  const rotateY = useTransform(x, [0, 100], [-3.5, 3.5]);

  return (
    <motion.article
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        sx.set(((e.clientX - r.left) / r.width) * 100);
        sy.set(((e.clientY - r.top) / r.height) * 100);
      }}
      onPointerLeave={() => {
        sx.set(50);
        sy.set(50);
      }}
      whileTap={{ scale: 0.985 }}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className={`group relative aspect-[4/5] overflow-hidden rounded-2xl ${studio ? "bg-[#eef0f6]" : "bg-navy-deep"} shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5 transition-shadow duration-500 will-change-transform hover:shadow-[0_40px_80px_-32px_rgba(25,28,104,0.6)]`}
    >
      {studio ? (
        <>
          {/* cool studio backdrop matching the photo's own background + soft brand light for the glass to catch */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_30%,#f7f8fc_0%,#eef0f6_55%,#e3e7f1_100%)]" />
          <div className="absolute -bottom-16 -left-10 size-56 rounded-full bg-blue/25 blur-3xl transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-6" />
          <div className="absolute -bottom-20 -right-12 size-52 rounded-full bg-red/20 blur-3xl transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-6" />
          <div className="absolute inset-x-3 top-11 bottom-[42%] transition-transform duration-[1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-3 group-hover:scale-[1.06] lg:bottom-[5.5rem] lg:group-hover:-translate-y-10">
            {/* square frame so the soft edge fade follows the photo, not the card */}
            <div className="relative mx-auto aspect-square h-full max-w-full [mask-image:radial-gradient(closest-side,#000_80%,transparent_100%)]">
              <Image
                src={img.products[p.slug]}
                alt={p.name}
                fill
                sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </>
      ) : p.fit === "cut" ? (
        <>
          {/* studio backdrop in logo blue with a soft key light */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#3b3fb0_0%,#2e3192_35%,#191c68_70%,#10124a_100%)]" />
          <div className="absolute left-1/2 top-[38%] size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-3xl transition-all duration-700 group-hover:bg-white/30" />
          <div className="absolute -right-16 -top-16 size-48 rounded-full bg-red/25 blur-3xl transition-opacity duration-700 group-hover:opacity-80" />
          {/* floor reflection */}
          <div className="absolute inset-x-[18%] bottom-[46%] h-6 rounded-[50%] bg-black/35 blur-xl lg:bottom-[22%]" />
          <div className="absolute inset-x-3 top-11 bottom-[42%] transition-transform duration-[1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-3 group-hover:scale-[1.06] lg:bottom-[5.5rem] lg:group-hover:-translate-y-10">
            <Image
              src={img.products[p.slug]}
              alt={p.name}
              fill
              sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
              className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)]"
            />
          </div>
        </>
      ) : (
        <>
          <Image
            src={img.products[p.slug]}
            alt={p.name}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
          />
          {/* brand-blue gradient for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-ink via-navy-deep/45 to-navy-deep/5 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        </>
      )}
      {/* cursor spotlight */}
      <motion.div
        className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${studio ? "mix-blend-soft-light" : ""}`}
        style={{ background: spotlight }}
      />

      {/* whole card opens the product page */}
      <Link href={`/products/${p.slug}`} aria-label={`${p.name} — details`} className="absolute inset-0 z-[1]" />

      {/* top row */}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2 whitespace-nowrap">
        <span className={`${studio ? "glass-cream text-navy" : "glass-dark text-white"} truncate rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider`}>
          {p.category}
        </span>
        <div className="flex items-center gap-2">
          {p.badge && (
            <span className="rounded-full bg-red px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-white shadow-lg">
              {p.badge}
            </span>
          )}
          <span className={`font-display text-sm font-semibold ${studio ? "text-navy/50" : "text-white/60"}`}>{String(index).padStart(2, "0")}</span>
        </div>
      </div>

      {/* glass info panel — expands on hover (always open on touch screens) */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-[2]">
        <div className={`${studio ? "glass-cream text-navy-ink" : "glass-dark text-white"} rounded-xl p-5`}>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 group-hover:rotate-45 group-hover:bg-red group-hover:text-white ${
                studio ? "bg-navy/10 text-navy" : "bg-white/15"
              }`}
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className={`mt-2 hidden text-sm leading-relaxed lg:block ${studio ? "text-ink/70" : "text-white/75"}`}>{p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.specs.map((s) => (
                  <span
                    key={s}
                    className={`rounded-md border px-2.5 py-1 text-xs ${
                      studio ? "border-navy/15 bg-white/55 text-navy" : "border-white/20 bg-white/10 text-white/90"
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link
                  href={`/products/${p.slug}`}
                  className={`pointer-events-auto inline-flex items-center gap-2 text-sm font-semibold ${studio ? "text-navy hover:text-red" : "text-white hover:text-[#ff7a7f]"}`}
                >
                  View details <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="#quote"
                  onClick={() => window.dispatchEvent(new CustomEvent("selmex:product", { detail: p.name }))}
                  className={`pointer-events-auto text-sm font-semibold underline-offset-4 hover:underline ${studio ? "text-navy/70 hover:text-red" : "text-white/75 hover:text-white"}`}
                >
                  Request price
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* red accent line */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-red to-blue transition-transform duration-700 group-hover:scale-x-100" />
    </motion.article>
  );
}

function useSpotlight(x: MotionValue<number>, y: MotionValue<number>) {
  return useMotionTemplate`radial-gradient(420px circle at ${x}% ${y}%, rgba(255,255,255,0.16), transparent 45%)`;
}
