"use client";

import Link from "next/link";
import Image from "next/image";
import { memo, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Factory, FileDown, Ruler } from "lucide-react";
import { catalogueUrl, featuredProducts, type Product } from "@/lib/content";
import { sectors } from "@/lib/sectors";
import { img } from "@/lib/images";
import { EASE, reducedMotion } from "@/lib/motion";
import { reveal } from "@/lib/reveal";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import GlidePill, { type PillTrack } from "@/components/GlidePill";

type Box = { left: number; top: number; width: number; height: number };

type Props = {
  items?: Product[];
  eyebrow?: string;
  title?: string;
  /** full catalogue: 4 columns on wide screens */
  dense?: boolean;
  /** show a "By industry" filter */
  industryFilter?: boolean;
  /** far below the top of the page: prepared a moment after the page opens (LaterSections.tsx) */
  later?: boolean;
};

export default function FeaturedProducts({
  items = featuredProducts,
  eyebrow = "Featured products",
  title = "Best-selling tapes for packaging, construction and HVAC.",
  dense = false,
  industryFilter = false,
  later = false,
}: Props) {
  const tabs = ["All", ...Array.from(new Set(items.map((p) => p.category)))];
  const [tab, setTab] = useState("All");
  const [sector, setSector] = useState("");
  const pill = useRef<PillTrack>(null);

  const matching = (t: string, sec: string) => {
    const inSector = sec ? new Set(sectors.find((s) => s.slug === sec)?.items.map((i) => i.slug)) : null;
    return items.filter((p) => (t === "All" || p.category === t) && (!inSector || inSector.has(p.slug)));
  };
  const list = matching(tab, sector);

  // Changing the filter: cards that stay glide to their new place, cards that go fade out where they were.
  const grid = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, Box> | null>(null);
  const glides = useRef(new Map<HTMLElement, Animation>());
  const [gone, setGone] = useState<Map<string, Box>>(new Map());

  const filter = (t: string, sec: string) => {
    if (t === tab && sec === sector) return;
    const box = grid.current?.getBoundingClientRect();
    if (box) {
      const now = new Map<string, Box>();
      for (const el of grid.current!.querySelectorAll<HTMLElement>(":scope > [data-in]:not(.card-out):not(.hidden)")) {
        const r = el.getBoundingClientRect();
        now.set(el.dataset.slug!, { left: r.left - box.left, top: r.top - box.top, width: r.width, height: r.height });
      }
      before.current = now;
      const stay = new Set(matching(t, sec).flatMap((p) => [p.slug, `#${p.category}`]));
      setGone(new Map([...now].filter(([slug]) => !stay.has(slug))));
    }
    setTab(t);
    setSector(sec);
  };

  useLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    const root = grid.current;
    if (!from || !root) return;
    // cards that come back fade in again, like new ones
    for (const el of root.children) {
      if (el.classList.contains("hidden") || from.has((el as HTMLElement).dataset.slug!)) continue;
      el.removeAttribute("data-in");
      reveal.watch(el);
    }
    if (reducedMotion()) return;
    glides.current.forEach((a) => a.cancel());
    glides.current.clear();
    const box = root.getBoundingClientRect();
    const cards = [...root.querySelectorAll<HTMLElement>(":scope > [data-in]:not(.card-out):not(.hidden)")];
    // read every place first, then move: the page is measured only once
    const to = cards.map((el) => el.getBoundingClientRect());
    cards.forEach((el, i) => {
      const old = from.get(el.dataset.slug!);
      if (!old) return;
      const x = old.left - (to[i].left - box.left);
      const y = old.top - (to[i].top - box.top);
      if (Math.abs(x) < 1 && Math.abs(y) < 1) return;
      const a = el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "translate(0px, 0px)" }], {
        duration: 600,
        delay: (i % 3) * 60,
        easing: EASE,
        fill: "backwards",
      });
      glides.current.set(el, a);
      a.onfinish = () => glides.current.delete(el);
    });
  }, [tab, sector]);

  useEffect(() => {
    if (!gone.size) return;
    const t = setTimeout(() => setGone(new Map()), 250);
    return () => clearTimeout(t);
  }, [gone]);

  const pick = (t: string) => {
    filter(t, sector);
    // drop ?category= so the same category link works again later
    if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
  };
  // the same function on every render, so an address is only followed when it really changes
  const latest = useRef(filter);
  latest.current = filter;
  const sectorNow = useRef(sector);
  sectorNow.current = sector;
  const fromUrl = useCallback((t: string) => latest.current(t, sectorNow.current), []);

  return (
    <section
      id="products"
      className={`relative overflow-clip bg-surface py-24 lg:py-32 ${later ? "later" : ""}`}
      style={later ? ({ "--hd": `${564 + 510 * Math.ceil(items.length / 3)}px`, "--hm": `${757 + 237 * Math.ceil(items.length / 2)}px` } as CSSProperties) : undefined}
    >
      <Suspense>
        <CategoryFromUrl tabs={tabs} onPick={fromUrl} />
      </Suspense>
      {/* soft brand glows */}
      <div className="pointer-events-none absolute -left-40 top-20 size-[480px] glow text-blue/10" />
      <div className="pointer-events-none absolute -right-40 bottom-10 size-[480px] glow text-red/10" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <H2>{title}</H2>
          </div>

          {/* filter tabs */}
          <Reveal delay={0.1} className="min-w-0">
            <div className="glass-light flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:inline-flex sm:flex-wrap gap-1 rounded-xl p-1.5 shadow-[0_10px_30px_-20px_rgba(25,28,104,0.5)]">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => pick(t)}
                  className={`relative shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    tab === t ? "text-white" : "text-navy hover:text-red"
                  }`}
                >
                  {tab === t && <GlidePill track={pill} />}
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
                onChange={(e) => filter(tab, e.target.value)}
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

        <div ref={grid} className={`relative mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-6 lg:grid-cols-3 ${dense ? "xl:grid-cols-4" : ""}`}>
          {items.flatMap((p, n) => {
            const i = list.indexOf(p);
            const out = i < 0 ? gone.get(p.slug) : undefined;
            // cards that do not match stay in the page, hidden: showing them again is instant
            const hidden = i < 0 && !out;
            const card = (
              <div
                key={p.slug}
                data-slug={p.slug}
                data-rv="40"
                className={hidden ? "rv hidden" : out ? "rv card-out" : !later && i > 7 ? "rv later [--hd:357px] [--hm:225px]" : "rv"}
                style={out ? { position: "absolute", ...out } : ({ "--ry": "32px", "--rt": ".6s", "--rd": `${(i % 3) * 0.06}s` } as CSSProperties)}
              >
                <ProductCard p={p} index={items.indexOf(p) + 1} dense={dense} />
              </div>
            );
            // full list: a heading above the first product of each group; it moves and fades like the cards
            if (!dense || items[n - 1]?.category === p.category) return card;
            const id = `#${p.category}`;
            const size = list.filter((x) => x.category === p.category).length;
            const goes = size ? undefined : gone.get(id);
            const count = size || items.filter((x) => x.category === p.category).length;
            return [
              <div
                key={id}
                data-slug={id}
                data-rv="40"
                className={`rv col-span-full items-center gap-4 ${list[0]?.category === p.category ? "" : "pt-8 sm:pt-10"} ${size ? "flex" : goes ? "card-out flex" : "hidden"}`}
                style={goes ? { position: "absolute", ...goes } : ({ "--ry": "20px", "--rt": ".6s" } as CSSProperties)}
              >
                <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-navy-ink sm:text-2xl">{p.category}</h3>
                <span className="h-px flex-1 bg-gradient-to-r from-navy/25 to-transparent" />
                <span className="shrink-0 text-sm font-medium text-muted">{count === 1 ? "1 product" : `${count} products`}</span>
              </div>,
              card,
            ];
          })}
        </div>

        {/* custom spec banner */}
        <Reveal delay={0.1} className="mt-10">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-deep via-navy to-navy-deep px-7 py-8 text-white sm:px-10">
            <div className="absolute -right-10 -top-16 size-56 glow text-red/40" />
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

