"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { waHref } from "@/lib/content";
import { enquiryBody, NOT_SURE, realPhone, sizeExample, type Details } from "@/lib/chatEnquiry";
import { leadSource } from "@/lib/leadSource";
import { track } from "@/lib/track";

type Field = "product" | "size" | "quantity" | "name" | "company" | "city" | "phone" | "email" | "note";
const LABELS: [Field, string][] = [
  ["product", "Product"],
  ["size", "Size"],
  ["quantity", "Quantity"],
  ["name", "Name"],
  ["company", "Company"],
  ["city", "Location"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["note", "Note"],
];
const BOX = "w-full rounded-md border border-line bg-white px-3 py-2 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-navy focus:ring-2 focus:ring-navy/10 sm:text-[0.9rem]";

/** The enquiry form in the chat: everything on one card, filled in with what the customer already said (app/api/enquiry). */
export default function ChatReview({ details, onSent, onChange, onExit, onLink }: { details: Details; onSent: (d: Details) => void; onChange: (d: Details) => void; onExit: () => void; onLink: () => void }) {
  const id = useId();
  const [d, setD] = useState<Details>({ ...details, product: details.product || (details.message ? undefined : NOT_SURE) });
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const put = (k: Field, value: string) => {
    const now = { ...d, [k]: value };
    setD(now);
    onChange(now);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state !== "idle") return;
    const form = new FormData(e.currentTarget);
    if (!d.name?.trim() || !(d.phone?.trim() || d.email?.trim())) return setError("Please add your name and a phone number or email.");
    if (d.phone?.trim() && !realPhone(d.phone)) return setError("Please check the phone number. It needs all 10 digits, or the country code.");
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiryBody(d), consent: form.get("consent"), website: form.get("website"), page: window.location.pathname, source: { via: "website chat", ...leadSource() } }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "Could not send your enquiry.");
      track("enquiry_submitted", { product: d.product ?? "", page: window.location.pathname, place: "chat" });
      setState("done");
      onSent(d);
    } catch (err) {
      setError(err instanceof TypeError ? "No connection. Please check your internet and try again." : err instanceof Error ? err.message : "Could not send your enquiry.");
      setState("idle");
    }
  }

  const rows = LABELS.filter(([k]) => d[k]);

  if (state === "done") {
    return (
      <div className="fade-in mt-3 rounded-lg border border-line bg-white px-4 py-3">
        <p className="mb-1 flex items-center gap-2 font-semibold text-navy">
          <CheckCircle2 className="size-5" strokeWidth={1.8} /> {d.sample ? "Sample request sent" : d.message ? "Message sent" : "Enquiry sent"}
        </p>
        <dl className="divide-y divide-line text-[0.9rem]">
          {rows.map(([k, label]) => (
            <div key={k} className="grid grid-cols-[30%_1fr] gap-3 py-2">
              <dt className="font-medium text-muted">{label}</dt>
              <dd className="min-w-0 whitespace-pre-wrap break-words text-ink">{d[k]}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  const field = (k: Field, label: string, hint = "", more: React.InputHTMLAttributes<HTMLInputElement> = {}, wide = false) => (
    <div className={wide ? "min-[360px]:col-span-2" : ""}>
      <label className="mb-1 block text-[0.8rem] font-medium text-ink" htmlFor={id + k}>{label}</label>
      <input id={id + k} value={d[k] ?? ""} placeholder={hint} autoComplete="off" maxLength={k === "phone" ? 40 : 120} onChange={(e) => put(k, e.target.value)} className={BOX} {...more} />
    </div>
  );

  const whatsapp = `Hello Selmex, I have an enquiry.\n${rows.map(([k, label]) => `${label}: ${d[k]}`).join("\n")}`;
  return (
    <form onSubmit={onSubmit} className="mt-3 rounded-lg border border-line bg-white p-4">
      <div className="grid gap-x-3 gap-y-2.5 min-[360px]:grid-cols-2">
        {d.message ? (
          <div className="min-[360px]:col-span-2">
            <label className="mb-1 block text-[0.8rem] font-medium text-ink" htmlFor={id + "note"}>Your message</label>
            <textarea id={id + "note"} rows={3} value={d.note ?? ""} maxLength={1000} onChange={(e) => put("note", e.target.value)} className={`${BOX} resize-none leading-snug`} />
          </div>
        ) : (
          <>
            {field("product", "Product", "", {}, true)}
            {field("size", "Size", sizeExample(d))}
            {field("quantity", d.sample ? "Expected order" : "Quantity", "20 boxes")}
          </>
        )}
        {field("name", "Name *", "", { required: true, autoComplete: "name" })}
        {field("company", "Company", "", { autoComplete: "organization" })}
        {field("phone", "Phone *", "", { type: "tel", autoComplete: "tel" })}
        {field("city", "Location", "City, state", { autoComplete: "address-level2" })}
        {field("email", "Email (or phone, one is enough)", "", { type: "email", autoComplete: "email", maxLength: 200 }, true)}
      </div>
      {/* honeypot for spam bots — hidden from people and screen readers */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label className="mt-3 flex items-start gap-2.5 text-[0.8rem] leading-snug text-ink/80">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0 accent-navy" />
        <span>
          I agree that Selmex may use these details to reply to me, as described in the{" "}
          <Link href="/privacy" onClick={onLink} className="font-medium text-navy underline underline-offset-2 hover:text-red">Privacy Policy</Link>.
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-3 rounded-md border border-red/30 bg-red-soft px-3 py-2.5 text-[0.86rem] text-red-deep">
          {error}{" "}
          <a href={waHref(whatsapp)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">Send on WhatsApp instead</a>
        </p>
      )}
      <div className="mt-3 flex gap-2.5">
        <button type="button" onClick={onExit} disabled={state === "sending"} className="min-h-11 shrink-0 rounded-md border border-navy/25 bg-white px-3.5 text-[0.9rem] font-semibold text-navy transition-colors hover:border-navy hover:bg-blue-soft disabled:opacity-60">
          Exit enquiry
        </button>
        <button disabled={state === "sending"} className="flex min-h-11 flex-1 items-center justify-center rounded-md bg-red px-3 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-red-deep disabled:opacity-70">
          {state === "sending" ? <Loader2 className="size-5 animate-spin" /> : d.sample ? "Request sample" : d.message ? "Send message" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
