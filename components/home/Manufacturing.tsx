import Image from "next/image";
import { process } from "@/lib/content";
import { img } from "@/lib/images";
import Reveal, { Eyebrow, H2, RevealImage } from "@/components/Reveal";

export default function Manufacturing() {
  return (
    <section className="relative isolate overflow-clip bg-gradient-to-br from-navy-ink via-navy-deep to-navy text-white">
      <div className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-red/20 blur-[140px]" />
      <div className="absolute -right-20 -top-20 -z-10 size-[520px] rounded-full bg-[#5b5fd6]/40 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div>
          <Eyebrow dark>Manufacturing</Eyebrow>
          <H2 dark>From film to finished roll, under one roof.</H2>
          <Reveal>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Every Selmex tape is coated, printed, slit and quality-checked at our plant in Bahadurgarh, Haryana —
              giving you consistent rolls, dependable lead times and factory-direct pricing.
            </p>
          </Reveal>
          <div className="relative mt-10">
            <RevealImage className="aspect-[16/10] rounded-2xl">
              <Image src={img.factory} alt="Tape production line" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </RevealImage>
            <Reveal delay={0.4} className="glass-dark absolute -bottom-5 left-5 rounded-xl px-5 py-3.5 text-sm">
              <div className="text-xs uppercase tracking-[0.14em] text-white/60">Production facility</div>
              <div className="font-semibold">Bahadurgarh, Haryana</div>
            </Reveal>
          </div>
        </div>

        <ol className="grid self-center gap-4 sm:grid-cols-2">
          {process.map((s, i) => (
            <Reveal key={s.step} delay={0.07 * i}>
              <li className="glass-dark group h-full rounded-xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/35">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-lg bg-red/90 font-display text-sm font-semibold shadow-[0_8px_20px_-8px_rgba(225,35,43,0.9)]">
                    {s.step}
                  </span>
                  <span className="h-px flex-1 translate-x-3 bg-gradient-to-r from-white/25 to-transparent" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