/** Opens the category named in the address, e.g. /products?category=Packaging%20Tapes */
function CategoryFromUrl({ tabs, onPick }: { tabs: string[]; onPick: (t: string) => void }) {
  const wanted = useSearchParams().get("category");
  const ok = wanted !== null && tabs.includes(wanted);
  useEffect(() => {
    if (ok) onPick(wanted);
  }, [ok, wanted, onPick]);
  return null;
}

/** memo: a card is drawn once and not again when the filter changes */
const ProductCard = memo(function ProductCard({ p, index, dense }: { p: Product; index: number; dense: boolean }) {
  const studio = p.fit === "studio";
  const glass = studio ? "glass-cream text-navy-ink" : "glass-dark text-white";

  return (
    <div className="group/card relative">
      {/* deeper shadow on hover: fades in, so nothing is repainted */}
      <span aria-hidden className="absolute inset-0 rounded-2xl opacity-0 shadow-[0_40px_80px_-32px_rgba(25,28,104,0.6)] transition-opacity duration-500 group-hover/card:opacity-100" />
    <article
      className={`tilt-card group relative aspect-[3/4] overflow-hidden sm:aspect-[4/5] rounded-2xl ${studio ? "bg-[#eef0f6]" : "bg-navy-deep"} shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5`}
    >
      {studio ? (
        <>
          {/* cool studio backdrop matching the photo's own background + soft brand light for the glass to catch */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_30%,#f7f8fc_0%,#eef0f6_55%,#e3e7f1_100%)]" />
          <div className="absolute -bottom-12 -left-10 size-24 glow sm:-bottom-16 sm:size-56 text-blue/25 transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-6" />
          <div className="absolute -bottom-14 -right-10 size-24 glow sm:-bottom-20 sm:-right-12 sm:size-52 text-red/20 transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-6" />
          <div className="absolute inset-x-2 top-5 bottom-[4.6rem] sm:inset-x-3 sm:top-11 sm:bottom-[5.5rem] transition-transform duration-[1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-3 group-hover:scale-[1.06] lg:group-hover:-translate-y-10">
            {/* square frame so the soft edge fade follows the photo, not the card; "sizes" = how large it really is shown */}
            <div className="relative mx-auto aspect-square h-full max-w-full [mask-image:radial-gradient(closest-side,#000_80%,transparent_100%)]">
              <Image
                src={img.products[p.slug]}
                alt={p.name}
                fill
                sizes={dense ? "(min-width:1024px) 264px, (min-width:640px) 45vw, 34vw" : "(min-width:1024px) 376px, (min-width:640px) 45vw, 34vw"}
                className="object-cover"
              />
            </div>
          </div>
        </>
      ) : p.fit === "cut" ? (
        <>
          {/* studio backdrop in logo blue with a soft key light */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#3b3fb0_0%,#2e3192_35%,#191c68_70%,#10124a_100%)]" />
          <div className="absolute left-1/2 top-[38%] size-[70%] -translate-x-1/2 -translate-y-1/2 glow text-white/20 transition-all duration-700 group-hover:text-white/30" />
          <div className="absolute -right-16 -top-16 size-48 glow text-red/25 transition-opacity duration-700 group-hover:opacity-80" />
          {/* floor reflection */}
          <div className="absolute inset-x-[18%] bottom-[22%] h-6 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.35),transparent)]" />
          <div className="absolute inset-x-2 top-5 bottom-[4.6rem] sm:inset-x-3 sm:top-11 sm:bottom-[5.5rem] transition-transform duration-[1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-3 group-hover:scale-[1.06] lg:group-hover:-translate-y-10">
            <Image
              src={img.products[p.slug]}
              alt={p.name}
              fill
              sizes="(min-width:1024px) 30vw, 45vw"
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
            sizes="(min-width:1024px) 33vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
          />
          {/* brand-blue gradient for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-ink via-navy-deep/45 to-navy-deep/5 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        </>
      )}
      {/* cursor spotlight */}
      <span aria-hidden className="tilt-light" />

      {/* whole card opens the product page */}
      <Link href={`/products/${p.slug}`} aria-label={`${p.name} — details`} className="absolute inset-0 z-[1]" />

      {/* top row */}
      <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2 whitespace-nowrap sm:inset-x-4 sm:top-4">
        <div className="flex flex-col items-start gap-1.5">
          <span className={`${studio ? "glass-cream text-navy" : "glass-dark text-white"} relative hidden rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider sm:block`}>
            {p.category}
          </span>
          {p.badge && (
            <span className="rounded-full bg-red px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-white shadow-lg sm:px-3 sm:py-1 sm:text-[0.68rem]">
              {p.badge}
            </span>
          )}
        </div>
        <span className={`hidden font-display text-sm font-semibold sm:block ${studio ? "text-navy/50" : "text-white/60"}`}>{String(index).padStart(2, "0")}</span>
      </div>

      {/* glass name bar; on computers it cross-fades into the details (opacity + movement only, so it stays smooth) */}
      <div className={`card-bar ${glass} pointer-events-none absolute inset-x-2 bottom-2 z-[2] flex items-center justify-between gap-3 rounded-xl p-3 sm:inset-x-3 sm:bottom-3 sm:p-5`}>
        <h3 className="font-display text-[0.92rem] font-semibold leading-snug sm:text-xl">{p.name}</h3>
        <span className={`hidden size-9 shrink-0 place-items-center rounded-full sm:grid ${studio ? "bg-navy/10 text-navy" : "bg-white/15"}`}>
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className={`card-info ${glass} pointer-events-none absolute inset-x-3 bottom-3 z-[2] hidden rounded-xl p-5 lg:block ${dense ? "xl:p-4" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <div aria-hidden className={`font-display text-xl font-semibold ${dense ? "xl:text-lg xl:leading-snug" : ""}`}>{p.name}</div>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-red text-white">
            <ArrowRight className="size-4" />
          </span>
        </div>
        <p className={`mt-2 text-sm leading-relaxed ${dense ? "xl:line-clamp-2" : ""} ${studio ? "text-ink/70" : "text-white/75"}`}>{p.blurb}</p>
        <div className={`mt-4 flex flex-wrap gap-1.5 ${dense ? "xl:hidden" : ""}`}>
          {p.specs.map((s) => (
            <span
              key={s}
              className={`rounded-md border px-2.5 py-1 text-xs ${studio ? "border-navy/15 bg-white/55 text-navy" : "border-white/20 bg-white/10 text-white/90"}`}
            >
              {s}
            </span>
          ))}
        </div>
        <div className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 ${dense ? "xl:mt-3 xl:gap-x-4" : ""}`}>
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
      {/* red accent line */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-red to-blue transition-transform duration-700 group-hover:scale-x-100" />
    </article>
    </div>
  );
});
