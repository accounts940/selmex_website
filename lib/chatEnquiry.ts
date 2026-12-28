/**
 * The enquiry inside the chat, one short question at a time:
 * product → size → quantity → name → company → location → phone or email → check and send.
 * The name and one way to reach the customer are needed; everything else can be skipped.
 * Details the customer has already given ("500 rolls of 48 mm brown tape") are not asked again.
 */
import { featuredProducts, products } from "@/lib/content";
import { sizeQuestion } from "@/lib/chatRange";
import { namedProducts, type Reply } from "@/lib/chat";

export type Step = "product" | "size" | "quantity" | "name" | "company" | "city" | "contact";
export type Details = { product?: string; size?: string; quantity?: string; name?: string; company?: string; city?: string; phone?: string; email?: string; note?: string; skip: Step[] };

export const NOT_SURE = "Not sure / multiple products";
const STEPS: Step[] = ["product", "size", "quantity", "name", "company", "city", "contact"];
const has = (d: Details, s: Step) => d.skip.includes(s) || (s === "contact" ? Boolean(d.phone || d.email) : Boolean(d[s]));
export const nextStep = (d: Details): Step | undefined => STEPS.find((s) => !has(d, s));

/* ───────────── reading what the customer types ───────────── */

const EMAIL = /[^\s@,;<>()]+@[^\s@,;<>()]+\.[a-z]{2,}/i;
const PHONE = /(?:\+|\b)\d(?:[\s().-]{0,2}\d){7,14}\b/;
const UNIT = "rolls?|pcs?|pieces?|nos?|units?|box(?:es)?|cartons?|ctns?|kgs?|kilos?|tons?|tonnes?|sheets?|cans?|tubes?|cartridges?|bags?|pouches|sets?|pallets?|jumbos?";
const QUANTITY = new RegExp(`\\b\\d[\\d,]*(?:\\s*(?:-|to)\\s*\\d[\\d,]*)?\\s*(?:jumbo\\s+)?(?:${UNIT})\\b(?:\\s*(?:/|per|a|each|every)\\s*(?:month|week|year|day))?(?:\\s+(?:monthly|weekly|yearly))?`, "i");
const MEASURE = "\\d+(?:\\.\\d+)?\\s*(?:mm|cm|inch(?:es)?|in(?=\\s*[x×*])|\"|mtrs?|met(?:er|re)s?|m|microns?|mic|gsm|ft|feet)(?![a-z])";
const SIZE = new RegExp(`(?:\\d+(?:\\.\\d+)?\\s*[x×*]\\s*)*${MEASURE}(?:\\s*[x×*,]?\\s*(?:${MEASURE}|\\d+(?:\\.\\d+)?(?=\\s*(?:$|[,;]))))*|\\b\\d+(?:\\.\\d+)?\\s*[x×*]\\s*\\d+(?:\\.\\d+)?(?:\\s*[x×*]\\s*\\d+)?`, "i");

const digits = (s: string) => s.replace(/\D/g, "");
const realPhone = (s: string) => {
  const n = digits(s).length;
  return n <= 15 && (n >= 10 || (s.trim().startsWith("+") && n >= 8));
};

type Found = { email?: string; phone?: string; quantity?: string; size?: string; rest: string };
/** take phone, email, quantity and size out of a sentence */
export function pick(text: string): Found {
  let rest = text;
  const take = (r: RegExp) => {
    const m = rest.match(r)?.[0];
    if (m) rest = rest.replace(m, " ");
    return m?.trim();
  };
  const email = take(EMAIL);
  const quantity = take(QUANTITY);
  const size = take(SIZE);
  const phone = rest.match(PHONE)?.[0];
  if (phone && realPhone(phone)) rest = rest.replace(phone, " ");
  return { email, quantity, size, phone: phone && realPhone(phone) ? phone.trim() : undefined, rest: rest.replace(/\s+/g, " ").replace(/^[\s,;:.&-]+|[\s,;:&-]+$/g, "") };
}

