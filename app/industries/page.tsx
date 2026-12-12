import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Industries from "@/components/home/Industries";
import Quote from "@/components/home/Quote";
import SectorNav from "@/components/SectorNav";
import SectorSection from "@/components/SectorSection";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import { sectors } from "@/lib/sectors";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry-wise tapes from Selmex: e-commerce, FMCG, pharma, electronics, automotive, textiles, furniture, construction and HVAC.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="The right tape for every industry."
        text="Browse our range by sector — from e-commerce and FMCG packing lines to pharma, electronics, automotive, textiles, furniture, construction and HVAC."
        image={img.hero}
      />

      <section className="relative bg-white pb-12 pt-20 lg:pt-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>Products by industry</Eyebrow>
            <H2>Choose your sector to see what we supply.</H2>
          </Reveal>
          {/* nav and sections share one container so the bar stays pinned while scrolling */}
          <div className="mt-10">
            <SectorNav items={sectors.map(({ slug, name, icon }) => ({ slug, name, icon }))} />
            <div className="mt-4">
              {sectors.map((s, i) => (
                <SectorSection key={s.slug} s={s} index={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Industries showGrid={false} />
      <Quote />
    </>
  );
}
