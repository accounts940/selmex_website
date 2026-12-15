"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProducts } from "@/lib/content";
import { img } from "@/lib/images";
import { ease } from "@/components/Reveal";

/** soft light colour behind each product, picked from the roll itself */
const accent: Record<string, string> = {
  "bopp-packaging-tape": "#8ea6ff",
  "kraft-paper-tape": "#d29a5c",
  "cross-filament-tape": "#b9c3e8",
  "masking-tape": "#e7d39a",
  "acrylic-foam-tape": "#ff5a60",
  "aluminium-foil-tape": "#aeb8c8",
};

/**
 * Scroll-driven spotlight: the stage stays pinned while the visitor scrolls,
 * and each scroll step brings the next featured product forward.
 */
export default function ProductShowcase() {
  const items = featuredProducts;
  const n = items.length;
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(v * n)));
    if (i !== active) {
      setDir(i > active ? 1 : -1);
      setActive(i);
    }
  });

  /** jump to a product: scroll to its step (uses the site's smooth scroll when it is running) */
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const step = (el.offsetHeight - window.innerHeight) / n;
    const y = top + step * i + step * 0.5;
    const ev = new CustomEvent("selmex:scrollto", { detail: y, cancelable: true });
    if (window.dispatchEvent(ev)) window.scrollTo({ top: y, behavior: "smooth" });
  };

  const p = items[active];
  const color = accent[p.slug] ?? "#8ea6ff";

  return (
    <section ref={ref} aria-label="Featured products" className="relative bg-surface" style={{ height: `${n * 65 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {/* colour wash that follows the active product */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{ background: `radial-gradient(60% 70% at 72% 52%, ${color}38 0%, transparent 60%)` }}
          transition={{ duration: 0.9, ease }}
        />
        <div className="pointer-events-none absolute -left-40 top-24 size-[460px] rounded-full bg-blue/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-5 pt-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          {/* ── text ── */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-red">
                <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-red to-blue" />
                Featured products
              </span>
              <span className="font-display text-sm font-semibold tabular-nums text-navy/45">
                {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
            </div>

            <div className="relative mt-3 min-h-[12.5rem] sm:mt-5 sm:min-h-[16.5rem] lg:min-h-[21rem]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={p.slug}
                  custom={dir}
                  initial="enter"
                  animate="show"
                  exit="leave"
                  variants={{
                    enter: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.06 } },
                    leave: { opacity: 0, transition: { duration: 0.2 } },
                  }}
                >
                  <motion.div variants={line} custom={dir} className="text-sm font-semibold uppercase tracking-wider text-navy/55">
                    {p.category}
                    {p.badge && <span className="ml-3 rounded-full bg-red px-2.5 py-0.5 text-[0.68rem] text-white">{p.badge}</span>}
                  </motion.div>
                  <motion.h2
                    variants={line}
                    custom={dir}
                    className="mt-2 font-display text-[2rem] font-semibold sm:mt-3 sm:text-5xl leading-[1.05] tracking-[-0.02em] text-navy-ink lg:text-6xl text-balance"
                  >
                    {p.name}
                  </motion.h2>
                  <motion.p variants={line} custom={dir} className="mt-3 line-clamp-2 max-w-lg text-[0.95rem] leading-relaxed text-muted sm:mt-4 sm:line-clamp-none sm:text-base lg:text-lg">
                    {p.blurb}
                  </motion.p>
                  <motion.div variants={line} custom={dir} className="mt-5 hidden flex-wrap gap-2 sm:flex">
                    {p.specs.map((s) => (
                      <span key={s} className="rounded-md border border-navy/15 bg-white/70 px-3 py-1.5 text-sm text-navy backdrop-blur">
                        {s}
                      </span>
                    ))}
                  </motion.div>
                  <motion.div variants={line} custom={dir} className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
                    <Link
                      href={`/products/${p.slug}`}
                      className="btn-shine group inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3.5 font-semibold text-white transition-colors hover:bg-navy-deep"
                    >
                      View details
                      <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                    </Link>
                    <Link
                      href="#quote"
                      onClick={() => window.dispatchEvent(new CustomEvent("selmex:product", { detail: p.name }))}
                      className="group inline-flex items-center gap-2 font-semibold text-navy hover:text-red"
                    >
                      Request price <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* thumbnails + progress */}
            <div className="mt-8 hidden sm:block">
              <div className="flex gap-3">
                {items.map((x, i) => (
                  <button
                    key={x.slug}
                    onClick={() => go(i)}
                    aria-label={`Show ${x.name}`}
                    className={`relative size-16 overflow-hidden rounded-xl bg-[#eceef3] ring-2 transition-all duration-500 ${
                      i === active ? "scale-105 ring-red shadow-[0_12px_24px_-14px_rgba(225,35,43,0.7)]" : "opacity-60 ring-transparent hover:opacity-100"
                    }`}
                  >
                    <Image src={img.products[x.slug]} alt="" fill sizes="64px" className="scale-[1.25] object-cover" />
                  </button>
                ))}
              </div>
              <div className="mt-5 h-[3px] w-full max-w-md overflow-hidden rounded-full bg-navy/10">
                <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-gradient-to-r from-red to-blue" />
              </div>
            </div>
            {/* dots on phones */}
            <div className="mt-4 flex gap-2 sm:hidden">
              {items.map((x, i) => (
                <button
                  key={x.slug}
                  onClick={() => go(i)}
                  aria-label={`Show ${x.name}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-red" : "w-3 bg-navy/20"}`}
                />
              ))}
            </div>
          </div>

          {/* ── product stage ── */}
          <div className="relative order-1 mx-auto aspect-square w-[min(72vw,38svh)] lg:order-2 lg:w-[min(42vw,72svh)]">
            {/* rotating dashed orbit */}
            <motion.div style={{ rotate: ringRotate }} className="absolute -inset-[6%] rounded-full border border-dashed border-navy/20" />
            <motion.div
              className="absolute -inset-[6%] rounded-full"
              style={{ rotate: ringRotate }}
            >
              <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red shadow-[0_0_0_6px_rgba(225,35,43,0.15)]" />
            </motion.div>
            {/* studio disc */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_35%,#ffffff_0%,#eef0f6_55%,#e2e6f0_100%)] shadow-[0_50px_90px_-40px_rgba(25,28,104,0.55)] ring-[10px] ring-white" />
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.div
                  key={p.slug}
                  custom={dir}
                  variants={photo}
                  initial="enter"
                  animate="show"
                  exit="leave"
                  className="absolute inset-0"
                >
                  <Image
                    src={img.products[p.slug]}
                    alt={p.name}
                    fill
                    sizes="(min-width:1024px) 42vw, 78vw"
                    className="scale-[1.12] object-cover"
                    priority={active === 0}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            {/* next product peek */}
            <AnimatePresence>
              {active < n - 1 && (
                <motion.button
                  key={items[active + 1].slug}
                  onClick={() => go(active + 1)}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.5, ease }}
                  aria-label={`Next: ${items[active + 1].name}`}
                  className="absolute -bottom-[2%] -right-[2%] hidden size-[24%] overflow-hidden rounded-full bg-[#eceef3] ring-[6px] ring-white shadow-[0_20px_40px_-20px_rgba(25,28,104,0.6)] lg:block"
                >
                  <Image src={img.products[items[active + 1].slug]} alt="" fill sizes="160px" className="scale-[1.2] object-cover" />
                  <span className="absolute inset-x-0 bottom-[14%] text-center text-[0.62rem] font-semibold uppercase tracking-widest text-navy/70">Next</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* scroll hint */}
        <motion.div
          animate={{ opacity: active === n - 1 ? 0 : 1 }}
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy/40 lg:flex"
        >
          Scroll to explore
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}

const line = {
  enter: (d: number) => ({ opacity: 0, y: 28 * d, filter: "blur(6px)" }),
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
  leave: { opacity: 0 },
};

const photo = {
  enter: (d: number) => ({ opacity: 0, scale: 0.7, rotate: -14 * d, y: 60 * d, filter: "blur(12px)" }),
  show: { opacity: 1, scale: 1, rotate: 0, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease } },
  leave: (d: number) => ({ opacity: 0, scale: 1.15, rotate: 10 * d, y: -50 * d, filter: "blur(10px)", transition: { duration: 0.5, ease } }),
};
