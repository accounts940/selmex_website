import { Mail, MapPin, Phone } from "lucide-react";
import { company, telHref } from "@/lib/content";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import QuoteForm from "@/components/QuoteForm";

const reasons = [
  ["Factory-direct pricing", "Straight from our manufacturing plant."],
  ["Made to specification", "Width, length, micron, adhesive and print."],
  ["Dependable dispatch", "Planned production for repeat orders."],
];

export default function Quote({ industry, product }: { industry?: string; product?: string } = {}) {
  return (
    <section id="quote" className="later [--hd:1090px] [--hm:2360px] scroll-mt-20 mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
      <div>
        <Reveal>
          <Eyebrow>Request a quote</Eyebrow>
          <H2>Tell us your requirement. We&apos;ll send a bulk quotation.</H2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Share the product, size and quantity you need — our sales team will recommend the right specification and
            respond with pricing.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 divide-y divide-line border-y border-line">
          {reasons.map(([t, s]) => (
            <div key={t} className="py-4">
              <div className="font-semibold text-ink">{t}</div>
              <div className="text-sm text-muted">{s}</div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.15} className="mt-10 space-y-5">
          {company.offices.map((o) => (
            <div key={o.label} className="flex gap-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-red" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{o.label}</div>
                <div className="mt-1 font-medium text-ink">{o.address}</div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                  <Phone className="size-4 text-red" />
                  {o.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="hover:text-red">{p}</a>
                  ))}
                </div>
                <div className="mt-1 flex flex-col items-start gap-1 text-sm text-muted">
                  {o.emails.map((e) => (
                    <a key={e} href={`mailto:${e}`} className="inline-flex items-center gap-x-4 hover:text-red">
                      <Mail className="size-4 shrink-0 text-red" />
                      {e}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <QuoteForm industry={industry} product={product} />
      </Reveal>
    </section>
  );
}