const tidy = (s: string, max: number) => s.trim().replace(/\s+/g, " ").slice(0, max);
const isSkip = (s: string) => /^\s*(skip|no|none|nil|na|n\/a|nahi|nahin|nope|-+|not (sure|decided|now|yet)( yet)?|do(n'?| no)t (know|have)( one| any)?|no (idea|company|need)|any|anything|pata nahi|later)\s*[.!]*\s*$/i.test(s);
const nice = (s: string) => (s === s.toLowerCase() ? s.replace(/(^|[\s.'-])([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase()) : s);

/* ───────────── asking ───────────── */

const first = (d: Details) => d.name?.split(" ")[0] ?? "";
const slugOf = (name?: string) => products.find((p) => p.name === name)?.slug;
const SKIP = { label: "Skip", act: "enquiry:skip" };
const CANCEL = { label: "Cancel enquiry", act: "enquiry:cancel" };

export function question(step: Step, d: Details, before = ""): Reply {
  const sure = d.product && d.product !== NOT_SURE ? d.product : "";
  const n = STEPS.indexOf(step);
  const ask = (text: string, chips: Reply["chips"]): Reply => ({ about: n ? `Your enquiry · ${n} of 6` : undefined, text: [before, text].filter(Boolean), chips });
  switch (step) {
    case "product":
      return ask("Which product do you need? Type its name or pick one.", [...featuredProducts.map((p) => ({ label: p.name, act: `enquiry:pick:${p.name}` })), { label: "Not sure", act: "enquiry:skip" }, CANCEL]);
    case "size": {
      const [text, example] = sizeQuestion[slugOf(d.product) ?? ""] ?? ["Which size do you need? Width, length and thickness, whatever you know.", "25 mm wide, 33 m long"];
      return ask(`${sure ? `${sure}, noted. ` : ""}${text} For example: ${example}.`, [{ label: "Not sure yet", act: "enquiry:skip" }, CANCEL]);
    }
    case "quantity":
      return ask("How much do you need? For example: 500 rolls, or 200 rolls a month.", [{ label: "Not decided yet", act: "enquiry:skip" }, CANCEL]);
    case "name":
      return ask("May I have your name?", [CANCEL]);
    case "company":
      return ask(`Thank you, ${first(d)}. What is your company name?`, [SKIP, CANCEL]);
    case "city":
      return ask("Where are you located? City and state, or country.", [SKIP, CANCEL]);
    case "contact":
      return ask(before ? "Your phone number or email, please." : "How can our sales team reach you? Type your phone number or email. One is enough, both are welcome.", [CANCEL]);
  }
}

/* ───────────── taking an answer ───────────── */

/** Put the answer to `step` into the details. `again` is set when the question has to be asked once more. */
export function take(step: Step, raw: string, old: Details): { d: Details; again?: string } {
  const d: Details = { ...old, skip: [...old.skip] };
  const f = pick(raw);
  // anything recognisable is kept, whichever question it answers
  if (f.email) d.email = tidy(f.email, 200);
  if (f.phone && step !== "quantity" && step !== "size") d.phone = tidy(f.phone, 40);
  const skip = () => (d.skip.push(step), { d });
  if (isSkip(raw) && step !== "name" && step !== "contact") return skip();

  switch (step) {
    case "product": {
      const names = namedProducts(raw);
      if (f.quantity) d.quantity ??= f.quantity;
      if (f.size) d.size ??= f.size;
      d.product = tidy(names.length ? names.join(", ") : f.rest || raw, 120);
      return { d };
    }
    case "size":
      if (f.quantity) {
        d.quantity = tidy(f.quantity, 120);
        const size = tidy([f.size, f.rest].filter(Boolean).join(", "), 300);
        if (!f.size && !/[a-z]{3}/i.test(f.rest)) return { d, again: "Quantity noted." };
        d.size = size;
      } else d.size = tidy(raw, 300);
      return { d };
    case "quantity":
      d.quantity = tidy(raw, 120);
      return { d };
    case "name": {
      const text = f.rest.replace(/^(hi|hello|hey|yes|sure|ok(ay)?)[\s,!.]+/i, "").replace(/^(my name is|mera naam|name is|name|i am|i'm|im|this is|it is|it's|myself)\s*[:-]?\s+/i, "").replace(/\s+(hai|here|speaking)$/i, "");
      if (isSkip(raw) || (text.match(/\p{L}/gu) ?? []).length < 2) return { d, again: d.phone || d.email ? "Thank you, noted." : isSkip(raw) ? "I only need a name, so that our team knows whom to ask for." : "Sorry, I did not catch that." };
      const [name, company, ...city] = text.split(/\s*(?:,|;|\n|\s+from\s+)\s*/i).filter(Boolean);
      d.name = nice(tidy(name, 120));
      if (company) d.company ??= tidy(company, 160);
      if (city.length) d.city ??= tidy(city.join(", "), 120);
      return { d };
    }
    case "company": {
      const text = f.rest.replace(/^(my |our |the )?(company|firm|company name|firm name)( name)?( is| -|:)?\s+/i, "");
      if (!text) return { d, again: "Thank you, noted." };
      d.company = tidy(text, 160);
      return { d };
    }
    case "city": {
      const text = f.rest.replace(/^(i am|i'm|we are|we're|located|based|from|in|at)( (located|based|from|in|at))*\s+/i, "");
      if (!text) return { d, again: "Thank you, noted." };
      d.city = nice(tidy(text, 120));
      return { d };
    }
    case "contact":
      if (d.phone || d.email) return { d };
      return {
        d,
        again: /@/.test(raw) ? "That email address does not look complete." : /\d/.test(raw) ? "That number looks too short. Please type it with all 10 digits, or with the country code." : "I need one way to reach you, or our team cannot reply.",
      };
  }
}

/** start with everything the first message already says */
export function begin(q: NonNullable<Reply["quote"]>): Details {
  const f = pick(q.note ?? "");
  return { product: q.product, note: q.note, size: f.size, quantity: f.quantity, phone: f.phone, email: f.email, skip: [...(q.skip ?? [])] };
}

/** what is sent to app/api/enquiry */
export const enquiryBody = (d: Details) => ({
  name: d.name ?? "",
  company: d.company ?? "",
  email: d.email ?? "",
  phone: d.phone ?? "",
  product: d.product || NOT_SURE,
  quantity: d.quantity ?? "",
  country: d.city ?? "",
  message: [d.size && `Size: ${d.size}`, d.note].filter(Boolean).join("\n").slice(0, 3000),
});
