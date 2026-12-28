/**
 * The enquiry inside the chat. It is kept short: the product (only if we do not know it yet), then one small form with
 * everything else (components/chat/ChatReview.tsx). The customer can also type it all in one message:
 * "Rahul, ABC Traders, Delhi, 98765 43210, 48 mm x 65 m, 500 rolls".
 * The name and one way to reach the customer are needed; everything else is optional.
 * Details the customer has already given are filled in, also in a second enquiry in the same chat.
 * They are kept only while the page is open.
 */
import { productCategories, products } from "@/lib/content";
import { BOPP_MIN_BOXES } from "@/lib/chatOrder";
import { sizeQuestion } from "@/lib/chatRange";
import { namedProducts, type Reply } from "@/lib/chat";

/** `message`: a question or complaint for our team, so no product, size or quantity is asked */
export type Details = { product?: string; size?: string; quantity?: string; name?: string; company?: string; city?: string; phone?: string; email?: string; note?: string; message?: boolean; sample?: boolean };

export const NOT_SURE = "Not sure / multiple products";
/** a name and one way to reply: nothing more has to be asked */
export const complete = (d: Details) => Boolean(d.name && (d.phone || d.email));

/* ───────────── reading what the customer types ───────────── */

const EMAIL = /[^\s@,;<>()]+@[^\s@,;<>()]+\.[a-z]{2,}/i;
const PHONE = /(?:\+|\b)\d(?:[\s().-]{0,2}\d){7,14}\b/;
// no "look behind" in these patterns: iPhones before iOS 16.4 cannot read it, and the chat would not open
const MOBILE = /(?:\+\d{1,3}[\s-]|^|[^\d.])\d{5}[\s-]?\d{5}(?![\d.])/;
const UNIT = "rolls?|pcs?|pieces?|nos?|units?|box(?:es)?|cartons?|ctns?|kgs?|kilos?|tons?|tonnes?|sheets?|cans?|tubes?|cartridges?|bags?|pouches|sets?|pallets?|jumbos?";
const QUANTITY = new RegExp(`\\b\\d[\\d,]*(?:\\s*(?:-|to)\\s*\\d[\\d,]*)?\\s*(?:jumbo\\s+)?(?:${UNIT})\\b(?:\\s*(?:/|per|a|each|every)\\s*(?:month|week|year|day))?(?:\\s+(?:monthly|weekly|yearly))?`, "i");
const MEASURE = "\\d+(?:\\.\\d+)?\\s*(?:mm|cm|inch(?:es)?|in(?=\\s*[x×*])|\"|mtrs?|met(?:er|re)s?|m|microns?|mic|gsm|ft|feet)(?![a-z])";
const SIZE = new RegExp(`(?:\\d+(?:\\.\\d+)?\\s*[x×*]\\s*)*${MEASURE}(?:\\s*[x×*,]?\\s*(?:${MEASURE}|\\d+(?:\\.\\d+)?(?=\\s*(?:$|[,;]))))*|\\b\\d+(?:\\.\\d+)?\\s*[x×*]\\s*\\d+(?:\\.\\d+)?(?:\\s*[x×*]\\s*\\d+)?`, "i");

const THICK = /\b\d+(?:\.\d+)?\s*(?:microns?|mic|gsm)\b/i;

const digits = (s: string) => s.replace(/\D/g, "");
export const realPhone = (s: string) => {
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
  // a 10-digit number first, so that "25 mm, 98765 43210" is not read as a size
  const mobile = take(MOBILE)?.replace(/^[^\d+]+/, "");
  const quantity = take(QUANTITY);
  let size = take(SIZE);
  // "3 inch x 65 m brown tape 38 mic": the thickness often comes later
  const thick = size && !/mic|gsm/i.test(size) ? take(THICK) : undefined;
  if (thick) size = `${size}, ${thick}`;
  const other = mobile ? undefined : rest.match(PHONE)?.[0];
  if (other && realPhone(other)) rest = rest.replace(other, " ");
  return { email, quantity, size, phone: mobile ?? (other && realPhone(other) ? other.trim() : undefined), rest: rest.replace(/\s+/g, " ").replace(/^[\s,;:.&-]+|[\s,;:&-]+$/g, "") };
}

const tidy = (s: string, max: number) => s.trim().replace(/\s+/g, " ").slice(0, max);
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
export const personOf = (d: Details): Details => ({ name: d.name, company: d.company, city: d.city, phone: d.phone, email: d.email });

/* ───────────── asking ───────────── */

export const CANCEL = { label: "Exit enquiry", act: "enquiry:cancel" };
export const BACK = { label: "Continue my enquiry", act: "enquiry:card" };

