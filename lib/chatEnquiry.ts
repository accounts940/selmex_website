/**
 * The enquiry inside the chat, one short question at a time:
 * product → size → quantity → name → company → location → phone or email → check and send.
 * The name and one way to reach the customer are needed; everything else can be skipped.
 * Details the customer has already given ("500 rolls of 48 mm brown tape", "I am Rahul") are not asked again,
 * also not in a second enquiry in the same chat. They are kept only while the page is open.
 */
import { productCategories, products } from "@/lib/content";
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

/* ───────────── who is writing ───────────── */

export type Person = Pick<Details, "name" | "company" | "city" | "phone" | "email">;
/** words after "I am" / "this is" that do not start a name */
const NOT_NAME = /^(a|an|the|is|are|any\w*|some\w*|every\w*|who|which|where|when|why|my|our|your|in|on|at|of|for|from|to|not|no|here|it|what|how|so|very|just|also|still|only|now|new|sorry|sure|ok|okay|fine|good|bad|great|nice|happy|ready|able|unable|busy|back|confused|worried|urgent|wrong|right|correct|true|interested|based|located|planning|asking|going|having|(?:look|search|call|writ|buy|sell|try|us|mak|manufactur|pack|work|contact|enquir|inquir|deal|need|want|hop|wait|fac|gett|do)ing|need|want|purchase|sales|manager|owner|director|buyer|purchaser|dealer|distributor|trader|supplier|manufacturer|exporter|importer|contractor|customer|wholesaler|retailer|reseller|engineer|architect|electrician|painter|carpenter|student|designer|shopkeeper|tape|this|that|there|he|she|we|you|i|and|or)$/i;
/** after "from": a place, not a company */
const PLACE = /^(new delhi|delhi|ncr|noida|greater noida|gurgaon|gurugram|faridabad|ghaziabad|bahadurgarh|rohtak|sonipat|panipat|karnal|ambala|hisar|chandigarh|mohali|ludhiana|amritsar|jalandhar|jaipur|jodhpur|udaipur|kota|bhiwadi|alwar|agra|kanpur|lucknow|varanasi|meerut|moradabad|aligarh|dehradun|haridwar|baddi|shimla|jammu|srinagar|mumbai|navi mumbai|thane|pune|nagpur|nashik|aurangabad|ahmedabad|surat|vadodara|rajkot|vapi|indore|bhopal|raipur|ranchi|patna|kolkata|howrah|guwahati|bhubaneswar|hyderabad|secunderabad|visakhapatnam|vijayawada|bangalore|bengaluru|mysore|chennai|coimbatore|madurai|tirupur|hosur|kochi|cochin|goa|haryana|punjab|rajasthan|gujarat|maharashtra|karnataka|kerala|tamil nadu|telangana|andhra pradesh|uttar pradesh|up|uttarakhand|himachal|bihar|jharkhand|odisha|west bengal|assam|madhya pradesh|india|nepal|bangladesh|sri lanka|dubai|uae|uk|england|london|germany|france|italy|spain|europe|usa|america|canada|australia|singapore)\b/i;
const NAME = "[\\p{L}][\\p{L}.'-]*(?:\\s+(?!(?:and|from|of|i|we|want|need|looking|require|hai|here|speaking|my|chahiye|this|phone|mobile|email|company)\\b)[\\p{L}][\\p{L}.'-]*){0,3}";
const FROM = "(?:\\s+(?:hai|here|speaking))?(?:\\s*,?\\s*(?:from|of)\\s+([^,;\\n]+?)(?=\\s*(?:[,;\\n]|\\.(?:\\s|$)|$|\\b(?:and|i|we)\\b\\s+(?:i |we |want|need|am|are|require|looking))))?";
const SAID = new RegExp(`\\b(?:my (?:good )?name(?:\\s+is|'s|\\s*[:=-])?|mera na+m|name\\s*(?:is|[:=-]))\\s*(${NAME})${FROM}`, "iu");
const IAM = new RegExp(`(?:^|[,.;!]\\s*|\\b(?:hi|hello|hey|sir)\\s+)(?:i am|i'm|im|this is|myself)\\s+(${NAME})${FROM}(?=\\s*(?:$|[,.;!\\n]|(?:and|i|we)\\b))`, "iu");
const HERE = new RegExp(`^(?:(?:hi|hello|hey)[\\s,]+)?(${NAME})\\s+(?:here|this side|speaking)(?=\\s*(?:$|[,.;!]))()`, "iu");

