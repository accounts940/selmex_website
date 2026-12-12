"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Factory, Globe2, ShieldCheck } from "lucide-react";
import { categories, stats } from "@/lib/content";
import { img } from "@/lib/images";
import { ease } from "@/components/Reveal";
import Counter from "@/components/Counter";
import Icon from "@/components/Icon";

const line1 = ["Packaging", "tapes", "engineered", "for"];
const line2 = ["industry,", "trade"];
const line3 = ["and", "export."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  // gentle mouse parallax for the glass panel
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [10, -10]), { stiffness: 40, damping: 20 });
  const py = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 40, damping: 20 });

  let w = 0;
  const word = (t: string, red = false) => {
    const i = w++;
    return (
      <span key={t + i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
        <motion.span
          className={`inline-block ${red ? "bg-gradient-to-r from-[#ff5a60] to-red bg-clip-text text-transparent" : ""}`}
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease, delay: 0.25 + i * 0.06 }}
        >
          {t}
        </motion.span>
        {" "}
      </span>
    );
  };

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative isolate overflow-clip bg-navy-ink pb-10 pt-40 text-white sm:pt-48"
    >
      {/* photo */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-30">
        <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.8, ease }} className="relative size-full">
          <Image src={img.hero} alt="Packaging warehouse" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      {/* logo-blue tint + colour glows */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-navy-ink via-navy-deep/90 to-navy/40" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-navy-ink to-transparent" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.4 }}
        className="absolute -left-40 bottom-0 -z-10 size-[520px] rounded-full bg-red/25 blur-[130px]"
      />
      <div className="absolute right-0 top-0 -z-10 size-[600px] rounded-full bg-blue/40 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <motion.div style={{ y: contentY, opacity: contentOpacity }}>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="glass-dark inline-flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-medium text-white/85"
          >
            <span className="rounded-full bg-red px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white">
              Manufacturer
            </span>
            BOPP Tapes & Packaging Solutions · India
          </motion.div>

          <h1 className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-6xl lg:text-[4.2rem]">
            {line1.map((t) => word(t))}
            <br className="hidden sm:block" />
            {line2.map((t) => word(t, true))}
            {line3.map((t) => word(t))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
          >
            Selmex Industries manufactures BOPP packaging tapes, custom printed tapes, special tapes and complete
            packaging solutions at our plant in Bahadurgarh, Haryana — supplying manufacturers, traders and
            international buyers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.95 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link
              href="#quote"
              className="btn-shine group inline-flex items-center gap-2 rounded-md bg-red px-7 py-3.5 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(225,35,43,0.9)] transition-colors hover:bg-red-deep"
            >
              Request a Quote
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#products"
              className="glass-dark inline-flex items-center rounded-md px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              View Products
            </Link>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.1 } } }}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/75"
          >
            {[
              { I: Factory, t: "Own manufacturing plant" },
              { I: ShieldCheck, t: "Batch-wise quality checks" },
              { I: Globe2, t: "Export-ready supply" },
            ].map(({ I, t }) => (
              <motion.li key={t} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }} className="flex items-center gap-2">
                <I className="size-4 text-red" /> {t}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* glass product-range panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.6 }}
          style={{ x: px, y: py }}
          className="hidden lg:block"
        >
          <div className="glass-dark rounded-2xl p-6" style={{ animation: "drift 8s ease-in-out infinite" }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Product range</span>
              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-green-400/70" />
                  <span className="relative size-2 rounded-full bg-green-400" />
                </span>
                In production
              </span>
            </div>
            <ul className="mt-5 space-y-1.5">
              {categories.slice(0, 5).map((c, i) => (
                <motion.li
                  key={c.title}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease, delay: 0.9 + i * 0.08 }}
                >
                  <Link
                    href="/products"
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/10"
                  >
                    <span className="grid size-9 place-items-center rounded-md bg-white/10 text-white transition-colors group-hover:bg-red">
                      <Icon name={c.icon} className="size-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="flex-1 text-[0.95rem] font-medium">{c.title}</span>
                    <ArrowUpRight className="size-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-5 rounded-lg bg-gradient-to-r from-red/90 to-red-deep/90 px-4 py-3.5 text-sm">
              <div className="font-semibold">Bulk & private-label orders</div>
              <div className="text-white/80">Factory-direct pricing from Bahadurgarh</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* glass stats strip */}
      <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.1 }}
          className="glass-dark grid grid-cols-2 rounded-2xl lg:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-6 py-6 sm:px-8 ${i % 2 === 0 ? "border-r border-white/10" : ""} ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""} ${
                i === 1 ? "lg:border-r" : ""
              }`}
            >
              <div className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                <Counter value={s.value} plain={"plain" in s && s.plain} />
                <span className="text-red">{s.suffix}</span>
              </div>
              <div className="mt-1 text-sm text-white/65">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