/** the only question before the form */
export function askProduct(before = "", group = ""): Reply {
  const ask = (text: string, chips: Reply["chips"]): Reply => ({ about: "Your enquiry", text: [before, text].filter(Boolean), chips });
  return group
    ? ask(`${group}: which one do you need?`, [...products.filter((p) => p.category === group).map((p) => ({ label: p.name, act: `enquiry:pick:${p.name}` })), { label: "Other groups", act: "enquiry:group:" }, CANCEL])
    : ask("Which product do you need? Type its name or pick a group.", [...productCategories.map((c) => ({ label: c, act: `enquiry:group:${c}` })), { label: "Not sure", act: `enquiry:pick:${NOT_SURE}` }, CANCEL]);
}

const productOf = (d: Details) => products.find((p) => p.name === d.product);
/** example shown in the empty size box */
export const sizeExample = (d: Details) => sizeQuestion[productOf(d)?.slug ?? ""]?.[1] ?? "25 mm wide, 33 m long";

/** the text above the form */
export function formText(d: Details, before = ""): string {
  const first = d.name?.split(" ")[0];
  const send = d.sample ? "Request sample" : d.message ? "Send message" : "Send enquiry";
  const text = complete(d)
    ? `Thank you, ${first}. Please check your details and press "${send}".`
    : d.message
      ? "Please add your name and a phone number or email, and our team will reply to you."
      : `${first ? `Thank you, ${first}. ` : ""}Please fill in this short form, or type all the details here in one message. ${d.sample ? "Our team will then arrange your sample." : "Our sales team will then send you a quotation."}`;
  const boxes = productOf(d)?.slug === "bopp-packaging-tape" ? d.quantity?.match(/^(\d+)\s*(?:box(?:es)?|cartons?|ctns?)$/i)?.[1] : undefined;
  const small = boxes && Number(boxes) < BOPP_MIN_BOXES ? ` Please note: our minimum order for BOPP tape is ${BOPP_MIN_BOXES} boxes.` : "";
  return `${before ? `${before} ` : ""}${text}${small}`;
}

/* ───────────── taking what the customer types ───────────── */

const PLACE_INSIDE = new RegExp(PLACE.source.slice(1).replace("|up|", "|"), "i");
const FIRM = /\b(traders?|trading|enterprises?|industr(y|ies)|exports?|imports?|pvt|private|ltd|limited|llp|inc|corp|co|company|packaging|packers|electronics?|electricals?|international|solutions?|associates|agenc(y|ies)|store|stores|group|sons|brothers|textiles?|pharma\w*|logistics|foods?|works|m\/s)\b/i;
const LABEL = /^(name|company|firm|city|location|address|place)(?: name)?\s*(?:is|[:=-])\s*/i;

const POLITE = /^(?:(?:hi|hello|hey|dear|sir|madam|mam|ji|namaste|please|pls|ok|okay|yes|thanks|thank you|and|here (?:is|are)|my details(?: are)?|details)\b[\s:.!-]*)+/i;
/** words that belong to the order, not to a person: "brown", "i need" */
const ORDER_WORDS = /^(?:(?:brown|transparent|clear|white|black|red|blue|green|yellow|grey|gray|silver|golden|orange|milky|printed|plain|colou?r|with|logo|tapes?|size|thick|thickness|wide|width|long|length|quantity|qty|of|for|x|i|we|need|want|require|required|order|send|place|an?|the|please|and|per|month)(?:\s+|$))+$/i;
const COLOURS = /\b(brown|transparent|clear|white|black|red|blue|green|yellow|grey|gray|silver|golden|orange|milky|printed|plain)\b/gi;