/** "I am Rahul from ABC Traders, 98765 43210, need masking tape" → who it is, and `rest`: "need masking tape" */
export function personIn(raw: string, clear = false): { who: Person; rest: string } {
  const who: Person = {};
  let rest = raw;
  const m = [SAID, ...(clear ? [] : [IAM, HERE])].map((r) => rest.match(r)).find((x) => x && !NOT_NAME.test(x[1].split(/\s+/)[0]) && x[1].replace(/[^\p{L}]/gu, "").length > 1);
  if (m) {
    who.name = nice(tidy(m[1].replace(/[.\s-]+$/, ""), 120));
    if (m[2]) who[PLACE.test(m[2]) ? "city" : "company"] = tidy(m[2], 120);
    rest = rest.replace(m[0], " ");
  }
  const email = rest.match(EMAIL)?.[0];
  if (email) {
    who.email = tidy(email, 200);
    rest = rest.replace(email, " ");
  }
  const phone = rest.match(PHONE)?.[0];
  if (phone && realPhone(phone)) {
    who.phone = tidy(phone, 40);
    rest = rest.replace(phone, " ");
  }
  if (!Object.keys(who).length) return { who, rest: raw };
  rest = rest.replace(/\b(my |our )?(phone|mobile|contact|whatsapp|email|e-mail|mail)( (no|number|id|address))?\.?( is|\s*[:-])?\s*(?=[,;.]|$)/gi, " ").replace(/\s+/g, " ");
  return { who, rest: rest.replace(/^(?:[\s,;:.!&-]|\band\b)+|(?:[\s,;:&-]|\band\b)+$/gi, "").replace(/^(hi|hello|hey|sir|namaste)$/i, "") };
}

/** one or two words we do not know, e.g. "Nitish": perhaps a name */
export const maybeName = (raw: string) => {
  const t = raw.trim();
  return /^\p{L}[\p{L}.'-]+(\s+\p{L}[\p{L}.'-]*)?$/u.test(t) && !NOT_NAME.test(t.split(/\s+/)[0]) && !/\b(tapes?|films?|foams?|glue|sealants?|bags?|rolls?)\b/i.test(t) ? nice(t) : undefined;
};

/** what stays known when an enquiry has been sent */
export const personOf = (d: Details): Details => ({ name: d.name, company: d.company, city: d.city, phone: d.phone, email: d.email, skip: d.skip.filter((s) => s === "company" || s === "city") });

/* ───────────── asking ───────────── */

const first = (d: Details) => d.name?.split(" ")[0] ?? "";
const slugOf = (name?: string) => products.find((p) => p.name === name)?.slug;
const SKIP = { label: "Skip", act: "enquiry:skip" };
const CANCEL = { label: "Cancel enquiry", act: "enquiry:cancel" };

export function question(step: Step, d: Details, before = "", group = ""): Reply {
  const sure = d.product && d.product !== NOT_SURE ? d.product : "";
  const left = STEPS.filter((s) => !has(d, s)).length;
  const ask = (text: string, chips: Reply["chips"]): Reply => ({ about: `Your enquiry · ${left > 1 ? `${left} short questions` : "last question"}`, text: [before, text].filter(Boolean), chips });
  switch (step) {
    case "product":
      return group
        ? ask(`${group}: which one do you need?`, [...products.filter((p) => p.category === group).map((p) => ({ label: p.name, act: `enquiry:pick:${p.name}` })), { label: "Other groups", act: "enquiry:group:" }, CANCEL])
        : ask("Which product do you need? Type its name or pick a group.", [...productCategories.map((c) => ({ label: c, act: `enquiry:group:${c}` })), { label: "Not sure", act: "enquiry:skip" }, CANCEL]);
    case "size": {
      const [text, example] = sizeQuestion[slugOf(d.product) ?? ""] ?? ["Which size do you need? Width, length and thickness, whatever you know.", "25 mm wide, 33 m long"];
      return ask(`${sure && !before ? `${sure}, noted. ` : ""}${text} For example: ${example}.`, [{ label: "Not sure yet", act: "enquiry:skip" }, CANCEL]);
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
  let d: Details = { ...old, skip: [...old.skip] };
  // "my name is Rahul" is a name, whatever was asked
  if (step !== "name") {
    const { who, rest } = personIn(raw, step === "company" || step === "city");
    if (who.name) {
      d = { ...d, ...who };
      if (!rest || has(d, step)) return { d, again: `Thank you, ${first(d)}.` };
      raw = rest;
    }
  }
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
      if (company && !city.length && PLACE.test(company)) d.city ??= nice(tidy(company, 120));
      else if (company) d.company ??= tidy(company, 160);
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

/** start with everything the first message says and everything given earlier in this chat (`known`) */
export function begin(q: NonNullable<Reply["quote"]>, known: Details = { skip: [] }): Details {
  const f = pick(q.note ?? "");
  const who = personOf(known);
  // size, quantity and notes belong to one product
  const same = known.product === q.product || !known.product;
  const old: Details = same ? known : { skip: [] };
  const note = [...new Set([old.note, q.note])].filter(Boolean).join("\n") || undefined;
  return {
    ...who,
    product: q.product,
    note,
    size: f.size ?? old.size,
    quantity: f.quantity ?? old.quantity,
    phone: f.phone ?? who.phone,
    email: f.email ?? who.email,
    skip: [...who.skip, ...(q.skip ?? [])],
  };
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
