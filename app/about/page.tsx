import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Intro from "@/components/home/Intro";
import Manufacturing from "@/components/home/Manufacturing";
import Reveal from "@/components/Reveal";
import Quote from "@/components/home/Quote";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us — Tape Manufacturer Since 1967",
  description:
    "Selmex Industries Pvt. Ltd. — manufacturer of packaging tapes, construction & HVAC tapes, sealants and packaging films since 1967, with a plant in Bahadurgarh, Haryana.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Packaging tapes, manufactured with consistency."
        text="Selmex Industries Pvt. Ltd. manufactures BOPP packaging tapes, special tapes and packaging solutions, with its corporate office in Karol Bagh, New Delhi and production at Bahadurgarh, Haryana."
        image={img.facility}
      />
      <Intro />
      <section className="bg-surface py-20">
        {/* TODO: replace with the real company story */}
        <Reveal className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Our story</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Placeholder — founding year, founders, how Selmex started and grew, and what the company stands for.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Quality & certifications</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Placeholder — quality commitments, certifications (ISO etc.), testing standards and customer promise.
            </p>
          </div>
        </Reveal>
      </section>
      <Manufacturing />
      <Quote />
    </>
  );
}
