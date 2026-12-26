import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { img } from "@/lib/images";
import Reveal, { Eyebrow, H2, RevealImage } from "@/components/Reveal";

const specs = [
  ["Printing", "1 to 3 colours, logo / text / warning messages"],
  ["Base film", "Transparent, brown, white or coloured BOPP"],
  ["Sizes", "Custom width and length to suit your cartons"],
  ["Supply", "Brands, e-commerce sellers, distributors and traders"],
];

export default function CustomPrint() {
  return (
    <section className="later [--hd:906px] [--hm:1408px] mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div>
        <Reveal>
          <Eyebrow>Custom printed tapes</Eyebrow>
          <H2>Your brand on every carton you ship.</H2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Logo-printed BOPP tapes strengthen brand recognition, discourage tampering and give shipments a
            professional finish. Available for private-label and bulk orders.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-4 py-4 text-[0.95rem]">
                <dt className="font-semibold text-navy">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="#quote"
            className="group mt-10 inline-flex items-center gap-2 rounded-md bg-navy px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            Get a printed-tape quote
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
      <div className="relative">
        <div className="absolute -right-6 -top-6 size-44 rounded-2xl bg-gradient-to-br from-blue/15 to-red/15" />
        <RevealImage className="aspect-[4/5] rounded-2xl lg:aspect-[5/6]">
          <Image src={img.printed} alt="Custom printed tape sealing a carton" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </RevealImage>
        <Reveal delay={0.4} className="glass-light absolute bottom-6 left-6 right-6 rounded-xl p-5 shadow-[0_20px_40px_-20px_rgba(25,28,104,0.5)] sm:right-auto">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-red">Private label</div>
          <div className="mt-1 font-display text-lg font-semibold text-navy">Your logo · Up to 3 colours</div>
        </Reveal>
      </div>
    </section>
  );
}
