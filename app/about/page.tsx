import type { Metadata } from "next";
import { BadgeCheck, Building2, CalendarDays, Factory, MapPin, ReceiptIndianRupee } from "lucide-react";
import PageHero from "@/components/PageHero";
import Intro from "@/components/home/Intro";
import Manufacturing from "@/components/home/Manufacturing";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import { company } from "@/lib/content";
import Quote from "@/components/home/Quote";
import { Leadership } from "@/components/Team";
import Journey from "@/components/Journey";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us — Tape Manufacturer Since 1967",
  description:
    "Selmex Industries Pvt. Ltd. — manufacturer of packaging tapes, construction & HVAC tapes, sealants and packaging films since 1967, with a plant in Bahadurgarh, Haryana.",
  alternates: { canonical: "/about" },
};

const card = "rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5";

const info: { icon: typeof Building2; label: string; lines: string[]; note?: string; wide?: boolean }[] = [
  { icon: Building2, label: "Legal name", lines: [company.name] },
  {
    icon: CalendarDays,
    label: "Established",
    lines: [`In business since ${company.established}`],
    note: "Incorporated as a private limited company in 2023",
  },
  { icon: BadgeCheck, label: "CIN", lines: [company.cin] },
  { icon: ReceiptIndianRupee, label: "GSTIN", lines: company.gstin.map((g) => `${g.no} (${g.state})`) },
  { icon: MapPin, label: "Registered office", lines: [company.offices[0].address], wide: true },
  { icon: Factory, label: "Manufacturing plant", lines: [company.offices[1].address], wide: true },
];

function CompanyInfo() {
  return (
    <section className="later [--hd:775px] [--hm:1540px] bg-surface py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Eyebrow>Company information</Eyebrow>
          <H2>Registered and verified details.</H2>
          <Reveal>
            <p className="mt-5 text-lg leading-relaxed text-muted">For supplier registration, purchase orders and verification.</p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((t, i) => {
            const Icon = t.icon;
            return (
              <Reveal key={t.label} delay={i * 0.05} className={`h-full ${t.wide ? "sm:col-span-2" : ""}`}>
                <div className={`h-full p-6 ${card}`}>
                  <span className="grid size-10 place-items-center rounded-xl bg-navy/[0.07] text-navy">
                    <Icon className="size-5" />
                  </span>
                  <div className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.label}</div>
                  {t.lines.map((l) => (
                    <div key={l} className="mt-1.5 break-words font-medium leading-snug text-ink">
                      {l}
                    </div>
                  ))}
                  {t.note && <div className="mt-1 text-sm leading-snug text-muted">{t.note}</div>}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>Our story</Eyebrow>
            <H2>Established in 1967. Focused on tape.</H2>
          </div>
          <Reveal className="lg:pt-10">
            <p className="text-lg leading-relaxed text-muted">
              Selmex began in 1967, when Prem Gupta established a trading firm in Sita Ram Bazar, Delhi. Today, led by
              his grandson Nitish Gupta, we make packaging, construction, HVAC and double-sided tapes at our plant in
              Bahadurgarh, Haryana, and look after customers from our office in Karol Bagh, New Delhi.
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-ink">How we look after quality</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Film and adhesive are checked when they arrive. Thickness, adhesion and length are then tested batch by
              batch before the rolls are packed, to keep repeat orders consistent.
            </p>
          </Reveal>
        </div>
      </section>
      <Journey />
      <Leadership />
      <CompanyInfo />
      <Manufacturing />
      <Quote />
    </>
  );
}
