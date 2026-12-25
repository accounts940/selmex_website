"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { productCategories, products } from "@/lib/content";
import { sectors } from "@/lib/sectors";
import { track } from "@/lib/track";

const buyerTypes = ["Trader / Distributor", "Manufacturer / Industry", "E-commerce / Brand", "Importer / Overseas buyer"];
const industries = [...sectors.map((s) => s.name), "Other"];
const NOT_SURE = "Not sure / multiple products";

/** Where the visitor came from (Google, an ad campaign, WhatsApp link…) — saved with the enquiry */
function leadSource() {
  try {
    const KEY = "selmex:source";
    const saved = sessionStorage.getItem(KEY);
    if (saved) return JSON.parse(saved) as Record<string, string>;
    const q = new URLSearchParams(window.location.search);
    const src: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "gclid"]) {
      const v = q.get(k);
      if (v) src[k] = v.slice(0, 120);
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) src.referrer = document.referrer.slice(0, 300);
    sessionStorage.setItem(KEY, JSON.stringify(src));
    return src;
  } catch {
    return {};
  }
}

export default function QuoteForm({ industry: initialIndustry = "", product: initialProduct = "" }: { industry?: string; product?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [industry, setIndustry] = useState(initialIndustry);
  const [product, setProduct] = useState(initialProduct || NOT_SURE);

  // remember the landing page's source as early as possible
  useEffect(() => {
    leadSource();
  }, []);

  // "Request a quote" buttons on Industries / product cards pre-select their sector or product
  useEffect(() => {
    const onIndustry = (e: Event) => {
      setIndustry((e as CustomEvent<string>).detail);
      setState("idle");
    };
    const onProduct = (e: Event) => {
      setProduct((e as CustomEvent<string>).detail);
      setState("idle");
    };
    window.addEventListener("selmex:industry", onIndustry);
    window.addEventListener("selmex:product", onProduct);
    return () => {
      window.removeEventListener("selmex:industry", onIndustry);
      window.removeEventListener("selmex:product", onProduct);
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");
    setState("sending");
    try {
      const data = { ...Object.fromEntries(new FormData(form)), page: window.location.pathname, source: leadSource() };
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "Could not send your enquiry.");
      track("enquiry_submitted", { product, page: data.page });
      // the form fades out before the thank-you message fades in
      await formRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
      form.reset();
      setIndustry(initialIndustry);
      setProduct(initialProduct || NOT_SURE);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your enquiry.");
      setState("idle");
    }
  }

  const field =
    "w-full rounded-md border border-line bg-white px-4 py-3 text-[0.95rem] text-ink outline-none transition placeholder:text-muted/70 focus:border-navy focus:ring-2 focus:ring-navy/10";
  const label = "mb-1.5 block text-sm font-medium text-ink";

  return (
    <div className="rounded-lg border border-line bg-surface p-6 sm:p-10">
        {state === "done" ? (
          <div
            key="done"
            className="fade-in flex min-h-[460px] flex-col items-center justify-center text-center"
          >
            <CheckCircle2 className="size-14 text-navy" strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Enquiry received</h3>
            <p className="mt-3 max-w-sm text-muted">Thank you. Our sales team will contact you shortly with pricing.</p>
            <button onClick={() => setState("idle")} className="mt-6 text-sm font-semibold text-navy underline underline-offset-4">
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form key="form" ref={formRef} onSubmit={onSubmit} className="fade-in grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="q-name">Full name *</label>
              <input required name="name" id="q-name" autoComplete="name" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="q-company">Company</label>
              <input name="company" id="q-company" autoComplete="organization" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="q-email">Business email *</label>
              <input required type="email" name="email" id="q-email" autoComplete="email" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="q-phone">Phone / WhatsApp *</label>
              <input required type="tel" name="phone" id="q-phone" autoComplete="tel" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="q-buyerType">Buyer type</label>
              <select name="buyerType" id="q-buyerType" className={field} defaultValue={buyerTypes[0]}>
                {buyerTypes.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="q-product">Product</label>
              <select name="product" id="q-product" className={field} value={product} onChange={(e) => setProduct(e.target.value)}>
                <option>{NOT_SURE}</option>
                {productCategories.map((c) => (
                  <optgroup key={c} label={c}>
                    {products
                      .filter((p) => p.category === c)
                      .map((p) => (
                        <option key={p.slug}>{p.name}</option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="q-industry">Industry</label>
              <select name="industry" id="q-industry" className={field} value={industry} onChange={(e) => setIndustry(e.target.value)}>
                <option value="">Select your industry</option>
                {industries.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="q-country">City / Country</label>
              <input name="country" id="q-country" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="q-quantity">Approx. quantity</label>
              <input name="quantity" id="q-quantity" placeholder="e.g. 500 boxes / month" className={field} />
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="q-message">Requirement details</label>
              <textarea name="message" id="q-message" rows={4} placeholder="Size, micron, printing or any special requirement" className={field} />
            </div>
            {/* honeypot for spam bots — hidden from people and screen readers */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <div className="sm:col-span-2">
              {error && (
                <p role="alert" className="mb-4 rounded-md border border-red/30 bg-red-soft px-4 py-3 text-sm text-red-deep">
                  {error}
                </p>
              )}
              <label className="mb-4 flex items-start gap-3 text-sm leading-relaxed text-ink/80">
                <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-navy" />
                <span>
                  I agree that Selmex may use these details to reply to my enquiry, as described in the{" "}
                  <Link href="/privacy" className="font-medium text-navy underline underline-offset-2 hover:text-red">Privacy Policy</Link>.
                </span>
              </label>
              <button
                disabled={state === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-red px-7 py-3.5 font-semibold text-white transition-colors hover:bg-red-deep disabled:opacity-70"
              >
                {state === "sending" ? <Loader2 className="size-5 animate-spin" /> : "Submit enquiry"}
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted">
                We typically respond within one business day.
              </p>
            </div>
          </form>
        )}
    </div>
  );
}
