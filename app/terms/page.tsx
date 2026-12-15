import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { company } from "@/lib/content";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms that apply when you use the Selmex Industries Pvt. Ltd. website, catalogue and enquiry form.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "15 December 2026";

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: "1. About these terms",
    body: (
      <p>
        This website is operated by {company.name}, registered office at {company.offices[0].address}. By using this website you agree to
        these terms. If you do not agree, please do not use the site.
      </p>
    ),
  },
  {
    h: "2. Product information",
    body: (
      <>
        <p>
          Product descriptions, specifications, sizes, colours and images on this website and in our catalogue are for general guidance.
          Actual products may vary slightly in shade, finish or dimensions, and we may change specifications without notice as we improve
          our products.
        </p>
        <p>
          Please test every product for your own application before regular use. Final specifications, prices, delivery dates and terms of
          sale are those confirmed in our written quotation, proforma invoice or tax invoice.
        </p>
      </>
    ),
  },
  {
    h: "3. Prices and orders",
    body: (
      <p>
        This website does not sell products online and shows no binding prices. An enquiry is a request for information, not an order.
        A contract exists only when we confirm your order in writing. Prices are subject to applicable GST and other taxes.
      </p>
    ),
  },
  {
    h: "4. Intellectual property",
    body: (
      <p>
        The Selmex name and logo, our product brand names, and the text, photos, graphics and catalogue on this website belong to{" "}
        {company.name} or are used with permission. You may view, download and print pages and the catalogue for your own business
        use, but you may not copy, modify or republish them for commercial purposes without our written permission.
      </p>
    ),
  },
  {
    h: "5. Acceptable use",
    body: (
      <ul>
        <li>Do not send false, misleading or someone else&apos;s details through our enquiry form.</li>
        <li>Do not try to break, overload or gain unauthorised access to the website or its systems.</li>
        <li>Do not use the website for any purpose that is unlawful under Indian law.</li>
      </ul>
    ),
  },
  {
    h: "6. Links to other websites",
    body: (
      <p>
        The site may link to other websites, such as Google Maps or WhatsApp. We are not responsible for their content or privacy
        practices.
      </p>
    ),
  },
  {
    h: "7. Limitation of liability",
    body: (
      <p>
        We take care to keep this website accurate and available, but it is provided &ldquo;as is&rdquo;. To the extent permitted by law,
        we are not liable for any loss arising from use of, or reliance on, information on this website. Nothing in these terms limits
        any right you have under the Consumer Protection Act, 2019 or other applicable law.
      </p>
    ),
  },
  {
    h: "8. Privacy",
    body: (
      <p>
        How we handle personal data you share with us is explained in our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    h: "9. Governing law",
    body: (
      <p>
        These terms are governed by the laws of India, including the Information Technology Act, 2000. Courts at New Delhi shall have
        exclusive jurisdiction over any dispute relating to this website.
      </p>
    ),
  },
  {
    h: "10. Contact",
    body: (
      <p>
        Questions about these terms: <a href={`mailto:${company.email}`}>{company.email}</a>. We may update these terms from time to time;
        the latest version is always on this page.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms of Use" title="Terms of Use" text={`The terms for using this website. Last updated ${UPDATED}.`} image={img.port} />
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="space-y-12 text-[1.02rem] leading-relaxed text-ink/85 [&_a]:font-medium [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-red [&_li]:pl-1 [&_p+p]:mt-4 [&_strong]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 marker:[&_ul]:text-red">
            {sections.map((s) => (
              <div key={s.h}>
                <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.01em] text-navy-ink">{s.h}</h2>
                {s.body}
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
