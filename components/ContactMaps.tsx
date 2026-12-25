import { ArrowUpRight, Building2, Factory, Phone } from "lucide-react";
import { company, telHref } from "@/lib/content";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";

const kinds = [
  { title: "Corporate Office", icon: Building2 },
  { title: "Manufacturing Plant", icon: Factory },
];

/** Office + plant locations with embedded Google Maps (no API key needed). */
export default function ContactMaps() {
  return (
    <section className="later [--hd:840px] [--hm:1160px] mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:pt-28">
      <Reveal>
        <Eyebrow>Our locations</Eyebrow>
        <H2>Visit our office or plant.</H2>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {company.offices.map((o, i) => {
          const k = kinds[i] ?? kinds[0];
          const Icon = k.icon;
          return (
            <Reveal key={o.label} delay={i * 0.1} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-[0_40px_80px_-32px_rgba(25,28,104,0.6)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#eef0f6]">
                  {/* muted map that matches the site palette; full colour on hover */}
                  <iframe
                    title={`Map – Selmex ${o.city}`}
                    src={`https://maps.google.com/maps?q=${o.geo.lat},${o.geo.lng}&z=15&output=embed`}
                    className="absolute inset-0 size-full border-0 [filter:grayscale(1)_contrast(1.05)_brightness(1.03)] transition-[filter] duration-700 group-hover:[filter:none]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  {/* soft navy tint so the grey map sits in the brand colours */}
                  <div className="pointer-events-none absolute inset-0 bg-navy/[0.06] transition-opacity duration-700 group-hover:opacity-0" />
                  <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm ring-1 ring-black/5">
                    <Icon className="size-3.5 text-red" />
                    {o.city}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-navy/[0.07] text-navy">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy">{k.title}</h3>
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-red">{o.label}</div>
                    </div>
                  </div>

                  <p className="mt-5 leading-relaxed text-ink">{o.address}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                    <Phone className="size-4 text-red" />
                    {o.phones.map((p) => (
                      <a key={p} href={telHref(p)} className="hover:text-red">{p}</a>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <a
                      href={o.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-2 border-b-2 border-red/70 pb-1 text-sm font-semibold text-navy transition-colors hover:border-red hover:text-red"
                    >
                      Get directions
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
