"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, PencilLine } from "lucide-react";
import { waHref } from "@/lib/content";
import { enquiryBody, NOT_SURE, type Details } from "@/lib/chatEnquiry";
import { leadSource } from "@/lib/leadSource";
import { track } from "@/lib/track";

type Field = "product" | "size" | "quantity" | "name" | "company" | "city" | "phone" | "email" | "note";
const FIELDS: [Field, string, string?][] = [
  ["product", "Product"],
  ["size", "Size"],
  ["quantity", "Quantity"],
  ["name", "Name *", "name"],
  ["company", "Company", "organization"],
  ["city", "Location"],
  ["phone", "Phone", "tel"],
  ["email", "Email", "email"],
  ["note", "Note"],
];

/** The last step of the chat enquiry: check the details, change them if needed, agree and send (app/api/enquiry). */
export default function ChatReview({ details, onSent, onChange, onLink }: { details: Details; onSent: (d: Details) => void; onChange: (d: Details) => void; onLink: () => void }) {
  const id = useId();
  const [d, setD] = useState<Details>({ ...details, product: details.product || NOT_SURE });
  const [edit, setEdit] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state !== "idle") return;
    const form = new FormData(e.currentTarget);
    if (!d.name?.trim() || !(d.phone?.trim() || d.email?.trim())) {
      setEdit(true);
      return setError("Please add your name and a phone number or email.");
    }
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

  const rows = FIELDS.filter(([k]) => d[k]);
  const list = (
    <dl className="divide-y divide-line text-[0.9rem]">
      {rows.map(([k, label]) => (
        <div key={k} className="grid grid-cols-[30%_1fr] gap-3 py-2">
          <dt className="font-medium text-muted">{label.replace(" *", "")}</dt>
          <dd className="min-w-0 break-words text-ink">{d[k]}</dd>
        </div>
      ))}
    </dl>
  );

  if (state === "done") {
    return (
      <div className="fade-in mt-3 rounded-lg border border-line bg-white px-4 py-3">
        <p className="mb-1 flex items-center gap-2 font-semibold text-navy">
          <CheckCircle2 className="size-5" strokeWidth={1.8} /> Enquiry sent
        </p>
        {list}
      </div>
    );
  }

  const whatsapp = `Hello Selmex, I have an enquiry.\n${rows.map(([k, label]) => `${label.replace(" *", "")}: ${d[k]}`).join("\n")}`;
  return (
    <form onSubmit={onSubmit} className="mt-3 rounded-lg border border-line bg-white p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="font-display text-[1.02rem] font-semibold text-navy-ink">Your enquiry</p>
        <button type="button" onClick={() => setEdit(!edit)} className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-[0.88rem] font-semibold text-navy transition-colors hover:text-red">
          <PencilLine className="size-4" /> {edit ? "Done" : "Change"}
        </button>
      </div>
      {edit ? (
        <div className="grid gap-3">
          {FIELDS.filter(([k]) => k !== "note" || d.note).map(([k, label, fill]) => (
            <div key={k}>
              <label className="mb-1 block text-[0.8rem] font-medium text-ink" htmlFor={id + k}>{label}</label>
              <input
                id={id + k}
                value={d[k] ?? ""}
                required={k === "name"}
                type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                autoComplete={fill ?? "off"}
                maxLength={k === "note" ? 1000 : k === "phone" ? 40 : 120}
                onChange={(e) => {
                  const now = { ...d, [k]: e.target.value };
                  setD(now);
                  onChange(now);
                }}
                className="w-full rounded-md border border-line bg-white px-3 py-2.5 text-base text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/10 sm:text-[0.92rem]"
              />
            </div>
          ))}
        </div>
      ) : (
        list
      )}
      {/* honeypot for spam bots — hidden from people and screen readers */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label className="mt-3 flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-ink/80">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0 accent-navy" />
        <span>
          I agree that Selmex may use these details to reply to my enquiry, as described in the{" "}
          <Link href="/privacy" onClick={onLink} className="font-medium text-navy underline underline-offset-2 hover:text-red">Privacy Policy</Link>.
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-3 rounded-md border border-red/30 bg-red-soft px-3 py-2.5 text-[0.86rem] text-red-deep">
          {error}{" "}
          <a href={waHref(whatsapp)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">Send on WhatsApp instead</a>
        </p>
      )}
      <button disabled={state === "sending"} className="mt-3 flex min-h-11 w-full items-center justify-center rounded-md bg-red px-5 py-2.5 font-semibold text-white transition-colors hover:bg-red-deep disabled:opacity-70">
        {state === "sending" ? <Loader2 className="size-5 animate-spin" /> : "Send enquiry"}
      </button>
    </form>
  );
}
