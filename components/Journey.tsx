import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import { chapters, highlights, type Chapter } from "@/lib/story";
import { initials } from "@/lib/team";

const card = "rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.5)] ring-1 ring-black/5";

/** One chapter: title on the left (stays in view on computers), milestones on the right along a line that fills as you scroll. */
function ChapterBlock({ c }: { c: Chapter }) {
  return (
    <div id={c.id} className="grid gap-8 lg:grid-cols-[minmax(0,23rem)_1fr] lg:gap-16">
      <div data-sticky className="lg:sticky lg:top-28 lg:self-start">
        <Reveal>
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-red sm:text-sm">
            <span className="font-display">{c.no}</span>
            <span className="h-px w-8 bg-red/40" />
            <span>{c.era}</span>
          </div>
          <h3 className="mt-4 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.4rem]">
            {c.title}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{c.intro}</p>
          {c.person && (
            <div className="mt-6 max-w-md rounded-2xl bg-surface p-5 ring-1 ring-black/5">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-navy-deep to-navy font-display text-sm font-semibold text-white">
                  {initials(c.person.name)}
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
        {!c.upcoming && (
          <span aria-hidden className="journey-fill absolute bottom-6 left-[11px] top-6 w-[2px] rounded-full bg-gradient-to-b from-red to-navy" />
        )}
        <ol className="space-y-4 sm:space-y-5">
          {c.milestones.map((m, i) => (
            <li key={m.year + m.title} className="relative">
              <span
                aria-hidden
                className={`absolute -left-10 top-7 grid size-6 place-items-center rounded-full bg-white ${
                  c.upcoming ? "border-2 border-dashed border-navy/40" : "ring-2 ring-line"
                }`}
              >
                {!c.upcoming && <span className="journey-dot size-2.5 rounded-full bg-red" />}
              </span>
              <Reveal delay={Math.min(i, 3) * 0.05}>
                <article
                  className={`group p-6 transition-transform duration-500 ease-out hover:-translate-y-1 sm:p-7 ${
                    c.upcoming ? "rounded-2xl border-2 border-dashed border-navy/20 bg-surface" : card
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className={`font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.4rem] ${c.upcoming ? "text-navy/60" : "text-red"}`}>
                      {m.year}
                    </span>
                    <h4 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{m.title}</h4>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{m.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** About page: the Selmex story, chapter by chapter */
export default function Journey() {
  return (
    <section id="journey" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Our journey</Eyebrow>
          <H2>Three generations. One growing business.</H2>
          <Reveal>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              From a small trading office in 1967 to a modern tape plant in Bahadurgarh.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.small} delay={i * 0.06} className="h-full">
              <div className="h-full rounded-2xl bg-surface px-4 py-6 text-center ring-1 ring-black/5">
                <div className="font-display text-4xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl">{h.big}</div>
                <div className="mt-2 text-sm text-muted">{h.small}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 space-y-20 lg:mt-28 lg:space-y-28">
          {chapters.map((c) => (
            <ChapterBlock key={c.id} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
