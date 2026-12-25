import {
  BadgeCheck,
  Building2,
  Cog,
  Expand,
  Factory,
  Flame,
  Globe,
  Layers,
  Rocket,
  Scissors,
  Ship,
  Store,
  UserRound,
  Warehouse,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import JourneyNav from "@/components/JourneyNav";
import { chapters, highlights, type Chapter } from "@/lib/story";
import { initials } from "@/lib/team";

const card = "rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.5)] ring-1 ring-black/5";

const icons: Record<string, LucideIcon> = {
  "1967": Store,
  "1985": Warehouse,
  "1990": Layers,
  "1997": Cog,
  "2004": Factory,
  "2010": UserRound,
  "2011": Scissors,
  "2014": Ship,
  "2016": Building2,
  "2018": Zap,
  "2020": Globe,
  "2023": BadgeCheck,
  "2024": Expand,
  "2026": Flame,
  Next: Rocket,
};

/** One chapter: title and person on the left (stays in view on computers), milestones on the right along a line that fills as you scroll. */
function ChapterBlock({ c }: { c: Chapter }) {
  const next = !!c.upcoming;
  return (
    <div id={c.id} className="grid scroll-mt-[9.5rem] gap-8 lg:grid-cols-[minmax(0,23rem)_1fr] lg:gap-16">
      <div data-sticky className="relative lg:sticky lg:top-[10.5rem] lg:self-start">
        {/* large faint chapter number */}
        <span
          aria-hidden
          className="pointer-events-none absolute -left-2 -top-10 select-none font-display text-[7.5rem] font-bold leading-none tracking-[-0.06em] text-navy/[0.05] sm:text-[9rem]"
        >
          {c.no}
        </span>
        <Reveal className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-red font-display text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(225,35,43,0.8)]">
              {c.no}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-red sm:text-sm">{c.era}</span>
          </div>
          <h3 className="mt-4 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.4rem]">
            {c.title}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{c.intro}</p>
          {c.person && (
            <div className="mt-6 max-w-md rounded-2xl bg-surface p-5 ring-1 ring-black/5">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-gradient-to-br from-red to-navy p-[2px]">
                  <span className="grid size-11 place-items-center rounded-full bg-navy-deep font-display text-sm font-semibold text-white">
                    {initials(c.person.name)}
                  </span>
                </span>
                <span>
                  <span className="block font-semibold text-ink">{c.person.name}</span>
                  <span className="block text-xs text-muted">{c.person.note}</span>
                </span>
              </div>
              <p className="mt-4 border-t border-line pt-4 text-[0.95rem] leading-relaxed text-ink/75">{c.person.story}</p>
            </div>
          )}
        </Reveal>
      </div>

      <div className="journey-rail relative pl-10">
        <span aria-hidden className="absolute bottom-6 left-[11px] top-6 w-[2px] rounded-full bg-line" />
        {!next && (
          <span aria-hidden className="journey-fill absolute bottom-6 left-[11px] top-6 w-[2px] rounded-full bg-gradient-to-b from-red to-navy" />
        )}
        <ol className="space-y-4 sm:space-y-5">
          {c.milestones.map((m, i) => {
            const Icon = icons[m.year] ?? Rocket;
            return (
              <li key={m.year + m.title} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-10 top-8 grid size-6 place-items-center rounded-full bg-white ${
                    next ? "border-2 border-dashed border-navy/40" : "ring-2 ring-line"
                  }`}
                >
                  {next ? (
                    <span className="journey-pulse size-2 rounded-full bg-navy/50" />
                  ) : (
                    <span className="journey-dot size-2.5 rounded-full bg-red shadow-[0_0_0_4px_rgba(225,35,43,0.15)]" />
                  )}
                </span>
                <Reveal x={36} y={10} delay={Math.min(i, 3) * 0.07}>
                  <article
                    className={`group relative overflow-hidden p-6 transition-transform duration-500 ease-out hover:-translate-y-1 sm:p-7 ${
                      next ? "rounded-2xl border-2 border-dashed border-navy/20 bg-surface" : card
                    }`}
                  >
                    {!next && (
                      <span
                        aria-hidden
                        className="absolute inset-y-5 left-0 w-1 origin-center scale-y-0 rounded-r-full bg-red transition-transform duration-500 ease-out group-hover:scale-y-100"
                      />
                    )}
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`grid size-12 shrink-0 place-items-center rounded-2xl ring-1 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-6 group-hover:scale-110 ${
                          next ? "bg-white text-navy/70 ring-navy/15" : "bg-red/[0.06] text-red ring-red/10"
                        }`}
                      >
                        <Icon className="size-6" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <span
                            className={`font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.4rem] ${
                              next ? "text-navy/60" : "bg-gradient-to-br from-red to-navy bg-clip-text text-transparent"
                            }`}
                          >
                            {m.year}
                          </span>
                          <h4 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{m.title}</h4>
                        </div>
                        <p className="mt-3 leading-relaxed text-muted">{m.text}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/** About page: the Selmex story, chapter by chapter */
export default function Journey() {
  return (
    <section id="journey" className="later [--hd:3850px] [--hm:6700px] relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-journey-start>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Our journey</Eyebrow>
          <H2>Three generations. One growing business.</H2>
          <Reveal>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              From a trading firm established in 1967 to a modern tape manufacturing facility in Bahadurgarh, Haryana.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.small} delay={i * 0.06} className="h-full">
              <div className="relative h-full overflow-hidden rounded-2xl bg-surface px-4 py-6 text-center ring-1 ring-black/5">
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-red to-navy" />
                <div className="font-display text-4xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl">{h.big}</div>
                <div className="mt-2 text-sm text-muted">{h.small}</div>
              </div>
            </Reveal>
          ))}
        </div>

        </div>

        <div className="mt-14">
          <JourneyNav chapters={chapters.map(({ id, no, title }) => ({ id, no, title }))} />
          <div className="mt-10 space-y-20 lg:mt-14 lg:space-y-28">
            {chapters.map((c) => (
              <ChapterBlock key={c.id} c={c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
