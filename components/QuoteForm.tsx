"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { categories } from "@/lib/content";

const buyerTypes = ["Trader / Distributor", "Manufacturer / Industry", "E-commerce / Brand", "Importer / Overseas buyer"];

export default function QuoteForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // TODO: connect to email / CRM (e.g. Resend, Formspree, or a CRM webhook).
    // const data = Object.fromEntries(new FormData(e.currentTarget));
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
  }

  const field =
    "w-full rounded-md border border-line bg-white px-4 py-3 text-[0.95rem] text-ink outline-none transition placeholder:text-muted/70 focus:border-navy focus:ring-2 focus:ring-navy/10";
  const label = "mb-1.5 block text-sm font-medium text-ink";

  return (
    <div className="rounded-lg border border-line bg-surface p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex min-h-[460px] flex-col items-center justify-center text-center"
          >
            <CheckCircle2 className="size-14 text-navy" strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Enquiry received</h3>
            <p className="mt-3 max-w-sm text-muted">Thank you. Our sales team will contact you shortly with pricing.</p>
            <button onClick={() => setState("idle")} className="mt-6 text-sm font-semibold text-navy underline underline-offset-4">
              Submit another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label}>Full name *</label>
              <input required name="name" className={field} />
            </div>
            <div>
              <label className={label}>Company</label>
              <input name="company" className={field} />
            </div>
            <div>
              <label className={label}>Business email *</label>
              <input required type="email" name="email" className={field} />
            </div>
            <div>
              <label className={label}>Phone / WhatsApp *</label>
              <input required type="tel" name="phone" className={field} />
            </div>
            <div>
              <label className={label}>Buyer type</label>
              <select name="buyerType" className={field} defaultValue={buyerTypes[0]}>
                {buyerTypes.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={label}>Product</label>
              <select name="product" className={field} defaultValue={categories[0].title}>
                {categories.map((c) => (
                  <option key={c.title}>{c.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={label}>City / Country</label>
              <input name="country" className={field} />
            </div>
            <div>
              <label className={label}>Approx. quantity</label>
              <input name="quantity" placeholder="e.g. 500 boxes / month" className={field} />
            </div>
            <div className="sm:col-span-2">
              <label className={label}>Requirement details</label>
              <textarea name="message" rows={4} placeholder="Size, micron, printing or any special requirement" className={field} />
            </div>
            <div className="sm:col-span-2">
              <button
                disabled={state === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-red px-7 py-3.5 font-semibold text-white transition-colors hover:bg-red-deep disabled:opacity-70"
              >
                {state === "sending" ? <Loader2 className="size-5 animate-spin" /> : "Submit enquiry"}
              </button>
              <p className="mt-3 text-center text-xs text-muted">We typically respond within one business day.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
