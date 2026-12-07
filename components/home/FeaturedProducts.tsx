"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight, Ruler } from "lucide-react";
import { featuredProducts, type Product } from "@/lib/content";
import { img } from "@/lib/images";
import Reveal, { Eyebrow, H2, ease } from "@/components/Reveal";

const tabs = ["All", ...Array.from(new Set(featuredProducts.map((p) => p.category)))];

export default function FeaturedProducts() {
  const [tab, setTab] = useState("All");
  const list = tab === "All" ? featuredProducts : featuredProducts.filter((p) => p.category === tab);

  return (
    <section id="products" className="relative overflow-clip bg-surface py-24 lg:py-32">
      {/* soft brand glows */}
      <div className="pointer-events-none absolute -left-40 top-20 size-[480px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 size-[480px] rounded-full bg-red/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Featured products</Eyebrow>
            <H2>Best-selling tapes for carton sealing and industrial use.</H2>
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

        <motion.div layout className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <ProductCard p={p} index={featuredProducts.indexOf(p) + 1} />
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
              <Link
                href="#quote"
                className="btn-shine group inline-flex shrink-0 items-center gap-2 rounded-md bg-red px-6 py-3.5 font-semibold transition-colors hover:bg-red-deep"
              >
                Share your requirement
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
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

  return (
    <article
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        sx.set(((e.clientX - r.left) / r.width) * 100);
        sy.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy-deep shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-[0_35px_70px_-30px_rgba(25,28,104,0.7)]"
    >
      <Image
        src={img.products[p.slug]}
        alt={p.name}
        fill
        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
      />
      {/* brand-blue gradient for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-ink via-navy-deep/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
      {/* cursor spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      {/* top row */}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between">
        <span className="glass-dark rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-white">
          {p.category}
        </span>
        <div className="flex items-center gap-2">
          {p.badge && (
            <span className="rounded-full bg-red px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-white shadow-lg">
              {p.badge}
            </span>
          )}
          <span className="font-display text-sm font-semibold text-white/60">{String(index).padStart(2, "0")}</span>
        </div>
      </div>

      {/* glass info panel — expands on hover (always open on touch screens) */}
      <div className="absolute inset-x-3 bottom-3">
        <div className="glass-dark rounded-xl p-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:bg-red">
              <ArrowUpRight className="size-4" />
            </span>
          </div>
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="mt-2 text-sm leading-relaxed text-white/75">{p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.specs.map((s) => (
                  <span key={s} className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white/90">
                    {s}
                  </span>
                ))}
              </div>
              <Link
                href="#quote"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#ff7a7f]"
              >
                Request bulk price <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* red accent line */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-red to-blue transition-transform duration-700 group-hover:scale-x-100" />
    </article>
  );
}

function useSpotlight(x: MotionValue<number>, y: MotionValue<number>) {
  return useMotionTemplate`radial-gradient(420px circle at ${x}% ${y}%, rgba(255,255,255,0.16), transparent 45%)`;
}
