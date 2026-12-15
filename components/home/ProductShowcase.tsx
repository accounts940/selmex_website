"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { products } from "@/lib/content";
import { img } from "@/lib/images";
import { ease } from "@/components/Reveal";

/** seconds each product stays in the spotlight */
const SLIDE = 4.5;

/** soft light colour behind each product, picked from the product itself */
const accent: Record<string, string> = {
  "bopp-packaging-tape": "#8ea6ff",
  "kraft-paper-tape": "#d29a5c",
  "cross-filament-tape": "#b9c3e8",
  "water-activated-kraft-tape": "#d29a5c",
  "laser-tape": "#c7b8ff",
  "hdpe-tape": "#9fb7ff",
  "tape-dispenser": "#5b6cff",
  "masking-tape": "#e7d39a",
  "acrylic-foam-tape": "#ff5a60",
  "protection-tape": "#9fc4ff",
  "aluminium-foil-tape": "#aeb8c8",
  "cloth-duct-tape": "#aeb8c8",
  "floor-marking-tape": "#f3d34a",
  "pvc-insulation-tape": "#7d8494",
  "double-sided-tissue-tape": "#e7d39a",
  "double-sided-pet-tape": "#ff5a60",
  "nitrile-foam-tape": "#7d8494",
  "silicone-sealant-789": "#8ea6ff",
  "pu-foam": "#f3d34a",
};

/**
 * Auto-playing product spotlight: every product in the range takes its turn on the stage.
 * Pauses on hover, when off-screen or when the tab is hidden; arrows, thumbnails and swipe also work.
 */
