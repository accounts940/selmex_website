"use client";

import Link from "next/link";
import Image from "next/image";
import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "@/lib/content";
import { img } from "@/lib/images";
import { EASE, reducedMotion, spring } from "@/lib/motion";
import useInView from "@/lib/useInView";

/** seconds each product stays in the spotlight */
const SLIDE = 2.5;

/** rendered width of the big photo */
const STAGE = "(min-width:1024px) 40vw, 76vw";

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
  "kapton-tape": "#e0964a",
  "blue-holding-tape": "#5aa9e6",
  "brown-masking-tape": "#d6a878",
  "black-neoprene-foam-tape": "#7d8494",
  "white-eva-foam-tape": "#d5dbea",
  "deer-foam-tape": "#f3c84a",
  "drywall-tape": "#b9c3e8",
};

/** one product's turn on the stage; dir: 1 = comes in from the right, -1 = from the left */
type Turn = { id: number; i: number; dir: number };

/**
 * Auto-playing product spotlight: every product in the range takes its turn on the stage.
 * Changes every SLIDE seconds while on screen; arrows, thumbnails and swipe also work.
 */
export default function ProductShowcase() {
  const items = products;
  const n = items.length;
  const ref = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  // the last turn is on stage; earlier ones are still on their way out
  const [turns, setTurns] = useState<Turn[]>([{ id: 0, i: 0, dir: 1 }]);
  const turn = turns[turns.length - 1];
  const active = turn.i;
  const dir = turn.dir;
  // keeps changing on its own; only waits while the section is off-screen
  const running = inView;

  const go = useCallback(
    (i: number, d?: number) =>
      setTurns((all) => {
        const cur = all[all.length - 1];
        const next = (i + n) % n;
        if (next === cur.i) return all;
        return [...all.slice(-3), { id: cur.id + 1, i: next, dir: d ?? (next > cur.i ? 1 : -1) }];
      }),
    [n],
  );
  useEffect(() => {
    if (turns.length < 2) return;
    const t = setTimeout(() => setTurns((all) => all.slice(-1)), 520);
    return () => clearTimeout(t);
  }, [turns]);

  // text: the old one fades out first, then the new one comes in line by line
  const text = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState({ i: 0, turn: 0 });
  const swap = useRef(0);
  const newest = useRef(shown);
  newest.current = { i: active, turn: turn.id };
  useEffect(() => {
    const el = text.current;
    if (shown.turn === turn.id || swap.current || !el) return;
    if (!reducedMotion()) {
      const now = +getComputedStyle(el).opacity;
      el.animate([1, 0.38, 0.14, 0.02, 0].map((o) => ({ opacity: o * now })), { duration: 200, fill: "forwards" });
    }
    swap.current = window.setTimeout(() => {
      swap.current = 0;
      setShown(newest.current);
    }, 300);
  }, [shown, turn.id]);
  useEffect(() => () => clearTimeout(swap.current), []);

  const stage = useRef<HTMLDivElement>(null);
  const drag = useSwipe(stage, (d) => go(active + d, d));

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

  const p = items[shown.i];
  const nextP = items[(active + 1) % n];
  const color = accent[items[active].slug] ?? "#8ea6ff";

  return (
    <section
      ref={ref}
      aria-label="Featured products"
      aria-roledescription="carousel"
      className="later [--hd:784px] [--hm:916px] relative overflow-hidden bg-surface py-20 lg:py-28"
    >
      {/* colour wash that follows the active product */}
      <Wash color={color} />
      <div className="pointer-events-none absolute -left-40 top-24 size-[460px] glow text-blue/10" />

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
              <div key={shown.turn} ref={text} className={shown.turn ? "spot-text" : undefined} style={{ "--sy": `${22 * dir}px` } as CSSProperties}>
                <div className="text-sm font-semibold uppercase tracking-wider text-navy/55">
                  {p.category}
                  {p.badge && <span className="ml-3 rounded-full bg-red px-2.5 py-0.5 text-[0.68rem] text-white">{p.badge}</span>}
                </div>
                <h2
                  className="mt-2 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.02em] text-navy-ink sm:mt-3 sm:text-5xl lg:text-[3.4rem] text-balance"
                >
                  {p.name}
                </h2>
                <p
                  className="mt-3 line-clamp-2 max-w-lg text-[0.95rem] leading-relaxed text-muted sm:mt-4 sm:line-clamp-3 sm:text-base lg:text-lg"
                >
                  {p.blurb}
                </p>
                <div className="mt-5 hidden flex-wrap gap-2 sm:flex">
                  {p.specs.map((s) => (
                    <span key={s} className="rounded-md border border-navy/15 bg-white/85 px-3 py-1.5 text-sm text-navy">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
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
                </div>
              </div>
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
          </div>

          {/* thumbnail strip — every product */}
          <div
            ref={strip}
            className="mt-5 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
          >
            {items.map((x, i) => (
              <Thumb key={x.slug} i={i} slug={x.slug} name={x.name} on={i === active} go={go} />
            ))}
          </div>
        </div>

        {/* ── product stage (swipe on phones) ── */}
        <div
          ref={stage}
          draggable={false}
          onPointerDown={drag}
          className="relative order-1 mx-auto aspect-square w-[min(76vw,400px)] touch-pan-y select-none lg:order-2 lg:w-[min(40vw,560px)]"
        >
          {/* slowly orbiting ring */}
          <div
            className="absolute -inset-[6%] rounded-full border border-dashed border-navy/20"
            style={{ animation: "orbit 60s linear infinite", animationPlayState: running ? "running" : "paused" }}
          >
            <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red shadow-[0_0_0_6px_rgba(225,35,43,0.15)]" />
          </div>
          {/* studio disc */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_35%,#ffffff_0%,#eef0f6_55%,#e2e6f0_100%)] shadow-[0_50px_90px_-40px_rgba(25,28,104,0.55)] ring-[10px] ring-white" />
          <div className="absolute inset-0 overflow-hidden rounded-full">
            {/* loads the next photo early so it is ready when its turn comes */}
            {inView && (
              <Image key={nextP.slug} src={img.products[nextP.slug]} alt="" fill loading="eager" sizes={STAGE} className="pointer-events-none opacity-0" />
            )}
            {turns.map((t) => (
              <Photo key={t.id} slug={items[t.i].slug} name={items[t.i].name} first={t.id === 0} dir={t === turn ? t.dir : dir} out={t !== turn} />
            ))}
          </div>
          {/* next product peek */}
          {turns.map((t) => (
            <Peek key={t.id} p={items[(t.i + 1) % n]} first={t.id === 0} out={t !== turn} onClick={() => go(active + 1, 1)} />
          ))}
        </div>
      </div>
    </section>
  );
}

const Thumb = memo(function Thumb({ i, slug, name, on, go }: { i: number; slug: string; name: string; on: boolean; go: (i: number) => void }) {
  return (
    <button
      onClick={() => go(i)}
      aria-label={`Show ${name}`}
      aria-current={on}
      className={`relative my-1 size-14 shrink-0 overflow-hidden rounded-xl bg-[#eceef3] ring-2 transition-[opacity,scale] duration-300 first:ml-4 last:mr-4 sm:size-16 ${
        on ? "scale-105 ring-red shadow-[0_12px_24px_-14px_rgba(225,35,43,0.7)]" : "opacity-55 ring-transparent hover:opacity-100"
      }`}
    >
      <Image src={img.products[slug]} alt="" fill sizes="80px" className="scale-[1.25] object-cover" />
    </button>
  );
});

// only opacity and transform are animated: the graphics chip handles both without redrawing the page

/** Plays `from` → resting place when the element arrives, and resting place → `to` once `out` is set. */
function useEnterLeave(ref: RefObject<HTMLElement | null>, out: boolean, first: boolean, from: string, to: string, rest: string, inMs: number, outMs: number) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    if (out) {
      const now = getComputedStyle(el); // may still be on its way in
      const start = { opacity: now.opacity, transform: now.transform === "none" ? rest : now.transform };
      el.animate([start, { opacity: 0, transform: to }], { duration: outMs, easing: EASE, fill: "forwards" });
    } else if (!first) {
      el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: rest }], { duration: inMs, easing: EASE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [out]);
}

const side = (d: number) => `translateX(${36 * d}%) rotate(${18 * d}deg) scale(0.78)`;

const Photo = memo(function Photo({ slug, name, first, dir, out }: { slug: string; name: string; first: boolean; dir: number; out: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEnterLeave(ref, out, first, side(dir), side(-dir), "translateX(0%) rotate(0deg) scale(1)", 800, 500);
  return (
    <div ref={ref} className="absolute inset-0">
      <Image
        src={img.products[slug]}
        alt={name}
        fill
        draggable={false}
        sizes={STAGE}
        className="pointer-events-none scale-[1.12] select-none object-cover"
        loading={first ? "lazy" : "eager"} // the first one is far below the top of the page: let the top load first
      />
    </div>
  );
});

function Peek({ p, first, out, onClick }: { p: (typeof products)[number]; first: boolean; out: boolean; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEnterLeave(ref, out, first, "scale(0.6)", "scale(0.6)", "scale(1)", 500, 500);
  return (
    <button
      ref={ref}
      onClick={onClick}
      aria-label={`Next: ${p.name}`}
      className="absolute -bottom-[2%] -right-[2%] hidden size-[24%] overflow-hidden rounded-full bg-[#eceef3] ring-[6px] ring-white shadow-[0_20px_40px_-20px_rgba(25,28,104,0.6)] lg:block"
    >
      <Image src={img.products[p.slug]} alt="" fill sizes="160px" className="scale-[1.2] object-cover" />
      <span className="absolute inset-x-0 bottom-[14%] text-center text-[0.62rem] font-semibold uppercase tracking-widest text-navy/70">Next</span>
    </button>
  );
}

/** Colour wash that cross-fades when the next product has another colour. */
function Wash({ color }: { color: string }) {
  const [layers, setLayers] = useState([{ id: 0, color }]);
  const top = layers[layers.length - 1];
  if (top.color !== color) setLayers([...layers.slice(-2), { id: top.id + 1, color }]);
  useEffect(() => {
    if (layers.length < 2) return;
    const t = setTimeout(() => setLayers((all) => all.slice(-1)), 820);
    return () => clearTimeout(t);
  }, [layers]);
  return layers.map((l) => (
    <div
      key={l.id}
      className={`pointer-events-none absolute inset-0 ${l !== top ? "wash-out" : l.id ? "wash-in" : ""}`}
      style={{ background: `radial-gradient(55% 65% at 72% 50%, ${l.color}3d 0%, transparent 62%)` }}
    />
  ));
}

/** Swipe or drag sideways: the stage gives a little (15%), then springs back; more than 60 px changes the product. */
function useSwipe(ref: RefObject<HTMLElement | null>, onSwipe: (d: 1 | -1) => void) {
  const latest = useRef(onSwipe);
  latest.current = onSwipe;
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);
  return useCallback(
    (down: ReactPointerEvent) => {
      const el = ref.current;
      if (!el || !down.isPrimary || down.button !== 0) return;
      stop.current();
      el.getAnimations().forEach((a) => a.cancel());
      let moved = 0;
      const pos = () => moved * 0.15;
      const move = (e: PointerEvent) => {
        if (e.pointerId !== down.pointerId) return;
        const x = e.clientX - down.clientX;
        if (!moved && Math.abs(x) < 3) return;
        moved = x;
        el.style.transform = `translateX(${pos()}px)`;
      };
      const end = (e: PointerEvent) => {
        if (e.pointerId !== down.pointerId) return;
        stop.current();
        if (!moved) return;
        if (!reducedMotion())
          el.animate(
            Array.from({ length: 21 }, (_, i) => ({ transform: `translateX(${i === 20 ? 0 : pos() * (1 - spring(i * 0.035, 200, 40))}px)` })),
            { duration: 700 },
          );
        if (moved < -60) latest.current(1);
        else if (moved > 60) latest.current(-1);
      };
      stop.current = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        el.style.transform = "";
      };
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
    },
    [ref],
  );
}