/** Put everything recognisable of a message into the form. `changed` is false when there was nothing for the form. */
export function addTyped(message: string, old: Details): { d: Details; changed: boolean } {
  const raw = message.replace(/\s*\n+\s*/g, ", ").replace(POLITE, "");
  const { who, rest } = personIn(raw);
  const f = pick(rest);
  const d: Details = { ...old, ...who };
  if (f.email) d.email = tidy(f.email, 200);
  if (f.phone) d.phone = tidy(f.phone, 40);
  if (!d.message) {
    if (f.quantity) d.quantity = tidy(f.quantity, 120);
    if (f.size) d.size = tidy(f.size, 300);
  }
  let changed = Boolean(Object.keys(who).length || f.email || f.phone || (!d.message && (f.quantity || f.size)));

  const names = d.message ? [] : namedProducts(f.rest);
  if (names.length) {
    const more = names.filter((n) => !old.product?.includes(n));
    // another product in the same enquiry: keep both, and the customer's own words
    if (more.length && old.product && old.product !== NOT_SURE) {
      if (!changed && !/\b(also|and|add|plus|both|too|aur|bhi)\b/i.test(raw)) return { d: old, changed: false };
      return { d: { ...d, size: old.size ?? d.size, quantity: old.quantity ?? d.quantity, product: tidy([old.product, ...more].join(", "), 120), note: [old.note, raw].filter(Boolean).join("\n") }, changed: true };
    }
    if (more.length) d.product = tidy(more.join(", "), 120);
    return { d, changed: changed || more.length > 0 };
  }

  // "nitish, mexsel, delhi india, 9315986800"
  const parts = f.rest.split(/\s*[,;\n|]+\s*|\s+(?:from|of)\s+/i).map((p) => p.replace(POLITE, "").replace(/\s+(hai|here|speaking|this side)$/i, "").trim()).filter((p) => {
    if (!ORDER_WORDS.test(p)) return /\p{L}{2}/u.test(p);
    const colours = p.match(COLOURS)?.join(" ");
    if (f.size && colours) d.size = tidy(`${d.size}, ${colours}`, 300);
    return false;
  });
  if (!parts.length || (parts.length < 2 && !changed && !LABEL.test(parts[0]))) return { d, changed };
  if (parts.length > 5 || parts.some((p) => p.split(/\s+/).length > 6)) return { d, changed };
  // no commas: "nitish mexsel delhi india"
  if (parts.length === 1 && !LABEL.test(parts[0])) {
    const at = parts[0].match(new RegExp(`\\s${PLACE_INSIDE.source}.*$`, "i"));
    if (at) parts.splice(0, 1, parts[0].slice(0, at.index).trim(), at[0].trim());
  }
  let city = "";
  for (const part of parts) {
    const label = part.match(LABEL)?.[1].toLowerCase();
    const text = tidy(part.replace(LABEL, ""), 120);
    if (label ? /city|location|address|place/.test(label) : PLACE.test(text)) city = city ? `${city}, ${nice(text)}` : nice(text);
    else if (label ? /company|firm/.test(label) : FIRM.test(text) && !old.company) d.company = text;
    else if (label === "name" || (!d.name && !NOT_NAME.test(text.split(/\s+/)[0]))) d.name = nice(text);
    else if (!d.company) d.company = text;
    else if (!d.city && !city) city = nice(text);
    else continue;
    changed = true;
  }
  if (city) d.city = tidy(city, 120);
  return { d, changed };
}

/** one short answer that nothing else explains, while the form is open: the first empty box of name, company, city */
export function addWord(raw: string, d: Details): Details | undefined {
  const text = tidy(raw.replace(/[.!]+$/, ""), 120);
  if (d.message || !text.replace(POLITE, "") || /^(no|not|done|sent|good|great|nice|fine|bye|later|skip|what|wait|help)\b/i.test(text) || text.split(" ").length > 4 || !/^[\p{L}\p{N}][\p{L}\p{N}\s.&'/-]*$/u.test(text)) return;
  if (PLACE.test(text)) return { ...d, city: nice(text) };
  if (!d.name) return maybeName(text) ? { ...d, name: maybeName(text) } : undefined;
  if (!d.company) return { ...d, company: text };
  return d.city ? undefined : { ...d, city: nice(text) };
}

/** start with everything the first message says and everything given earlier in this chat (`known`) */
export function begin(q: NonNullable<Reply["quote"]>, known: Details = {}): Details {
  const f = pick(q.note ?? "");
  const who = personOf(known);
  const person = { ...who, phone: f.phone ?? who.phone, email: f.email ?? who.email };
  if (q.message) return { ...person, note: q.note, product: q.product, message: true };
  // size, quantity and notes belong to one product
  const old: Details = !known.message && (known.product === q.product || !known.product) ? known : {};
  return {
    ...person,
    product: q.product,
    sample: q.sample || old.sample,
    note: [...new Set([old.note, q.note])].filter(Boolean).join("\n") || undefined,
    size: f.size ?? old.size,
    quantity: f.quantity ?? old.quantity,
  };
}

/** what is sent to app/api/enquiry */
export const enquiryBody = (d: Details) => ({
  name: d.name ?? "",
  company: d.company ?? "",
  email: d.email ?? "",
  phone: d.phone ?? "",
  product: d.product || (!d.message ? NOT_SURE : d.note?.startsWith("Complaint") ? "Complaint" : "Question for our team"),
  quantity: d.quantity ?? "",
  country: d.city ?? "",
  message: [d.size && `Size: ${d.size}`, d.note].filter(Boolean).join("\n").slice(0, 3000),
});
