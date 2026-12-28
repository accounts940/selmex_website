import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { company, telHref } from "@/lib/content";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Selmex Industries Pvt. Ltd. collects, uses and protects the information you share through this website.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "28 December 2026";

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: "1. Who we are",
    body: (
      <p>
        This website is operated by {company.name} (&ldquo;Selmex&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), registered office at{" "}
        {company.offices[0].address}. This policy explains what personal data we collect through this website, why, and the choices you
        have. It is written to meet India&apos;s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 and
        its rules.
      </p>
    ),
  },
  {
    h: "2. Information we collect",
    body: (
      <>
        <p>
          <strong>Information you give us.</strong> When you send an enquiry we collect your name, company, business email, phone /
          WhatsApp number, buyer type, product of interest, industry, city or country, approximate quantity and any details you write
          in the message.
        </p>
        <p>
          <strong>The chat assistant.</strong> Its answers are automated and come from this website. The questions you type stay in
          your browser and are not stored. Only the enquiry you choose to send from the chat reaches us, in the same way as the
          enquiry form.
        </p>
        <p>
          <strong>Information collected automatically.</strong> The page you sent the enquiry from and, where available, how you
          reached our site (for example a search engine, an advertisement campaign tag or a referring website). We use privacy-friendly,
          cookieless analytics to count page visits and clicks on buttons such as &ldquo;WhatsApp&rdquo;, &ldquo;Call&rdquo; or
          &ldquo;Download catalogue&rdquo;. These statistics are aggregated and do not identify you.
        </p>
        <p>
          <strong>Cookies.</strong> This website does not use advertising or tracking cookies, so no cookie banner is needed. If we
          ever add such cookies, they will load only after you accept them on a cookie notice, and you will be able to decline.
        </p>
      </>
    ),
  },
  {
    h: "3. How we use your information",
    body: (
      <ul>
        <li>To respond to your enquiry and send quotations, samples, specifications and order updates.</li>
        <li>To contact you by phone, email or WhatsApp about the products you asked for.</li>
        <li>To keep records of enquiries and orders for business, tax and legal purposes.</li>
        <li>To understand which products and pages are most useful and improve our website.</li>
        <li>To prevent spam and misuse of our forms.</li>
      </ul>
    ),
  },
  {
    h: "4. Legal basis and consent",
    body: (
      <p>
        We process your data because you chose to contact us and gave your consent by ticking the consent box on the enquiry form or in the chat, and to take steps
        you request before entering into a contract with us. You may withdraw consent at any time by writing to us (see section 9);
        this does not affect processing that already took place.
      </p>
    ),
  },
  {
    h: "5. Sharing your information",
    body: (
      <>
        <p>We do not sell or rent your personal data. We share it only with:</p>
        <ul>
          <li>Our own sales and dispatch team, who handle your enquiry.</li>
          <li>
            Service providers that run this website for us — website hosting and analytics (Vercel), our secure enquiry database
            (Supabase) and email delivery (Resend) — bound to use it only to provide their service.
          </li>
          <li>Authorities, where required by law.</li>
        </ul>
        <p>Some of these providers may store data on servers outside India, with appropriate safeguards.</p>
      </>
    ),
  },
  {
    h: "6. How long we keep it",
    body: (
      <p>
        Enquiries are kept for as long as needed to respond and follow up, and for up to 3 years after our last contact, unless a longer
        period is required for accounting or legal reasons (for example records of orders and invoices).
      </p>
    ),
  },
  {
    h: "7. Security",
    body: (
      <p>
        Data is sent over encrypted HTTPS connections and stored in an access-controlled database. Website visitors can only submit
        enquiries — they can never read stored enquiries. No method of transmission or storage is completely secure, but we take
        reasonable measures to protect your information.
      </p>
    ),
  },
  {
    h: "8. Your rights",
    body: (
      <ul>
        <li>Ask what personal data we hold about you and get a summary of it.</li>
        <li>Ask us to correct, complete or update it.</li>
        <li>Ask us to delete it, where we are not required to keep it by law.</li>
        <li>Withdraw consent and opt out of further communication.</li>
        <li>Nominate another person to exercise these rights on your behalf, and raise a grievance with us.</li>
      </ul>
    ),
  },
  {
    h: "9. Contact & grievance officer",
    body: (
      <p>
        For any privacy request or complaint, write to{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
        <a href={telHref(company.offices[0].phones[0])}>{company.offices[0].phones[0]}</a>, or by post to {company.offices[0].address}.
        We aim to respond within 30 days. If you are not satisfied, you may approach the Data Protection Board of India.
      </p>
    ),
  },
  {
    h: "10. Children",
    body: (
      <p>
        This website is meant for businesses and adults. We do not knowingly collect personal data from anyone under 18. If you believe a
        child has sent us their details, contact us and we will delete them.
      </p>
    ),
  },
  {
    h: "11. Changes to this policy",
    body: <p>We may update this policy from time to time. The latest version is always on this page, with the date it was last updated.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Privacy Policy" text={`How we handle the information you share with us. Last updated ${UPDATED}.`} image={img.port} />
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
