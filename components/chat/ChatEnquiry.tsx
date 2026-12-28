"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { products, waHref } from "@/lib/content";
import { leadSource } from "@/lib/leadSource";
import { track } from "@/lib/track";

/** Contact details inside the chat. Sent to the same place as the enquiry form (app/api/enquiry). */
export default function ChatEnquiry({ product, message, onSent, onLink }: { product: string; message: string; onSent: (name: string) => void; onLink: () => void }) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: window.location.pathname, source: { via: "website chat", ...leadSource() } }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "Could not send your enquiry.");
      track("enquiry_submitted", { product: data.product, page: window.location.pathname, place: "chat" });
      setState("done");
      onSent(data.name.trim().split(/\s+/)[0]);
    } catch (err) {
      setError(err instanceof TypeError ? "No connection. Please check your internet and try again." : err instanceof Error ? err.message : "Could not send your enquiry.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <p className="fade-in mt-3 flex w-fit items-center gap-2 rounded-lg border border-line bg-white px-4 py-3 text-[0.93rem] font-semibold text-navy">
        <CheckCircle2 className="size-5" strokeWidth={1.8} /> Enquiry sent
      </p>
    );
  }

  const field = "w-full rounded-md border border-line bg-white px-3 py-2.5 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-navy focus:ring-2 focus:ring-navy/10 sm:text-[0.92rem]";
  const label = "mb-1 block text-[0.8rem] font-medium text-ink";
  return (
    <form onSubmit={onSubmit} className="mt-3 grid gap-3 rounded-lg border border-line bg-white p-4">
      <div>
        <label className={label} htmlFor={id + "n"}>Full name *</label>
        <input required name="name" id={id + "n"} maxLength={120} autoComplete="name" className={field} />
      </div>
      <div>
        <label className={label} htmlFor={id + "p"}>Phone / WhatsApp *</label>
        <input required type="tel" name="phone" id={id + "p"} maxLength={40} autoComplete="tel" className={field} />
      </div>
      <div>
        <label className={label} htmlFor={id + "e"}>Email *</label>
        <input required type="email" name="email" id={id + "e"} maxLength={200} autoComplete="email" className={field} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={label} htmlFor={id + "c"}>Company</label>
          <input name="company" id={id + "c"} maxLength={160} autoComplete="organization" className={field} />
        </div>
        <div>
          <label className={label} htmlFor={id + "l"}>City / Country</label>
          <input name="country" id={id + "l"} maxLength={120} className={field} />
        </div>
      </div>
      <div>
        <label className={label} htmlFor={id + "r"}>Product</label>
        <select name="product" id={id + "r"} defaultValue={product} className={field}>
          <option>Not sure / multiple products</option>
          {products.map((p) => (
            <option key={p.slug}>{p.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor={id + "m"}>Requirement</label>
        <textarea name="message" id={id + "m"} rows={3} maxLength={3000} defaultValue={message} placeholder="Size, quantity, printing or any special requirement" className={field} />
      </div>
      {/* honeypot for spam bots — hidden from people and screen readers */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-ink/80">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0 accent-navy" />
        <span>
          I agree that Selmex may use these details to reply to my enquiry, as described in the{" "}
          <Link href="/privacy" onClick={onLink} className="font-medium text-navy underline underline-offset-2 hover:text-red">Privacy Policy</Link>.
        </span>
      </label>
      {error && (
        <p role="alert" className="rounded-md border border-red/30 bg-red-soft px-3 py-2.5 text-[0.86rem] text-red-deep">
          {error}{" "}
          <a href={waHref(`Hello Selmex, I need: ${product}. ${message}`)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">Send on WhatsApp instead</a>
        </p>
      )}
      <button disabled={state === "sending"} className="flex min-h-11 w-full items-center justify-center rounded-md bg-red px-5 py-2.5 font-semibold text-white transition-colors hover:bg-red-deep disabled:opacity-70">
        {state === "sending" ? <Loader2 className="size-5 animate-spin" /> : "Send enquiry"}
      </button>
    </form>
  );
}
