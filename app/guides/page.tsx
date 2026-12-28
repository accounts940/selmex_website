import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Quote from "@/components/home/Quote";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import { delhiPage, foamPage, guides, printedPage } from "@/lib/guides";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Tape Buying Guides",
  description: "Simple guides to choosing packaging and industrial tape: carton sealing, BOPP micron, kraft vs BOPP, HVAC and double-sided tape.",
  alternates: { canonical: "/guides" },
};

const cards = [
  ...guides.map((g) => ({ href: `/guides/${g.slug}`, a: g })),
  { href: `/${foamPage.slug}`, a: foamPage },
  { href: "/custom-printed-tape", a: printedPage },
  { href: "/tape-manufacturer-delhi-ncr", a: delhiPage },
];

export default function GuidesPage() {
  return (
    <>
      <PageHero eyebrow="Buying guides" title="Choose the right tape with confidence." text="Short, practical guides from a tape manufacturer: what to use, what to check and what to ask before a bulk order." image={img.collage} soft />
      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 lg:pt-24">
        <Eyebrow>Guides</Eyebrow>
        <H2>Find the answer for your job.</H2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ href, a }, i) => (
            <li key={href}>
              <Reveal delay={(i % 3) * 0.05} className="h-full">
                <Link href={href} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition duration-500 hover:-translate-y-1 hover:border-blue/30">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-red">{a.eyebrow}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-navy-ink">{a.h1.replace(/\.$/, "")}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{a.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-navy group-hover:text-red">
                    Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <Quote />
    </>
  );
}
