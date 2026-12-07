import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { exportRegions, industries } from "@/lib/content";
import { img } from "@/lib/images";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import Icon from "@/components/Icon";

export default function Industries() {
  return (
    <>
      <section className="bg-surface py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>Industries we serve</Eyebrow>
            <H2>Trusted on packing lines across sectors.</H2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={(i % 4) * 0.05}>
                <div className="group flex h-full flex-col gap-5 rounded-xl border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-blue/30 hover:shadow-[0_20px_40px_-24px_rgba(46,49,146,0.5)]">
                  <span className="grid size-12 place-items-center rounded-lg bg-blue-soft text-blue transition-colors duration-500 group-hover:bg-blue group-hover:text-white">
                    <Icon name={ind.icon} className="size-6" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-base font-semibold leading-snug text-ink sm:text-lg">{ind.name}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Export */}
      <section className="relative isolate overflow-clip bg-navy-deep text-white">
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
