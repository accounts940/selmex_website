import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories, categoryHref } from "@/lib/content";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import Icon from "@/components/Icon";

export default function Categories() {
  return (
    <section className="later [--hd:1126px] [--hm:3279px] mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <Reveal>
          <Eyebrow>Product categories & services</Eyebrow>
          <H2>One supplier for tapes, adhesives and packaging.</H2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-lg text-lg leading-relaxed text-muted lg:ml-auto">
            Standard carton sealing, specialised industrial tapes and private-label supply — with consistent quality
            and factory-direct pricing.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.title} delay={(i % 4) * 0.06} className="bg-white">
            <Link href={categoryHref(c.title)} className="group relative flex h-full flex-col p-8 lg:p-7 transition-colors duration-300 hover:bg-surface">
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
              <span className="grid size-14 place-items-center rounded-xl bg-red-soft text-red transition duration-500 group-hover:bg-gradient-to-br group-hover:from-red group-hover:to-red-deep group-hover:text-white group-hover:shadow-[0_10px_24px_-10px_rgba(225,35,43,0.8)]">
                <Icon name={c.icon} className="size-7" strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-ink">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
              <p className="mt-5 text-sm text-ink/70">{c.tags.join("  ·  ")}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-navy group-hover:text-red">
                View products <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
