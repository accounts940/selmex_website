import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PageHero from "@/components/PageHero";
import Quote from "@/components/home/Quote";
import SectorSection from "@/components/SectorSection";
import Icon from "@/components/Icon";
import { sectorBySlug, sectors } from "@/lib/sectors";
import { img } from "@/lib/images";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = sectorBySlug((await params).slug);
  if (!s) return {};
  return {
    title: `Tapes for ${s.name}`,
    description: `${s.intro} ${s.items.length} products from Selmex Industries, manufacturer in Bahadurgarh, India.`,
    alternates: { canonical: `/industries/${s.slug}` },
  };
}

export default async function SectorPage({ params }: Params) {
  const s = sectorBySlug((await params).slug);
  if (!s) notFound();
  const others = sectors.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero eyebrow={s.name} title={`Tapes for ${s.name}`} text={s.intro} image={img.hero} />

      <section className="bg-white pt-8 pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link href="/industries" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-red">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            All industries
          </Link>
          <SectorSection s={s} standalone />
        </div>
      </section>

      {/* other sectors */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Other industries</div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/industries/${o.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-blue/30 hover:text-red hover:shadow-[0_10px_24px_-16px_rgba(25,28,104,0.5)]"
              >
                <Icon name={o.icon} className="size-4" strokeWidth={1.8} />
                {o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Quote industry={s.name} />
    </>
  );
}
