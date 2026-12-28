import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/buyerInfo";
import JsonLd from "@/components/JsonLd";

/** Questions and answers. Plain <details>, so no script is needed and search engines can read every answer. */
export default function Faqs({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0} className="group/faq">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-5 px-6 py-5 transition-colors hover:text-red sm:px-7 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display font-semibold leading-snug">{q}</h3>
            <ChevronDown className="mt-0.5 size-5 shrink-0 text-red transition-transform duration-300 group-open/faq:rotate-180" />
          </summary>
          <p className="-mt-1 px-6 pb-6 leading-relaxed text-muted sm:px-7">{a}</p>
        </details>
      ))}
    </div>
  );
}
