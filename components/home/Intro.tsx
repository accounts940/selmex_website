import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal, { Eyebrow, H2, RevealImage } from "@/components/Reveal";
import { img, plantCredit } from "@/lib/images";

const points = [
  "In-house coating, printing and slitting",
  "Consistent micron, adhesion and roll length",
  "Standard, custom and private-label supply",
  "Domestic distribution and export packing",
];

export default function Intro({ link = true }: { link?: boolean } = {}) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div className="relative">
        <div className="absolute -left-6 -top-6 size-40 rounded-2xl bg-gradient-to-br from-red/15 to-blue/15" />
        <RevealImage className="aspect-[4/3] rounded-2xl">
          <Image src={img.plant} alt="Automatic slitter-rewinder slitting kraft tape jumbo rolls" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          {/* soft brand-tinted grade so the photo sits with the site palette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy-ink/35 via-transparent to-transparent" />
        </RevealImage>
        {/* licence credit required by CC BY-SA; data-nosnippet keeps it out of Google's search snippets */}
        <a
          data-nosnippet
          href={plantCredit.href}
          target="_blank"
          rel="noopener noreferrer license"
          className="absolute left-3 top-3 z-10 rounded bg-black/50 px-2 py-0.5 text-[0.6rem] text-white/80 hover:text-white"
        >
          {plantCredit.text}
        </a>
        <Reveal delay={0.4} className="glass-navy absolute -bottom-6 right-6 rounded-xl px-6 py-5 text-white sm:right-10">
          <div className="text-xs uppercase tracking-[0.16em] text-white/60">Manufacturing plant</div>
          <div className="mt-1 font-display text-lg font-semibold">Bahadurgarh, Haryana</div>
        </Reveal>
      </div>

      <div>
        <Eyebrow>About Selmex</Eyebrow>
        <H2>A manufacturing partner businesses can depend on.</H2>
        <Reveal>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Established in 1967, with our registered office in Karol Bagh, New Delhi and works in Bahadurgarh, Haryana,
          Selmex Industries manufactures packaging materials and adhesive tapes for manufacturers, distributors, traders
          and international buyers. We are also an importer of silicone sealants under the Hacker and Glass Seal names.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-[0.95rem] text-ink">
              <Check className="mt-0.5 size-5 shrink-0 text-red" strokeWidth={2.2} />
              {p}
            </li>
          ))}
        </ul>
        {link && (
          <Link href="/about" className="group mt-10 inline-flex items-center gap-2 font-semibold text-navy hover:text-red">
            More about the company
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
        </Reveal>
      </div>
    </section>
  );
}
