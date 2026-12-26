import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Factory, Globe2, ShieldCheck } from "lucide-react";
import { categories, categoryHref, stats } from "@/lib/content";
import { img } from "@/lib/images";
import Counter from "@/components/Counter";
import HeroFloat from "@/components/home/HeroFloat";
import Icon from "@/components/Icon";

const line1 = ["Packaging", "tapes", "engineered", "for"];
const line2 = ["industry,", "trade"];
const line3 = ["and", "export."];

/** entrance settings for .rv-now (globals.css): x / y = where it comes from, t = length, d = delay */
const from = (x: number, y: number, t: number, d: number) =>
  ({ "--rx": `${x}px`, "--ry": `${y}px`, "--rt": `${t}s`, "--rd": `${d.toFixed(2)}s` }) as CSSProperties;

/** Entrance effects are plain CSS, so they start with the first picture on screen instead of waiting for scripts. */
export default function Hero() {
  let w = 0;
  const word = (t: string, red = false) => {
    const i = w++;
    return (
      <span key={t + i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
        <span
          className={`hero-word inline-block ${red ? "bg-gradient-to-r from-[#ff5a60] to-red bg-clip-text text-transparent" : ""}`}
          style={{ animationDelay: `${(0.1 + i * 0.05).toFixed(2)}s` }}
        >
          {t}
        </span>
        {" "}
      </span>
    );
  };

  return (
    <section className="relative isolate overflow-clip bg-navy-ink pb-10 pt-40 text-white sm:pt-48">
      {/* photo */}
      <div className="parallax-bg absolute inset-0 -z-30">
        <div className="hero-photo relative size-full">
          <Image src={img.hero} alt="Packaging warehouse" fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>
      {/* logo-blue tint + colour glows */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-navy-ink via-navy-deep/90 to-navy/40" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-navy-ink to-transparent" />
      <div className="hero-glow absolute -left-40 bottom-0 -z-10 size-[520px] glow text-red/25" />
      <div className="absolute right-0 top-0 -z-10 size-[600px] glow text-blue/40" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="parallax-text">
          <div
            style={from(-16, 0, 0.8, 0.1)}
            className="rv-now glass-dark inline-flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-medium text-white/85"
          >
            <span className="rounded-full bg-red px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white">
              Manufacturer
            </span>
            BOPP Tapes & Packaging Solutions · India
          </div>

          <h1 className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-6xl lg:text-[4.2rem]">
            {line1.map((t) => word(t))}
            <br className="hidden sm:block" />
            {line2.map((t) => word(t, true))}
            {line3.map((t) => word(t))}
          </h1>

          <p
            style={from(0, 16, 0.9, 0.45)}
            className="rv-now mt-6 max-w-xl text-lg leading-relaxed text-white/75"
          >
            Selmex Industries manufactures BOPP packaging tapes, custom printed tapes, special tapes and complete
            packaging solutions at our plant in Bahadurgarh, Haryana — supplying manufacturers, traders and
            international buyers.
          </p>

          <div
            style={from(0, 16, 0.9, 0.55)}
            className="rv-now mt-10 flex flex-wrap gap-3"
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
          </div>

          <ul
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/75"
          >
            {[
              { I: Factory, t: "Own manufacturing plant" },
              { I: ShieldCheck, t: "Batch-wise quality checks" },
              { I: Globe2, t: "Export-ready supply" },
            ].map(({ I, t }, i) => (
              <li key={t} style={{ "--rd": `${(0.65 + i * 0.1).toFixed(2)}s` } as CSSProperties} className="hero-point flex items-center gap-2">
                <I className="size-4 text-red" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* glass product-range panel */}
        <HeroFloat className="hidden lg:block">
          <div className="rv-now" style={from(40, 0, 0.9, 0.35)}>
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
                <li key={c.title} className="rv-now" style={from(16, 0, 0.7, 0.5 + i * 0.06)}>
                  <Link
                    href={categoryHref(c.title)}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/10"
                  >
                    <span className="grid size-9 place-items-center rounded-md bg-white/10 text-white transition-colors group-hover:bg-red">
                      <Icon name={c.icon} className="size-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="flex-1 text-[0.95rem] font-medium">{c.title}</span>
                    <ArrowUpRight className="size-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-lg bg-gradient-to-r from-red/90 to-red-deep/90 px-4 py-3.5 text-sm">
              <div className="font-semibold">Bulk & private-label orders</div>
              <div className="text-white/80">Factory-direct pricing from Bahadurgarh</div>
            </div>
          </div>
          </div>
        </HeroFloat>
      </div>

      {/* glass stats strip */}
      <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div
          style={from(0, 30, 0.8, 0.65)}
          className="rv-now glass-dark grid grid-cols-2 rounded-2xl lg:grid-cols-4"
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
        </div>
      </div>
    </section>
  );
}
