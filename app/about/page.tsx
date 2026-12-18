import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Intro from "@/components/home/Intro";
import Manufacturing from "@/components/home/Manufacturing";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import { company, productCategories } from "@/lib/content";
import Quote from "@/components/home/Quote";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us — Tape Manufacturer Since 1967",
  description:
    "Selmex Industries Pvt. Ltd. — manufacturer of packaging tapes, construction & HVAC tapes, sealants and packaging films since 1967, with a plant in Bahadurgarh, Haryana.",
  alternates: { canonical: "/about" },
};

const facts: [string, string][] = [
  ["Legal name", company.name],
  ["Established", `In business since ${company.established}, incorporated as a private limited company in 2023`],
  ["Registered office", company.offices[0].address],
  ["Manufacturing plant", company.offices[1].address],
  ["Product range", productCategories.join(", ")],
  ["CIN", company.cin],
  ["GSTIN", company.gstin.map((g) => `${g.no} (${g.state})`).join(", ")],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Packaging tapes, manufactured with consistency."
        text="Selmex Industries Pvt. Ltd. manufactures BOPP packaging tapes, special tapes and packaging solutions, with its corporate office in Karol Bagh, New Delhi and production at Bahadurgarh, Haryana."
        image={img.facility}
      />
      <Intro link={false} />
      <section className="bg-surface py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <Eyebrow>Our story</Eyebrow>
            <H2>Established in 1967. Focused on tape.</H2>
            <Reveal>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Selmex was established in 1967. Today we make packaging, construction, HVAC and double-sided tapes at our
                plant in Bahadurgarh, Haryana, and look after customers from our office in Karol Bagh, New Delhi.
              </p>
              <h3 className="mt-10 font-display text-xl font-semibold text-ink">How we look after quality</h3>
              <p className="mt-3 leading-relaxed text-muted">
                Film and adhesive are checked when they arrive. Thickness, adhesion and length are then tested batch by
                batch before the rolls are packed, to keep repeat orders consistent.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5">
              <div className="bg-gradient-to-r from-navy-deep to-navy px-7 py-5 text-white">
                <div className="font-display text-lg font-semibold">Company facts</div>
                <div className="text-sm text-white/65">For supplier registration and verification</div>
              </div>
              <dl className="divide-y divide-line">
                {facts.map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-7 py-4 sm:grid-cols-[170px_1fr] sm:gap-6">
                    <dt className="text-sm font-semibold text-muted">{k}</dt>
                    <dd className="break-words text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
      <Manufacturing />
      <Quote />
    </>
  );
}
