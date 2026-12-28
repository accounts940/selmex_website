import { NextResponse } from "next/server";
import { emailConfigured, sendEnquiryEmails, type Lead } from "@/lib/email";

/**
 * Quote enquiry:
 *  1. saved to Supabase (table public.enquiries — see supabase/enquiries.sql), and
 *  2. emailed to the sales team (+ optional thank-you to the customer) — see lib/email.ts.
 * The enquiry succeeds if at least one of the two works, so no lead is lost.
 * Keys stay on the server (.env.local / Vercel env). The anon key can only INSERT, never read.
 */

const LIMITS: Record<string, number> = {
  name: 120,
  company: 160,
  email: 200,
  phone: 40,
  buyerType: 80,
  product: 120,
  industry: 80,
  country: 120,
  quantity: 120,
  message: 3000,
};

// very small in-memory rate limit (per server instance). Many customers can share one internet address (offices,
// mobile networks), so an address may send 30 in 10 minutes and the same person 5. Only enquiries that were really
// sent count: a typing mistake or a failed try never blocks a customer.
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
const recent = (key: string) => (hits.get(key) ?? []).filter((t) => Date.now() - t < WINDOW);
const limited = (ip: string, person: string) => recent(`ip ${ip}`).length >= 30 || recent(`who ${person}`).length >= 5;
function count(ip: string, person: string) {
  if (hits.size > 5000) for (const k of hits.keys()) if (!recent(k).length) hits.delete(k);
  for (const key of [`ip ${ip}`, `who ${person}`]) hits.set(key, [...recent(key), Date.now()]);
}

/** Insert into Supabase. If the table is missing a newer column, fold that value into the message and retry. */
async function save(row: Record<string, string | null>) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return false;

  const r = { ...row };
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/enquiries`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(r),
      cache: "no-store",
    });
    if (res.ok) return true;
    const err = await res.text();
    const col = err.match(/'(\w+)' column/)?.[1];
    if (!col || !(col in r) || col === "message") {
      console.error("[enquiry] Supabase insert failed", res.status, err);
      return false;
    }
    const v = r[col];
    delete r[col];
    if (v) r.message = `[${col}: ${v}]${r.message ? "\n" + r.message : ""}`.slice(0, 3000);
  }
  return false;
}

export async function POST(req: Request) {
  const dbReady = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);
  if (!dbReady && !emailConfigured()) {
    console.error("[enquiry] neither Supabase nor email (Resend) is configured in .env.local");
    return NextResponse.json({ error: "Enquiry service is not configured yet." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // honeypot: real visitors never fill this hidden field
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // DPDP Act 2023: an enquiry is accepted only with the visitor's explicit consent (form checkbox)
  if (body.consent !== "on" && body.consent !== true) {
    return NextResponse.json({ error: "Please tick the consent box so we can reply to your enquiry." }, { status: 400 });
  }

  const clean: Record<string, string> = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = typeof body[k] === "string" ? (body[k] as string).trim() : "";
    clean[k] = v.slice(0, max);
  }
  // a name and one way to reply are needed (the chat assistant accepts a phone number or an email)
  const phoneOk = clean.phone.replace(/\D/g, "").length >= 6;
  if (!clean.name || (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) || (!clean.email && !phoneOk)) {
    return NextResponse.json({ error: "Please give your name and a valid phone number or email." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const person = clean.phone.replace(/\D/g, "").slice(-10) || clean.email.toLowerCase();
  if (limited(ip, person)) {
    return NextResponse.json({ error: "We already have several enquiries from you, and our team will contact you soon. For anything urgent, please call us." }, { status: 429 });
  }

  // lead source: only short string values from a plain object
  let leadSource: string | null = null;
  if (body.source && typeof body.source === "object" && !Array.isArray(body.source)) {
    const src = Object.fromEntries(
      Object.entries(body.source as Record<string, unknown>)
        .filter(([k, v]) => /^[a-z_]{1,20}$/.test(k) && typeof v === "string")
        .slice(0, 6)
        .map(([k, v]) => [k, (v as string).slice(0, 300)]),
    );
    if (Object.keys(src).length) leadSource = JSON.stringify(src).slice(0, 600);
  }

  const row: Lead & Record<string, string | null> = {
    name: clean.name,
    company: clean.company || null,
    email: clean.email,
    phone: clean.phone,
    buyer_type: clean.buyerType || null,
    product: clean.product || null,
    industry: clean.industry || null,
    country: clean.country || null,
    quantity: clean.quantity || null,
    message: clean.message || null,
    source_page: typeof body.page === "string" ? body.page.slice(0, 300) : null,
    lead_source: leadSource,
  };

  const [saved, emailed] = await Promise.all([save(row), sendEnquiryEmails(row)]);

  if (!saved && !emailed) {
    return NextResponse.json({ error: "Could not send your enquiry. Please try again or call us." }, { status: 502 });
  }
  count(ip, person);
  return NextResponse.json({ ok: true });
}
