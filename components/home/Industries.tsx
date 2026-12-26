import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { exportRegions } from "@/lib/content";
import { sectors } from "@/lib/sectors";
import { img } from "@/lib/images";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import Icon from "@/components/Icon";

export default function Industries({ showGrid = true }: { showGrid?: boolean }) {
  return (
    <>
      {showGrid && (
      <section className="later [--hd:749px] [--hm:1235px] bg-surface py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <Eyebrow>Industries we serve</Eyebrow>
              <H2>Trusted on packing lines across sectors.</H2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/industries" className="group inline-flex items-center gap-2 font-semibold text-navy hover:text-red">
                Products by industry
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {sectors.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.05}>
                <Link
                  href={`/industries/${s.slug}`}
                  className="tilt-card group flex h-full flex-col items-start gap-3 rounded-xl border border-line bg-white p-4 sm:flex-row sm:gap-4 hover:-translate-y-1 hover:border-blue/30 hover:shadow-[0_20px_40px_-24px_rgba(46,49,146,0.5)] sm:p-6"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-blue-soft text-blue transition-colors duration-500 group-hover:bg-blue group-hover:text-white">
                    <Icon name={s.icon} className="size-6" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[0.95rem] font-semibold leading-snug text-ink sm:text-lg">{s.name}</span>
                    <span className="mt-1 flex items-center gap-1 text-sm text-muted transition-colors group-hover:text-red">
                      {s.items.length} products
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Export */}
      <section className="later [--hd:727px] [--hm:677px] relative isolate overflow-clip bg-navy-deep text-white">
        <Image src={img.port} alt="Container port" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-ink/90 via-navy-deep/60 to-navy/20" />
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="glass-dark max-w-xl rounded-2xl p-8 sm:p-10">
            <Eyebrow dark>International buyers</Eyebrow>
            <H2 dark>Made in India. Supplied worldwide.</H2>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              We supply importers and distributors with export-quality tapes, container-load packing and
              documentation support from our plant near Delhi.
            </p>
            <p className="mt-6 text-sm text-white/60">
              Markets: <span className="text-white/85">{exportRegions.join("  ·  ")}</span>
            </p>
            <Link
              href="#quote"
              className="btn-shine group mt-10 inline-flex items-center gap-2 rounded-md bg-red px-7 py-3.5 font-semibold text-white transition-colors hover:bg-red-deep"
            >
              Send an export enquiry
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