export default function ProductShowcase() {
  const items = products;
  const n = items.length;
  const ref = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const running = inView && !hover && !paused;

  const go = useCallback(
    (i: number, d?: number) => {
      const next = (i + n) % n;
      setDir(d ?? (next > active ? 1 : -1));
      setActive(next);
    },
    [active, n],
  );

  // autoplay
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(active + 1, 1), SLIDE * 1000);
    return () => clearTimeout(t);
  }, [running, active, go]);

  // keep the active thumbnail centred in its strip (scrolls the strip only, never the page)
  useEffect(() => {
    const s = strip.current;
    const el = s?.children[active] as HTMLElement | undefined;
    if (!s || !el) return;
    s.scrollTo({ left: el.offsetLeft - s.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const p = items[active];
  const nextP = items[(active + 1) % n];
  const color = accent[p.slug] ?? "#8ea6ff";

  return (
    <section
      ref={ref}
      aria-label="Featured products"
      aria-roledescription="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative overflow-hidden bg-surface py-20 lg:py-28"
    >
      {/* colour wash that follows the active product */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ background: `radial-gradient(55% 65% at 72% 50%, ${color}3d 0%, transparent 62%)` }}
        transition={{ duration: 1, ease }}
      />
      <div className="pointer-events-none absolute -left-40 top-24 size-[460px] rounded-full bg-blue/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        {/* ── text ── */}
        <div className="order-2 min-w-0 lg:order-1">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-red">
              <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-red to-blue" />
              Our products
            </span>
            <span className="font-display text-sm font-semibold tabular-nums text-navy/45">
              {String(active + 1).padStart(2, "0")} / {n}
            </span>
          </div>

          <div className="relative mt-4 min-h-[14rem] sm:min-h-[16rem] lg:min-h-[19.5rem]" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={p.slug}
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
                  className="mt-2 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.02em] text-navy-ink sm:mt-3 sm:text-5xl lg:text-[3.4rem] text-balance"
                >
                  {p.name}
                </motion.h2>
                <motion.p
                  variants={line}
                  custom={dir}
                  className="mt-3 line-clamp-2 max-w-lg text-[0.95rem] leading-relaxed text-muted sm:mt-4 sm:line-clamp-3 sm:text-base lg:text-lg"
                >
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

          {/* controls */}
          <div className="mt-8 flex items-center gap-3">
            <button
              onClick={() => go(active - 1, -1)}
              aria-label="Previous product"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition-colors hover:border-red hover:bg-red hover:text-white"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => go(active + 1, 1)}
              aria-label="Next product"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition-colors hover:border-red hover:bg-red hover:text-white"
            >
              <ChevronRight className="size-5" />
            </button>
            <button
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="grid size-11 shrink-0 place-items-center rounded-full text-navy/60 transition-colors hover:text-red"
            >
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
            {/* timer for the current slide */}
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-navy/10">
              <motion.div
                key={`${p.slug}-${running}`}
                className="h-full origin-left rounded-full bg-gradient-to-r from-red to-blue"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: running ? 1 : 0 }}
                transition={running ? { duration: SLIDE, ease: "linear" } : { duration: 0.3 }}
              />
            </div>
          </div>

          {/* thumbnail strip — every product */}
          <div
            ref={strip}
            className="mt-5 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
          >
            {items.map((x, i) => (
              <button
                key={x.slug}
                onClick={() => go(i)}
                aria-label={`Show ${x.name}`}
                aria-current={i === active}
                className={`relative my-1 size-14 shrink-0 overflow-hidden rounded-xl bg-[#eceef3] ring-2 transition-all duration-500 first:ml-4 last:mr-4 sm:size-16 ${
                  i === active ? "scale-105 ring-red shadow-[0_12px_24px_-14px_rgba(225,35,43,0.7)]" : "opacity-55 ring-transparent hover:opacity-100"
                }`}
              >
                <Image src={img.products[x.slug]} alt="" fill sizes="64px" className="scale-[1.25] object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ── product stage (swipe on phones) ── */}
        <motion.div
          className="relative order-1 mx-auto aspect-square w-[min(76vw,400px)] touch-pan-y lg:order-2 lg:w-[min(40vw,560px)]"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(active + 1, 1);
            else if (info.offset.x > 60) go(active - 1, -1);
          }}
        >
          {/* slowly orbiting ring */}
          <motion.div
            className="absolute -inset-[6%] rounded-full border border-dashed border-navy/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red shadow-[0_0_0_6px_rgba(225,35,43,0.15)]" />
          </motion.div>
          {/* studio disc */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_35%,#ffffff_0%,#eef0f6_55%,#e2e6f0_100%)] shadow-[0_50px_90px_-40px_rgba(25,28,104,0.55)] ring-[10px] ring-white" />
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.div key={p.slug} custom={dir} variants={photo} initial="enter" animate="show" exit="leave" className="absolute inset-0">
                <Image
                  src={img.products[p.slug]}
                  alt={p.name}
                  fill
                  draggable={false}
                  sizes="(min-width:1024px) 40vw, 76vw"
                  className="pointer-events-none scale-[1.12] select-none object-cover"
                  priority={active === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {/* next product peek */}
          <AnimatePresence mode="popLayout">
            <motion.button
              key={nextP.slug}
              onClick={() => go(active + 1, 1)}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.5, ease }}
              aria-label={`Next: ${nextP.name}`}
              className="absolute -bottom-[2%] -right-[2%] hidden size-[24%] overflow-hidden rounded-full bg-[#eceef3] ring-[6px] ring-white shadow-[0_20px_40px_-20px_rgba(25,28,104,0.6)] lg:block"
            >
              <Image src={img.products[nextP.slug]} alt="" fill sizes="160px" className="scale-[1.2] object-cover" />
              <span className="absolute inset-x-0 bottom-[14%] text-center text-[0.62rem] font-semibold uppercase tracking-widest text-navy/70">Next</span>
            </motion.button>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

const line = {
  enter: (d: number) => ({ opacity: 0, y: 24 * d, filter: "blur(6px)" }),
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
  leave: { opacity: 0 },
};

const photo = {
  enter: (d: number) => ({ opacity: 0, scale: 0.7, rotate: -14 * d, x: 80 * d, filter: "blur(12px)" }),
  show: { opacity: 1, scale: 1, rotate: 0, x: 0, filter: "blur(0px)", transition: { duration: 0.85, ease } },
  leave: (d: number) => ({ opacity: 0, scale: 1.12, rotate: 10 * d, x: -70 * d, filter: "blur(10px)", transition: { duration: 0.5, ease } }),
};
