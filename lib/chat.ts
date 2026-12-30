/**
 * The chat assistant's answers (components/chat). It is not an AI service: every answer is looked up in the
 * website's own text, so it cannot make anything up, costs nothing to run and never sends a question anywhere.
 *
 * It reads: lib/content.ts, lib/productDetails.ts, lib/buyerInfo.ts, lib/guides.ts and lib/sectors.ts.
 * New products, questions and guides added there are answered here automatically.
 * Special tapes, "which tape for which job" and product comparisons are in lib/chatRange.ts.
 * Minimum order, delivery time, printing drum cost and samples are in lib/chatOrder.ts.
 * Questions of packaging buyers (carton weight, machines, artwork, freight …) are in lib/chatPackaging.ts.
 * Tape words, tape problems, how to apply and pack, comparisons and company questions are in lib/chatKnowledge.ts.
 * The enquiry is in lib/chatEnquiry.ts.
 * To teach it another name for a product, add it to NAMES below.
 */
import { catalogueUrl, company, productBySlug, productCategories, products, telHref, waHref, type Product } from "@/lib/content";
import { productDetails } from "@/lib/productDetails";
import { buyerInfo } from "@/lib/buyerInfo";
import { delhiPage, foamPage, guides, printedPage, type Article } from "@/lib/guides";
import { sectors, type Sector } from "@/lib/sectors";
import { leaders } from "@/lib/team";
import { chooser, compare, needs, specials, type Special } from "@/lib/chatRange";
import { allProducts, orderAsked, orderFacts, whichProduct, type Fact } from "@/lib/chatOrder";
import { isSheet, productReport, productReportPage } from "@/lib/testReports";
import { packing, type Packing } from "@/lib/chatPackaging";
import { knowledge } from "@/lib/chatKnowledge";

/** A button under an answer: `ask` is sent as a question, `act` does something ("quote:slug", "product:slug", "category:name", "faq:slug:1") */
export type Chip = { label: string; ask?: string; act?: string };
export type ChatLink = { label: string; href: string };
export type Reply = {
  /** small line above the title: the product it is about */
  about?: string;
  /** the question on our website that this answers */
  title?: string;
  text: string[];
  list?: string[];
  rows?: [string, string][];
  links?: ChatLink[];
  chips?: Chip[];
  /** product the talk is about now */
  product?: string;
  /** special tape the talk is about now (name) */
  item?: string;
  /** nothing on the website answers it */
  unknown?: boolean;
  /** the product was found, but not an answer to the exact question */
  unsure?: boolean;
  /** what a plain "yes" means after this answer */
  yes?: string;
  /** closing line under the list or table */
  end?: string;
  /** said after the answer, e.g. the enquiry question we were at */
  then?: string;
  /** a question that waits for the visitor to name a product */
  pending?: string;
  /** start the enquiry; `message`: a question or complaint, so no product, size or quantity is asked */
  quote?: { product?: string; note?: string; message?: boolean; sample?: boolean };
};
export type Context = {
  product?: string;
  /** the product is only the page that is open; the visitor has not spoken about it */
  fromPage?: boolean;
  item?: string; pending?: string; yes?: string; reports: string[] };

/* ───────────── words ───────────── */

const NAMES: Record<string, string[]> = {
  "bopp-packaging-tape": ["bopp tape", "bopp", "packing tape", "packaging tape", "brown tape", "transparent tape", "clear tape", "cello tape", "carton tape", "carton sealing tape", "box tape", "parcel tape"],
  "kraft-paper-tape": ["kraft paper tape", "kraft tape", "kraft", "brown paper tape"],
  "cross-filament-tape": ["cross filament tape", "filament tape", "filament", "fibreglass tape", "strapping tape"],
  "water-activated-kraft-tape": ["water activated kraft tape", "water activated tape", "water activated", "gummed tape", "reinforced kraft tape"],
  "laser-tape": ["laser tape", "laser", "holographic tape", "holographic"],
  "hdpe-tape": ["hdpe tape", "hdpe", "hdpe bag", "woven bag", "fibc", "fibc bag", "jumbo bag"],
  "tape-dispenser": ["water activated tape dispenser", "tape dispenser", "dispenser"],
  "brown-masking-tape": ["brown masking tape", "masking tape brown", "brown crepe tape", "brown paper masking tape"],
  "masking-tape": ["masking tape", "masking", "crepe tape", "crepe paper tape", "painter tape", "painting tape", "paint tape", "paper tape"],
  "acrylic-foam-tape": ["acrylic foam tape", "acrylic foam", "xhb", "vhb", "vhb tape", "high bond tape", "mounting tape"],
  "protection-tape": ["protection tape", "surface protection tape", "surface protection", "floor protection", "protection film", "protective film"],
  "spacer-tape": ["spacer tape", "spacer", "glazing tape", "structural glazing tape"],
  "pvc-fine-line-tape": ["pvc fine line tape", "fine line tape", "fine line", "fineline"],
  "floor-marking-tape": ["pvc floor marking tape", "floor marking tape", "floor marking", "floor tape", "hazard tape", "warning tape", "marking tape"],
  "drywall-tape": ["drywall joint tape", "drywall tape", "drywall", "gypsum board tape", "gypsum tape", "plasterboard tape", "fibreglass mesh tape", "mesh tape", "joint tape"],
  "aluminium-foil-tape": ["aluminium foil tape", "aluminium foil", "aluminium tape", "foil tape"],
  "foil-scrim-kraft-tape": ["foil scrim kraft tape", "foil scrim kraft", "fsk tape", "fsk"],
  "nitrile-foam-tape": ["nitrile foam tape", "nitrile foam", "nitrile tape", "nitrile"],
  "black-neoprene-foam-tape": ["black neoprene foam tape", "black neoprene", "neoprene foam tape", "neoprene gasket", "neoprene tape", "neoprene foam", "neoprene"],
  "white-eva-foam-tape": ["white eva foam tape", "white eva tape", "white eva foam", "white eva"],
  "deer-foam-tape": ["deer foam tape", "deer foam", "deer tape"],
  "gasket-eva-tape": ["gasket eva tape", "eva gasket tape", "eva foam tape", "gasket tape", "gasket", "eva tape", "eva foam", "eva"],
  "cloth-duct-tape": ["cloth duct tape", "duct tape", "cloth tape"],
  "double-sided-pet-tape": ["double sided pet tape", "red polyester tape", "polyester tape", "pet tape", "pet", "red tape"],
  "double-sided-tissue-tape": ["double sided tissue tape", "tissue tape", "tissue"],
  "pvc-insulation-tape": ["pvc electrical tape", "electrical tape", "electric tape", "pvc insulation tape", "insulation tape", "wire tape", "pvc tape"],
  "kapton-tape": ["kapton polyimide tape", "kapton tape", "kapton", "polyimide tape", "polyimide"],
  "blue-holding-tape": ["blue holding tape", "blue polyester tape", "blue pet tape", "holding tape", "appliance tape"],
  "silicone-sealant-789": ["glass seal 789 silicone", "glass seal 789", "glass seal", "silicone sealant", "silicone", "sealant"],
  "nail-free-glue": ["superr bond nail free glue", "nail free glue", "nail free", "superr bond", "super bond"],
  "pu-foam": ["hacker pu foam", "pu foam", "polyurethane foam", "spray foam", "expanding foam"],
  "stretch-film": ["stretch film", "stretch wrap", "pallet wrap", "stretch"],
  "pof-shrink-film": ["pof shrink film", "shrink film", "shrink wrap", "shrink", "pof"],
  "air-bubble-film": ["air bubble film", "air bubble", "bubble wrap", "bubble film", "bubble roll", "bubble pouch", "bubble sheet", "bubble"],
  "epe-foam": ["epe foam", "epe", "foam sheet"],
  "pe-bags": ["pe and cpe bag", "pe bag", "cpe bag", "cpe", "ldpe bag", "poly bag", "polythene bag", "plastic bag", "bag"],
};

/** names that mean several products */
const FAMILIES: { names: string[]; text: string; slugs: string[]; href?: ChatLink }[] = [
  {
    names: ["double sided tape", "double sided", "double side tape", "double side", "both side tape", "two sided tape"],
    text: "We have four kinds of double-sided tape. Tissue is light and economical, PET is firmer on smooth surfaces, EVA foam fills gaps, and acrylic foam is the strongest.",
    slugs: ["double-sided-tissue-tape", "double-sided-pet-tape", "gasket-eva-tape", "acrylic-foam-tape"],
    href: { label: "Double-sided tape guide", href: "/guides/double-sided-tape-guide" },
  },
  {
    names: ["foam tape"],
    text: "We have foam tapes for different jobs: EVA and deer foam tape for sealing and cushioning, spacer tape for structural glazing, nitrile and neoprene foam tape for ducts and joints, and acrylic foam tape for permanent bonding.",
    slugs: ["gasket-eva-tape", "white-eva-foam-tape", "deer-foam-tape", "spacer-tape", "nitrile-foam-tape", "black-neoprene-foam-tape", "acrylic-foam-tape"],
    href: { label: "EVA & foam tapes", href: "/eva-foam-tape-manufacturer" },
  },
  { names: ["hacker"], text: "We supply PU foam and silicone sealants under the Hacker name.", slugs: ["pu-foam", "silicone-sealant-789"] },
];

const SAME: Record<string, string> = {
  color: "colour", aluminum: "aluminium", alluminium: "aluminium", fiberglass: "fibreglass", bop: "bopp", silicon: "silicone", used: "use",
  ac: "hvac", box: "carton", parcel: "carton", glue: "adhesive", gum: "adhesive", sticky: "adhesive", thick: "thickness", heat: "temperature", temp: "temperature",
  stronger: "strong", strongest: "strong", strength: "strong", heavier: "heavy", lighter: "light", better: "best", good: "best", different: "difference", differ: "difference",
  vs: "difference", versus: "difference", compare: "difference", comparison: "difference", packag: "pack", mic: "micron", microns: "micron", dimension: "size", ship: "deliver", sheesha: "glass", shisha: "glass", kanch: "glass", lakdi: "wood", wooden: "wood", deewar: "wall", diwar: "wall", loha: "metal", dabba: "carton", peti: "carton", taar: "wire", motai: "thickness", mota: "thickness", chaudai: "width", lambai: "length", rang: "colour", rangeen: "colour", delivery: "deliver", meaning: "mean",
};

const STOP = new Set(
  ("a an the is are was be been am do does did can could may you your yours we our us i me my it its of for to in on at and or with from this that these those what which who whom how when where why will would should shall have has had any " +
    "please pls tell about want need give show get some there if so by as but not no yes ok okay know let looking look require required more much many also just only like one than then up out into " +
    "sir madam mam bhai hello hi hey kya hai hain ka ki ke ko se me mein aap apka aapka hum mujhe chahiye chaiye karo batao kaun kaunsa kaise kitna kitne kitni tha ye yeh wo selmex company tape tapes").split(" "),
);

/** "Printed, printing, prints" → "print" */
function stem(w: string) {
  let s = w;
  if (s.length > 4 && /(x|ch|sh|ss)es$/.test(s)) s = s.slice(0, -2);
  else if (s.length > 4 && s.endsWith("ies")) s = s.slice(0, -3) + "y";
  else if (s.length > 3 && s.endsWith("s") && !/(ss|us|is)$/.test(s)) s = s.slice(0, -1);
  if (s.length >= 6 && /(ing|ed)$/.test(s)) s = s.replace(/(ing|ed)$/, "").replace(/([ptnmgb])\1$/, "$1");
  return SAME[s] ?? s;
}
const clean = (t: string) =>
  t.toLowerCase().replace(/&/g, " and ").replace(/\b(water|plastic)[\s-]+(proof|free)\b/g, "$1$2").replace(/[’']s\b/g, "").replace(/(\d)\s?(mm|micron|mic|gsm)\b/g, "$1 $2").replace(/[^a-z0-9.\s]+/g, " ").replace(/\.(?!\d)/g, " ").trim();
/** short forms people type: "wht is ur mop pls" → "what is your moq please" */
const SHORT: Record<string, string> = {
  ur: "your", urs: "yours", u: "you", r: "are", pls: "please", plz: "please", plss: "please", wht: "what", wat: "what", wats: "what is", whats: "what is", hw: "how", mch: "much", wen: "when", whn: "when", cn: "can", hv: "have", hve: "have", dnt: "do not", dont: "do not",
  qty: "quantity", qnty: "quantity", qnt: "quantity", quantiy: "quantity", mop: "moq", moqs: "moq", mnq: "moq", tym: "time", tme: "time", delvry: "delivery", dlvry: "delivery", del: "delivery", dlv: "delivery", smpl: "sample", prc: "price", req: "requirement", reqd: "required", reqmt: "requirement", trans: "transparent", dbl: "double", ds: "double sided", colr: "colour", clr: "colour", prnt: "print", ptd: "printed", prntd: "printed", mfg: "manufacturing", mfr: "manufacturer", srvc: "service", servce: "service", cust: "customer", msg: "message", no1: "best", thx: "thanks", thnx: "thanks", ty: "thanks", gd: "good", govt: "government", approx: "about", asap: "urgent", info: "information", ph: "phone", mob: "mobile", ctn: "carton", ctns: "cartons", bxs: "boxes", pcs: "pieces", inr: "price", rs: "price",
};
Object.assign(SHORT, { rap: "wrap", bubbel: "bubble", bubal: "bubble", ld: "ldpe", doesnt: "does not", isnt: "is not", arent: "are not", wont: "will not", cant: "can not", didnt: "did not", diff: "difference", btw: "between", bw: "between", abt: "about", recomend: "recommend", tel: "phone", nos: "pieces", mtrs: "metres", mtr: "metres", kg: "kg" });
const findPacking = (t: string) => knowledge.find((p) => p.when.test(t) && !p.not?.test(t)) ?? packing.find((p) => p.when.test(t) && !p.not?.test(t));
const expand = (t: string) =>
  t.replace(/\bm\.?\s?o\.?\s?q\b\.?/gi, "moq").replace(/\bl\s?\/\s?t\b/gi, "lead time").replace(/([a-z])[;'’]([a-z])/gi, "$1$2").replace(/\bhow long (?!is\b|are\b)/gi, "how much time ")
    .replace(/\b[a-z]+\d?\b/gi, (w) => (Object.hasOwn(SHORT, w.toLowerCase()) ? SHORT[w.toLowerCase()] : w));

/** words that company and order questions depend on, so a typing mistake in one is still understood */
const TOPIC_WORDS = "sample minimum quantity delivery dispatch development cylinder price payment client clients customer customers service complaint quality catalogue address contact number certificate export shipping transport discount printing manufacturer company experience urgent available replacement refund damaged problem invoice".split(" ");
/** real words that look like one of them */
const NOT_TOPIC = "maximum prime pride prize simple expert content contract contrast shopping costume custom customs counts minister printer supplier".split(" ");
const topicSpelling = (t: string) =>
  t.replace(/[a-z]{5,}/g, (w) => {
    if (TOPIC_WORDS.includes(w) || NOT_TOPIC.includes(w) || known.has(stem(w))) return w;
    return TOPIC_WORDS.find((k) => k[0] === w[0] && (near(w, k, 1) || (w.length > 5 && k.length > 6 && k.at(-1) === w.at(-1) && near(w, k, 2)))) ?? w;
  });
const words = (t: string) => clean(t).split(/\s+/).filter(Boolean).map((w) => (STOP.has(w) ? w : stem(w)));
const useful = (list: string[]) => list.filter((w) => !STOP.has(w));

/* ───────────── everything the website says ───────────── */

type Doc = {
  kind: "faq" | "section" | "product";
  title: string;
  slug?: string;
  article?: Article;
  /** for a product question: its number in buyerInfo */
  n?: number;
  text: string[];
  list?: string[];
  rows?: [string, string][];
  w: Map<string, number>;
  size: number;
};

const pathOf = (a: Article) => (guides.includes(a) ? `/guides/${a.slug}` : `/${a.slug}`);

function doc(d: Omit<Doc, "w" | "size">, parts: [string, number][]): Doc {
  const w = new Map<string, number>();
  for (const [t, weight] of parts) for (const x of useful(words(t))) w.set(x, Math.max(w.get(x) ?? 0, weight));
  return { ...d, w, size: 0 };
}

const docs: Doc[] = [];
for (const p of products) {
  const d = productDetails[p.slug];
  const names = (NAMES[p.slug] ?? []).join(" ") + " " + p.name;
  buyerInfo[p.slug]?.faqs.forEach(([q, a], n) => docs.push(doc({ kind: "faq", title: q, slug: p.slug, n, text: [a] }, [[q, 1], [names, 0.9], [a, 0.45]])));
  docs.push(doc({ kind: "product", title: p.name, slug: p.slug, text: [p.blurb] }, [[names, 1], [d?.uses.join(" ") ?? "", 1], [p.blurb, 0.85], [(d?.options ?? []).flat().join(" "), 0.6]]));
}
for (const a of [...guides, delhiPage, foamPage, printedPage]) {
  a.faqs.forEach(([q, t]) => docs.push(doc({ kind: "faq", title: q, article: a, text: [t] }, [[q, 1], [t, 0.45]])));
  for (const s of a.sections) {
    const rows = s.table?.rows.map((r): [string, string] => [r[0], r.slice(1).join(" · ")]);
    docs.push(doc({ kind: "section", title: s.h, article: a, text: s.p ?? [], list: s.list, rows }, [[s.h, 1], [a.h1, 0.6], [[...(s.p ?? []), ...(s.list ?? [])].join(" "), 0.4]]));
  }
}

// rare words count more than common ones
const count = new Map<string, number>();
for (const d of docs) for (const w of d.w.keys()) count.set(w, (count.get(w) ?? 0) + 1);
const worth = (w: string) => Math.log(1 + docs.length / (count.get(w) ?? 0.5));
for (const d of docs) d.size = useful(words(d.title)).reduce((n, w) => n + worth(w), 0) || 1;

const productWords = Object.values(NAMES).flat().concat(FAMILIES.flatMap((f) => f.names), specials.flatMap((x) => x.say));
const known = new Set([...count.keys(), ...productWords.flatMap(words)]);
const wholeWords = (list: string[]) => [...new Set(list.flatMap((t) => clean(t).split(/\s+/)))].filter((w) => w.length > 3 && !/\d/.test(w) && !STOP.has(w));
const productSpelling = wholeWords([...productWords, "thickness", "colour", "price", "width", "micron"]);
/** whole words to compare a misspelt word with: product names first */
const spelling = [...new Set([...productSpelling, ...wholeWords(docs.flatMap((d) => [d.title, ...d.text]))])];

/** is b the same word as a, with at most `max` letters wrong, missing, extra or swapped? */
function near(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  let before: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = prev;
    prev = row;
  }
  return prev[b.length] <= max;
}
/** the words of a message, with typing mistakes corrected: "maksing tpae" → "mask", "tape" */
function read(t: string) {
  return clean(t).split(/\s+/).filter(Boolean).map((w) => {
    if (STOP.has(w)) return w;
    if (w === "tap") return "tape";
    if (known.has(stem(w)) || isFiller(stem(w)) || w.length < 4 || /\d/.test(w)) return stem(w);
    for (let max = 1; max <= (w.length > 6 ? 2 : 1); max++) {
      const hit = (w.length < 6 ? productSpelling : spelling).find((k) => k[0] === w[0] && near(w, k, max));
      if (hit) return stem(hit);
    }
    return near(w, "tape", 1) ? "tape" : stem(w);
  });
}

/* ───────────── finding ───────────── */

type Phrase = { w: string[]; slug?: string; family?: (typeof FAMILIES)[number]; special?: Special };
const PHRASES: Phrase[] = [
  ...Object.entries(NAMES).flatMap(([slug, names]) => names.map((n) => ({ slug, w: words(n) }))),
  ...FAMILIES.flatMap((family) => family.names.map((n) => ({ family, w: words(n) }))),
  ...specials.flatMap((special) => special.say.map((n) => ({ special, w: words(n) }))),
].sort((a, b) => b.w.length - a.w.length);

/** product names in a message; `rest` is what is left of the message without them */
function findProducts(list: string[]) {
  const left: (string | null)[] = [...list];
  const slugs: string[] = [];
  let family: Phrase["family"];
  const special: Special[] = [];
  for (const ph of PHRASES) {
    for (let i = 0; i + ph.w.length <= left.length; i++) {
      if (!ph.w.every((w, k) => left[i + k] === w)) continue;
      left.fill(null, i, i + ph.w.length);
      if (ph.family) family ??= ph.family;
      else if (ph.special) special.push(ph.special);
      else if (!slugs.includes(ph.slug!)) slugs.push(ph.slug!);
    }
  }
  return { slugs, family, special: [...new Set(special)], rest: useful(left.filter((w): w is string => w !== null)) };
}

type Hit = { d: Doc; cover: number; exact: number; score: number };
/** cover: how much of the question the text answers · exact: how much of the text's own question was asked */
function search(q: string[], pick: (d: Doc) => boolean, prefer?: string): Hit | undefined {
  const list = [...new Set(q)];
  const all = list.reduce((n, w) => n + worth(w), 0);
  if (!all) return;
  let best: Hit | undefined;
  for (const d of docs) {
    if (!pick(d)) continue;
    let got = 0;
    let same = 0;
    for (const w of list) {
      const x = d.w.get(w) ?? 0;
      got += worth(w) * x;
      if (x === 1) same += worth(w);
    }
    const cover = got / all;
    const exact = Math.min(1, same / d.size);
    const score = cover * 0.75 + exact * 0.25 + (prefer && d.slug === prefer ? 0.06 : 0);
    if (!best || score > best.score) best = { d, cover, exact, score };
  }
  return best;
}

/* ───────────── answers ───────────── */

const QUOTE = (slug?: string): Chip => ({ label: "Get a quote", act: `quote:${slug ?? ""}` });
/** opens the customer's own email program, addressed to management and sales */
const emailUs = (body = "", subject = "Enquiry from the website"): ChatLink => ({
  label: "Email us",
  href: `mailto:${company.enquiryEmails.join(",")}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`,
});
const whatsapp = (text = "Hello Selmex, I have a question.") => ({ label: "WhatsApp us", href: waHref(text) });
const callUs = { label: `Call ${company.phone}`, href: telHref(company.phone) };
const imported = (p: Product) => p.category === "Sealants & Adhesives";

const pageLink = (slug: string): ChatLink => ({ label: "Open product page", href: `/products/${slug}` });
const reportLink = (slug: string): ChatLink => ({ label: isSheet(slug) ? "Data sheet" : "Test report", href: productReportPage(slug) });

const questionChips = (slug: string, skip?: number, max = 3): Chip[] =>
  (buyerInfo[slug]?.faqs ?? []).map(([q], n) => ({ label: q, act: `faq:${slug}:${n}` })).filter((_, n) => n !== skip).slice(0, max);

function productCard(slug: string, ctx: Context): Reply {
  const p = productBySlug(slug)!;
  return {
    title: p.name,
    text: [p.blurb],
    rows: productDetails[slug]?.options.slice(0, 5),
    links: [pageLink(slug), ...(ctx.reports.includes(slug) ? [reportLink(slug)] : [])],
    chips: [QUOTE(slug), ...questionChips(slug)],
    product: slug,
  };
}

function specialCard(x: Special, lead = ""): Reply {
  return {
    title: x.name,
    text: [`${lead}${x.text}`],
    list: x.uses,
    end: "We supply it on request. Shall I take your requirement?",
    chips: [{ label: "Send my requirement", act: `need:${x.name}` }, { label: "See all products", act: "categories" }],
    links: [whatsapp(`Hello Selmex, I need ${x.name}.`)],
    item: x.name,
    yes: `need:${x.name}`,
  };
}

/** advice for a job, with the products to choose from */
function advice(text: string, slugs: string[], special?: string): Reply {
  return {
    text: [text],
    chips: [...productChips(slugs), ...(special ? [{ label: special, act: `special:${special}` }] : []), QUOTE(slugs.length === 1 ? slugs[0] : undefined)],
    product: slugs.length === 1 ? slugs[0] : undefined,
    yes: `quote:${slugs[0]}`,
  };
}

function choose(at: string): Reply {
  const q = chooser[at] ?? chooser.start;
  return { text: [q.ask], chips: q.options.map((o, n) => ({ label: o.label, act: `choose:${at}:${n}` })) };
}

function fromDoc(d: Doc): Reply {
  if (d.kind === "faq" && d.slug) {
    return { about: productBySlug(d.slug)!.name, title: d.title, text: d.text, links: [pageLink(d.slug)], chips: [QUOTE(d.slug), ...questionChips(d.slug, d.n, 2)], product: d.slug };
  }
  return {
    title: d.title,
    text: d.text,
    list: d.list,
    rows: d.rows,
    links: d.article ? [{ label: "Read more", href: pathOf(d.article) }] : undefined,
    chips: [QUOTE(), { label: "See all products", act: "categories" }],
  };
}

const productChips = (slugs: string[]): Chip[] => slugs.map((s) => ({ label: productBySlug(s)!.name, act: `product:${s}` }));

/** "Which product do you need?": the answer to `f` follows when the product is chosen */
const which = (f: Fact, lead = ""): Reply => ({
  ...categoryList([lead, whichProduct[f][1]].filter(Boolean), f),
  title: whichProduct[f][0],
  chips: [...productCategories.map((c) => ({ label: c, act: `category:${c}` })), ...(f === "moq" || f === "time" ? [{ label: "Show all products", act: `facts:${f}` }] : [])],
});
/** the form for a free sample */
const sampleForm = (product?: string): Reply => ({ text: ["Samples are free anywhere in India. Outside India you pay only the shipping."], quote: { product, note: "Please send a sample.", sample: true } });

/** measured values from the test report of a product */
function figures(slug: string): Reply {
  const r = productReport(slug)!;
  return {
    title: `${productBySlug(slug)!.name}: ${isSheet(slug) ? "typical" : "test"} values`,
    text: [isSheet(slug) ? "These are typical values from the manufacturer's data sheet:" : "These are typical values from our test report:"],
    rows: r.keys.map(([label, value, unit]): [string, string] => [label, `${value} ${unit}`]),
    links: [reportLink(slug), callUs],
    chips: [QUOTE(slug), { label: "Request a free sample", act: `quote:${slug}:sample` }],
    product: slug,
  };
}

function fromPacking(p: Packing, t: string): Reply {
  if (p.go === "choose") return { ...choose("start"), title: p.title, text: (p.text as string[]) ?? ["I will help you to find the right product. What do you want to do?"], end: p.end };
  if (p.go === "products") return categoryList([`We have ${products.length} products in eight groups. Which group are you interested in?`]);
  if (p.go === "quote") return { text: [], quote: {} };
  if (p.go === "welcome") return { ...welcome(), title: p.title, text: p.text as string[], end: p.end };
  return {
    title: p.title,
    text: typeof p.text === "function" ? p.text(t) : (p.text ?? []),
    list: p.list,
    end: p.end,
    chips: [
      ...(p.sample ? [{ label: "Request a free sample", act: "which:sample" }] : []),
      p.contact ? { label: "Leave my details", act: "details:Please contact me." } : QUOTE(p.quote || (p.slugs?.length === 1 ? p.slugs[0] : undefined)),
      ...(p.ask ?? []).map((q) => ({ label: q, ask: q })),
      ...productChips(p.slugs ?? []),
    ],
    links: [...(p.link ? [p.link] : []), callUs, ...(p.contact ? [whatsapp()] : []), ...(p.slugs ? [] : [emailUs()])],
    product: p.quote || undefined,
    yes: p.sample ? "which:sample" : p.contact ? "details:Please contact me." : `quote:${p.quote || p.slugs?.[0] || ""}`,
  };
}

const categoryList = (text: string[], pending?: string): Reply => ({
  text,
  chips: productCategories.map((c) => ({ label: c, act: `category:${c}` })),
  pending,
});

/** what a visitor asks about → rows of the specification table */
const DETAILS: { ask: RegExp; rows: RegExp; name: string }[] = [
  { ask: /^(thickness|micron|gsm)$/, rows: /thickness/i, name: "thickness" },
  { ask: /^colour$/, rows: /colour/i, name: "colours" },
  { ask: /^(size|width|wide|length|long|roll|mm|jumbo|metre|meter)$/, rows: /width|size|length|formats|^supply/i, name: "sizes" },
  { ask: /^adhesive$/, rows: /adhesive/i, name: "adhesive" },
  { ask: /^(temperature|hot|oven)$/, rows: /heat|temperature/i, name: "temperature limit" },
  { ask: /^(voltage|volt)$/, rows: /voltage/i, name: "voltage" },
  { ask: /^(print|logo|brand)$/, rows: /printing|branding/i, name: "printing options" },
  { ask: /^(material|back|made|film)$/, rows: /^(film|backing|foam|material|carrier|core|construction|body|foil|type)$/i, name: "material" },
  { ask: /^liner$/, rows: /liner/i, name: "liner" },
  { ask: /^(spec|specification|detail|datasheet|technical|information|info|feature)$/, rows: /./, name: "specification" },
];
const isUse = (w: string) => /^(use|application|purpose)$/.test(w);
const isFiller = (w: string) => /^(available|supply|offer|come|range|type|grade|option|standard|maximum|minimum|max|min|stock|sell|make|do|provide|possible|kind|variety|exact|other|limit|rating|rate|value|level)$/.test(w);
const isDetail = (w: string) => isUse(w) || DETAILS.some((d) => d.ask.test(w));

function productDetail(slug: string, rest: string[], ctx: Context, hit?: Hit): Reply {
  const p = productBySlug(slug)!;
  const faq = search(rest, (d) => d.kind === "faq" && d.slug === slug);
  const onlyDetails = rest.every((w) => isDetail(w) || isFiller(w));
  const base = { links: [pageLink(slug), ...(ctx.reports.includes(slug) ? [reportLink(slug)] : [])], chips: [QUOTE(slug), ...questionChips(slug, faq?.d.n, 2)], product: slug };

  if (!onlyDetails && faq && faq.cover >= 0.6) return fromDoc(faq.d);

  const asked = DETAILS.filter((d) => rest.some((w) => d.ask.test(w)));
  if (asked.length) {
    let rows = (productDetails[slug]?.options ?? []).filter(([label]) => asked.some((d) => d.rows.test(label)));
    // not on the product page, but measured in the test report
    if (!rows.length && !asked.some((d) => d.name === "specification")) rows = (productReport(slug)?.tables ?? []).filter((x) => x.head.length === 2).flatMap((x) => x.rows).filter(([label]) => asked.some((d) => d.rows.test(label))).slice(0, 4).map(([label, value]): [string, string] => [label, value.replace(/\s*PASS$/, "")]);
    const sizes = asked.some((d) => d.name === "sizes") && docs.find((d) => d.kind === "faq" && d.slug === slug && /size|width|rolls/i.test(d.title));
    if (sizes) return { ...fromDoc(sizes), rows: rows.filter(([label]) => !/supply|formats/i.test(label)), product: slug };
    if (rows.length) return { ...base, title: p.name, text: faq && faq.cover >= 0.9 ? faq.d.text : [], rows };
    if (faq && faq.cover >= 0.6) return fromDoc(faq.d);
    return { ...base, title: p.name, text: [`Our sales team will confirm the ${asked[0].name} for your requirement. Please tell us what you will use it for.`] };
  }
  if (rest.some(isUse)) return { ...base, title: `${p.name}: where it is used`, text: [], list: productDetails[slug]?.uses };

  const card = productCard(slug, ctx);
  const own = docs.find((d) => d.kind === "product" && d.slug === slug)!;
  if (rest.length && rest.every((w) => isFiller(w) || own.w.has(w))) return { ...card, rows: undefined, list: productDetails[slug]?.uses };
  if (rest.length && hit?.d.article && hit.cover >= 0.8) return { ...fromDoc(hit.d), product: slug };
  return rest.some((w) => !isFiller(w)) ? { ...card, text: [`Our sales team will confirm this detail for you. Our ${p.name} in short: ${p.blurb}`], unsure: true } : card;
}

const works = company.offices[1];
const office = company.offices[0];
const contactRows: [string, string][] = [
  ["Office phone", office.phones[0]],
  ["Plant phone", works.phones[0]],
  ["Management", company.enquiryEmails[0]],
  ["Sales team", company.enquiryEmails[1]],
  ["WhatsApp", "+91 88825 76457"],
];

/** something is wrong: bad service, late or damaged goods, no reply */
const WRONG = "bad|poor|worst|terrible|horrible|pathetic|awful|useless|disappoint\\w*|unhappy|not (happy|satisfied|good|nice|up to|proper\\w*|working|stick\\w*|holding)|rude|careless|bakwas|bekar|bekaar|ghatiya|kharab|cheat\\w*|fraud|scam";
const COMPLAINT = new RegExp(`\\b(complain\\w*|grievance|refund|damaged (goods|material|product|rolls?|box|boxes|tapes?|order)|(received|got|sent|sending|delivered)( me)?( the)? (wrong|damaged|defective|bad|less|short)|wrong (item|product|material|size|order)|defective|replacement|return (the|my|this|goods|material|order)|(no ?(one|body)|nobody|not|never) (is |are )?(reply\\w*|repl(y|ies|ied)|respond\\w*|answer(s|ed|ing)?|call(s|ed|ing)? (me|back)|pick\\w*)|no (reply|response)|(delivery|order|material|goods) (is |was |are |were )?(very |so |too )?(late|delayed|pending|not (received|delivered|reached|come))|late delivery|not (received|delivered)|(facing|have|having|got) (a |an |some )?(problem|issue)s?|waste of (time|money))\\b|\\b(service|staff|team|company|selmex|behaviou?r|support|quality|product|material|goods|experience|you|your|(?:your|my|this|the) tapes?|order)\\b.*\\b(${WRONG})\\b|\\b(${WRONG})\\b.*\\b(service|staff|team|company|selmex|behaviou?r|support|quality|product|material|goods|experience|people)\\b`);
const aboutBot = /\b(bot|chat ?bot|assistant|robot|stupid|idiot|dumb|nonsense|(do|did|can) ?not (understand|answer|help)|not (able|answering|understanding)|wrong answer|no use)\b/;

/** from the test report, if it is measured there */
const shelfLife = (slug?: string) => {
  const months = slug && productReport(slug)?.tables.flatMap((x) => x.rows).find(([k]) => /shelf life/i.test(k))?.[1];
  return months ? `The shelf life of our ${productBySlug(slug)!.name} is ${months}.` : "Our sales team will confirm the shelf life of the grade you choose.";
};

const clients = (): Reply => ({
  title: "Who we work with",
  text: ["We do not publish the names of our customers. These are the industries we supply:"],
  list: sectors.map((s) => s.name),
  end: "Which industry are you in? I can show you the right tapes for it.",
  links: [{ label: "Industries we serve", href: "/industries" }, callUs],
  chips: [{ label: "Help me choose", act: "choose:start" }, { label: "See all products", act: "categories" }],
});

/** company and order questions. Never state a certificate, client name or price here. Order figures come from lib/chatOrder.ts only. */
const TOPICS: { when: RegExp; say: (slug: string | undefined, ctx: Context) => Reply }[] = [
  {
    when: /\b(are you|is (it|this|selmex)|you are|kya).*\b(fraud|fake|scam|genuine|real company|trusted|registered)\b|\b(legit|genuine company|registered company)\b/,
    say: () => ({
      title: "Selmex is a registered company",
      text: ["That is a fair question to ask before you buy. Selmex is a family business, established in 1967, with its own plant in Bahadurgarh, Haryana. You can check our numbers on the government websites, and you are welcome to call us."],
      rows: [["Company", company.name], ["CIN", company.cin], ...company.gstin.map((g): [string, string] => [`GSTIN (${g.state})`, g.no])],
      links: [callUs, { label: "About Selmex", href: "/about" }],
    }),
  },
  {
    when: /\b(clients?|clientele|customers? (list|names?)|(top|big|main|major|famous|your|existing|other|which) (customers?|buyers?|brands?|compan(y|ies))( (do|you|use|buy|are)\b.*)?$|who (are|is) your (customers?|buyers?)|(who|whom|which compan\w+).*\b(buy|buys|use|uses|supply|supplying)\b|references?|portfolio|case stud\w+)\b/,
    say: () => clients(),
  },
  {
    when: /\bhow many (rolls?|pieces?|tapes?|sheets?|bags?)\b.*\b(in|per)\b/,
    say: (slug) => ({ text: ["The number of rolls in a box depends on the width and length of the tape. Tell us your size, and our sales team will confirm it with your quotation."], chips: [QUOTE(slug)], links: [callUs, whatsapp()], product: slug }),
  },
  {
    when: /\b(too (high|much|costly|expensive)|expensive|costly|mehnga|mahanga|cheaper|lower price|best (price|rate)|less price|negotia\w*|discount|offers?|bulk (price|rate|order|discount))\b/,
    say: (slug) => ({
      title: "Getting the best rate",
      text: ["The more you order, the better the rate. The price also depends on the thickness, length and printing, so the right grade for your job can save money too."],
      end: "Shall I take your size and quantity? Our sales team will send you the best rate for it.",
      chips: [QUOTE(slug)], links: [callUs, whatsapp()], product: slug, yes: `quote:${slug ?? ""}`,
    }),
  },
  {
    when: /\b(invoice|gst bill|tax bill|e ?way|bill)\b/,
    say: () => ({ text: ["For a bill or invoice, please contact our team with your company name and order number. I cannot open orders or bills here."], rows: contactRows, links: [emailUs("", "Invoice request"), callUs, whatsapp("Hello Selmex, I need help with an invoice.")] }),
  },
  {
    when: /\bhow (do|can|to|should)\b.*\b(order|buy|purchase)\b|^(order|ordering|order process)$/,
    say: (slug) => ({
      title: "How to order",
      text: [],
      list: ["Tell us the product, size and quantity, here in the chat, on WhatsApp or by phone.", "Add what you use it for, so that we can suggest the right grade.", "Our sales team replies with a specification and a quotation."],
      end: "Shall I take your requirement now?",
      chips: [{ label: "Send my requirement", act: `quote:${slug ?? ""}` }],
      links: [callUs, whatsapp()],
      product: slug,
      yes: `quote:${slug ?? ""}`,
    }),
  },
  {
    when: /\b(3m|tesa|nitto|scapa|avery|saint gobain|wonder tape|euro tape|competitors?|other (brand|company|companies))\b/,
    say: () => ({ text: ["I can only speak about Selmex products. Tell us which tape you use now, with its thickness and what it is used on, and our sales team will suggest the closest one from our range."], chips: [{ label: "Help me choose", act: "choose:start" }, QUOTE()] }),
  },
  {
    when: /\b(hindi|english|punjabi|language)\b/,
    say: () => ({ text: ["You are welcome to write in English or in simple Hindi with English letters. I answer in English. If you prefer to talk in Hindi, please call our sales team."], links: [callUs, whatsapp()] }),
  },
  {
    when: /\b(shelf life|expiry|(does|will|do) .*\b(bopp|masking|kraft|tapes?)\b.* last|expire\w*|how (to|do i|should i|should we|long can i) (store|keep)|storage|storing|purana)\b/,
    say: (slug) => ({ title: "Storage and shelf life", text: [shelfLife(slug), "Keep tape in a cool, dry place, away from sunlight, and use the oldest rolls first."], chips: [QUOTE(slug)], links: [callUs] }),
  },
  {
    when: /\b(machines?|capacity|production|coating|factory size|plant size)\b.*\b(you|your|selmex|have)\b|\b(your|selmex) (machines?|capacity|production|plant|infrastructure|coating)\b/,
    say: () => ({ title: "Our plant in Bahadurgarh", text: ["We make adhesive tapes at our own 18,000 sq ft plant in Bahadurgarh, Haryana."], list: ["High-speed hot melt coating, added in 2026", "Water-based coating for foams and tapes", "Fully automatic cutting and packing machines", "Logo printing, slitting and quality checks under one roof"], links: [{ label: "About Selmex", href: "/about" }] }),
  },
  {
    when: /\b(quality|premium|durable|reliable|strong enough|warranty|guarantee)\b/,
    say: (slug, ctx) => ({
      text: ["Every batch is checked for thickness, adhesion and length. You can see measured values in our test reports, and you can ask for a sample to try on your own material first."],
      links: slug && ctx.reports.includes(slug) ? [reportLink(slug)] : undefined,
      chips: [{ label: "See test reports", ask: "Test reports" }, slug ? { label: "Request a free sample", act: `quote:${slug}:sample` } : { label: "Request a free sample", act: "which:sample" }],
      product: slug,
    }),
  },
  {
    when: /\b(price|prices|pricing|prise|rates?|cost|costs|kimat|keemat|daam|dam|bhav)\b/,
    say: (slug, ctx) => !slug && !ctx.item ? which("price") : ({
      text: [
        `Prices depend on the size, quantity and printing${slug ? ` of the ${productBySlug(slug)!.name}` : ""}, so we quote for each requirement. The more you order, the better the rate.`,
        "Shall I take your size and quantity? Our sales team will then send you a quotation.",
      ],
      yes: `quote:${slug ?? ""}`,
      chips: [QUOTE(slug)], links: [whatsapp()], product: slug,
    }),
  },
  {
    when: /\b(payment|credit|cod|cash on delivery|upi|bank details|advance)\b/,
    say: () => ({ text: ["Our sales team will give you the payment terms with your quotation. If you need credit or a special arrangement, please mention it in your enquiry."], chips: [QUOTE()], links: [callUs, whatsapp()] }),
  },
  {
    when: /\b(my order|order status|track\w*|cancel (the |an |my )?order|order cancel\w*|where is my|my (material|goods|dispatch))\b/,
    say: () => ({ text: ["I cannot see orders here. Please contact our team with your company name and order number, and they will help you."], rows: contactRows, links: [callUs, whatsapp("Hello Selmex, I need help with my order."), emailUs("", "Help with my order")] }),
  },
  {
    when: /\b(jobs?|careers?|vacanc\w*|hiring|internship|naukri)\b/,
    say: () => ({ text: ["Please send us your details by email, with the position you are interested in."], links: [emailUs("", "Job application")] }),
  },
  {
    when: /\b(dealer(ship)?|distributor(ship)?|franchise|reseller|agency)\b/,
    say: () => ({ text: ["We supply distributors and traders. Send us your city and the products you are interested in, and our sales team will talk to you."], chips: [{ label: "Send my details", act: "details:I am interested in becoming a distributor." }], links: [callUs], yes: "details:I am interested in becoming a distributor." }),
  },
  {
    when: /\b(tds|data ?sheets?|(test|lab|quality) reports?|reports?)\b/,
    say: (slug, ctx) =>
      slug && ctx.reports.includes(slug)
        ? { text: [isSheet(slug) ? `We have a technical data sheet with typical values for our ${productBySlug(slug)!.name}, and you can download it. If you need a lab test report, please ask our sales team.` : `Yes. The test report for our ${productBySlug(slug)!.name} is on our website, and you can download it.`], links: [reportLink(slug)], chips: [QUOTE(slug)], product: slug }
        : {
            text: [
              slug ? `The test report for our ${productBySlug(slug)!.name} is not on the website yet. Please ask our sales team for it.` : "These products have test reports that you can open and download:",
              ...(slug ? ["These products do have a report online:"] : []),
            ],
            links: ctx.reports.map((s) => ({ label: `${productBySlug(s)!.name}${isSheet(s) ? " (data sheet)" : ""}`, href: productReportPage(s) })),
            chips: [QUOTE(slug)],
          },
  },
  {
    when: /\b(iso|certificat\w*|certified|certification|bis|isi|rohs|msds|approved|fire rat\w+)\b/,
    say: (slug) => ({
      text: ["Please tell us which certificate or standard you need, and our sales team will confirm it before you order.", "Test reports for many of our products can be downloaded here."],
      chips: [{ label: "See test reports", ask: "Test reports" }, { label: "Ask the sales team", act: `quote:${slug ?? ""}` }],
    }),
  },
  { when: /\b(catalog\w*|brochure|pdf)\b/, say: () => ({ text: ["You can open and download our product catalogue here."], links: [{ label: "Open catalogue (PDF)", href: catalogueUrl }], chips: [{ label: "See all products", act: "categories" }] }) },
  {
    when: /\b(gst|gstin|cin)\b/,
    say: () => ({ title: company.name, text: [], rows: [["CIN", company.cin], ...company.gstin.map((g): [string, string] => [`GSTIN (${g.state})`, g.no])] }),
  },
  {
    when: /\b(timings?|(opening|working|office|business) hours|sunday|holiday|open (today|now|on))\b/,
    say: () => ({ text: ["Please call us before you visit, so that the right person is there to meet you."], links: [callUs, whatsapp()] }),
  },
  {
    when: /\b(address|locat\w+|directions?|maps?|office|factory|plant|visit|kahan|kaha|where (are|is) (you|your|selmex))\b/,
    say: () => ({
      text: ["We have an office in Delhi and our own plant in Bahadurgarh. Please call before you visit, so that the right person is there to meet you."],
      rows: company.offices.map((o): [string, string] => [o.label, o.address]),
      links: [{ label: "Office on map", href: office.mapLink }, { label: "Plant on map", href: works.mapLink }, callUs],
    }),
  },
  {
    when: /\b(owner|director|founder|ceo|md|malik|management)\b/,
    say: () => ({ text: ["Selmex is a family business, established in 1967."], rows: leaders.map((l): [string, string] => [l.roles.join(", "), l.name]), links: [{ label: "About Selmex", href: "/about" }] }),
  },
  {
    when: /\b(phone|mobile (no|number)|contact|e ?mail|mail|whats ?app|number(?! of)|call|callback|talk|speak|human|agent|salesman|sales (team|person)|representative|executive|baat)\b/,
    say: () => ({ text: ["Of course. You can reach our management and sales team directly. Or leave your details here in the chat, and they will contact you."], rows: contactRows, links: [emailUs(), callUs, whatsapp()], chips: [{ label: "Leave my details", act: "details:Please contact me." }], yes: "details:Please contact me." }),
  },
  {
    when: /\b(export\w*|international|abroad|overseas|outside india|countr(y|ies))\b/,
    say: () => ({ text: ["Yes, we export. We began in 2020 and supply Europe and the UK. For another country, send us your requirement and our sales team will reply."], chips: [{ label: "Send an export enquiry", act: "quote::export" }] }),
  },
  {
    when: /\b(deliver\w*|shipping|ship|transport|freight|courier|dispatch|(supply|send|available) (in|to|at) (?!any\b|different\b|which\b|what\b|\d)[a-z]+)\b/,
    say: (slug) => ({ text: ["Yes, we supply across India and export to Europe and the UK.", "Freight depends on the quantity and your city, so our sales team confirms it with the quotation. Our usual lead times are:"], rows: orderFacts(["time"]).rows, chips: [QUOTE(slug)], links: [callUs], product: slug }),
  },
  {
    when: /\b(print\w*|logo|brand(ed|ing)?|pantone|artwork)\b/,
    say: (slug, ctx) => slug && slug !== "bopp-packaging-tape" ? productDetail(slug, ["print"], ctx) : ({
      title: printedPage.h1.replace(/\.$/, ""),
      text: ["Yes. We print logos, text and warning messages in up to 3 colours on BOPP tape. Water-activated kraft tape can be printed too."],
      rows: printedPage.sections[1].table!.rows.map((r): [string, string] => [r[0], r[1]]),
      links: [{ label: "Custom printed tape", href: "/custom-printed-tape" }],
      chips: [{ label: "Get a quote for printed tape", act: "quote:bopp-packaging-tape:printed" }, { label: "How to prepare artwork", ask: "How to prepare your artwork" }],
    }),
  },
  {
    when: /\b(custom\w*|made to order|cut to size|any size|special size)\b/,
    say: (slug) => ({ text: ["Yes. Width, length, thickness, colour and print can be made to order. The options for each product are on its page."], chips: [QUOTE(slug), { label: "See all products", act: "categories" }] }),
  },
  {
    when: /\b(manufactur\w*|maker|trader|importer|do you make|make in india|made in india)\b/,
    say: (slug) =>
      slug && productBySlug(slug)!.supplied
        ? { text: [`We supply ${productBySlug(slug)!.name} on request. If you need the maker or the country of origin, our sales team will confirm it.`], links: [pageLink(slug)], chips: [QUOTE(slug)], product: slug }
        : slug && imported(productBySlug(slug)!)
        ? { text: ["Selmex imports and supplies sealants and adhesives."], links: [pageLink(slug)], chips: [QUOTE(slug)], product: slug }
        : { text: ["Selmex makes adhesive tapes at its own plant in Bahadurgarh, Haryana, with coating, printing, slitting and quality checks under one roof. Sealants and adhesives are imported and supplied by us."], links: [{ label: "About Selmex", href: "/about" }], chips: [{ label: "See all products", act: "categories" }, QUOTE()] },
  },
  {
    when: /\b(about (selmex|you|your company|the company|company)|who are you|what (does|do) (selmex|you|your company) do|company profile|established|since when|how old|history|experience|why (choose|buy|selmex)|trust\w*|genuine)\b/,
    say: () => ({
      title: "About Selmex",
      text: ["Selmex is a family business, established in 1967 and now in its third generation. We have converted adhesive tape since 2011 and opened our own plant in Bahadurgarh in 2016."],
      list: ["36 products: tapes, films, foams and sealants", "18,000 sq ft plant in Bahadurgarh, Haryana", "Exports to Europe and the UK"],
      links: [{ label: "About Selmex", href: "/about" }],
      chips: [{ label: "See all products", act: "categories" }, QUOTE()],
    }),
  },
];

const SECTOR_WORDS: Record<string, RegExp> = {
  "ecommerce-logistics": /\b(e ?commerce|logistics?|warehouses?|courier company|fulfil\w*|online seller)\b/,
  "fmcg-food": /\b(fmcg|food|beverages?)\b/,
  pharmaceuticals: /\b(pharma\w*|medicines?|medical)\b/,
  "electronics-appliances": /\b(electronics?|appliances?|white goods|pcb)\b/,
  automotive: /\b(automotive|automobiles?|vehicles?|cars?|auto parts)\b/,
  "textiles-garments": /\b(textiles?|garments?|clothing|apparel|fabrics?)\b/,
  "furniture-hardware": /\b(furnitures?|hardware)\b/,
  "construction-facades": /\b(construction|facades?|building site|builders?)\b/,
  "hvac-insulation": /\b(hvac|air ?condition\w*|ducting)\b/,
};
const sectorReply = (s: Sector): Reply => ({
  title: s.name,
  text: [s.intro],
  links: [{ label: `Tapes for ${s.name}`, href: `/industries/${s.slug}` }],
  chips: [...productChips([...new Set(s.items.flatMap((i) => i.slug ?? []))].slice(0, 4)), QUOTE()],
});

const fallback = (raw: string, t: string): Reply => ({
  text: [
    /\b(tapes?|films?|glue|sealants?|foam)\b/.test(t)
      ? "I would like to suggest the right product, and for this one our sales team can advise you best. Please tell them the material, the size and what you will use it for. Shall I send them your question?"
      : "I am sorry, I do not have a reliable answer to this. Please ask me in other words, or let our sales team help you: leave your phone number or email and they will reply to you.",
  ],
  yes: `question:${raw}`,
  unknown: true,
  chips: [{ label: "Send my question", act: `question:${raw}` }, { label: "Help me choose", act: "choose:start" }],
  links: [emailUs(raw, "Question from the website"), whatsapp(`Hello Selmex, ${raw}`), callUs],
});

/** a customer is unhappy: say sorry, never argue, and bring it to management */
const sorry = (raw: string): Reply => ({
  title: "We are sorry to hear that",
  text: [
    "This is not the experience we want you to have, and thank you for telling us.",
    "Please tell us what went wrong, with your order number if you have it. I will send it to our management and sales team, so that they can contact you.",
  ],
  chips: [{ label: "Send my complaint", act: `complaint:${raw}` }],
  links: [emailUs(raw, "Complaint"), callUs, whatsapp(`Hello Selmex, I have a complaint: ${raw}`)],
  yes: `complaint:${raw}`,
});

const asksToBuy = (t: string) => /\b(buy|purchase|order|quot\w*|enquir\w*|inquir\w*|khareed\w*|bulk)\b/.test(t) || (/\b(i|we) (want|need|require)|chahiye|chaiye|requirement\b/.test(t) && /\d/.test(t)) || /\b\d[\d,]* ?(rolls?|pcs|pieces?|boxes|cartons|kgs?|cans?|sheets?|bags)\b/.test(t);
const isQuestion = (raw: string) => asks(expand(raw));
const asks = (t: string) => /\?\s*$/.test(t) || /^\s*(what|which|how|why|when|where|who|is|are|do|does|can|could|will|kya|kaise)\b/i.test(t);
export { isQuestion };

const sorryBot = (raw: string): Reply => ({
  text: ["I am sorry that my answer did not help you. I am an automated assistant, and our team can look at your question personally. Please contact them directly, or leave your number and they will reply to you."],
  chips: [{ label: "Ask our team to contact me", act: `question:${raw}` }, { label: "Help me choose", act: "choose:start" }],
  links: [callUs, whatsapp(), emailUs()],
});

/** first message of the chat */
/** the same open greeting on every page: ask what the customer wants, and show the whole range */
export const welcome = (): Reply => ({
  text: ["Hello! Welcome to Selmex. How may I help you?", "Tell me what you are looking for, or pick a product group."],
  chips: [...productCategories.map((c) => ({ label: c, act: `category:${c}` })), { label: "Help me choose", act: "choose:start" }, { label: "Get a quote", act: "quote:any" }],
});

/** a button under an answer was pressed */
const talkedAbout = (ctx: Context) => ctx.item ?? (ctx.fromPage ? undefined : productBySlug(ctx.product ?? "")?.name);

export function act(id: string, ctx: Context): Reply {
  const [what, ...more] = id.split(":");
  const arg = more.join(":");
  if (what === "categories") return categoryList(["Here is our range. Which group are you interested in?"]);
  // a group name from an older chat
  if (what === "category" && !products.some((p) => p.category === arg)) return act("categories", ctx);
  if (what === "category") return { text: [`${arg}: which one are you interested in?`], chips: productChips(products.filter((p) => p.category === arg).map((p) => p.slug)), pending: ctx.pending };
  if (what === "facts") return { ...allProducts(arg as Fact), chips: [QUOTE(), { label: "Choose a product", act: `which:${arg}` }], links: [callUs, whatsapp()] };
  if (what === "which") return which(arg as Fact);
  if (what === "product" && ctx.pending === "sample") return sampleForm(productBySlug(arg)!.name);
  if (what === "product") return ctx.pending ? answer(`${NAMES[arg][0]} ${ctx.pending}`, { ...ctx, pending: undefined }) : productCard(arg, ctx);
  if (what === "faq") {
    const d = docs.find((x) => x.kind === "faq" && x.slug === more[0] && x.n === Number(more[1]));
    if (d) return fromDoc(d);
  }
  if (what === "choose") {
    const o = chooser[more[0]]?.options[Number(more[1])];
    if (!o) return choose("start");
    return o.to ? choose(o.to) : advice(o.text!, o.slugs!, o.special);
  }
  const special = specials.find((x) => x.name === arg);
  if (what === "special" && special) return specialCard(special);
  if (what === "sample") return sampleForm(arg);
  if (what === "need") return { text: [], quote: { product: arg } };
  if (what === "details") return { text: [], quote: { note: arg, message: true } };
  if (what === "complaint") return { text: [], quote: { note: `Complaint: ${arg}`, message: true } };
  if (what === "question") return { text: [], quote: { product: talkedAbout(ctx), note: `Question: ${arg}`, message: true } };
  // "quote", with the product if one is known
  if (more[1] === "sample") return sampleForm(productBySlug(more[0])?.name ?? talkedAbout(ctx));
  const note: Record<string, string> = { printed: "Tape printed with our logo.", export: "Export enquiry." };
  return { text: [], quote: { product: productBySlug(more[0])?.name ?? (more[0] === "any" ? undefined : talkedAbout(ctx)), note: note[more[1]] } };
}

/** products and special tapes named in a message, as written on the website */
export function namedProducts(text: string) {
  const f = findProducts(read(text));
  return [...f.slugs.map((x) => productBySlug(x)!.name), ...f.special.map((x) => x.name)];
}

const wants = (t: string) => /\b(want|need|require|looking for|interested|give me|send me|chahiye|chaiye|chahie|do you (have|sell|supply|provide|make)|milega|available|hai kya)\b/.test(t);

/** the visitor typed something */
export function answer(message: string, ctx: Context): Reply {
  const raw = message.replace(/^\s*(hi+|hello|hey|namaste|dear sir|sir|good (morning|afternoon|evening))[\s,!.]+(?=\S+\s+\S)/i, "");
  const said = clean(expand(raw));
  if (ctx.yes && /^(yes|yeah|yep|ya|haan?|han ji|haan ji|ji|sure|ok(ay)?|please( do)?|yes please|go ahead|theek hai|thik hai)$/.test(said)) return act(ctx.yes, ctx);
  if (/^(no|nope|nahi|nahin|not now|no thanks?( you)?)$/.test(said)) return { text: ["That is fine. Is there anything else you would like to know?"], chips: [{ label: "Help me choose", act: "choose:start" }, { label: "See all products", act: "categories" }] };
  return find(raw, ctx);
}

/** "all foam tapes", "PVC tapes": the whole group is shown */
const GROUPS: [RegExp, (typeof productCategories)[number]][] = [
  [/^(all bopp|bopp (and )?packaging) tapes$/, "BOPP & Packaging Tapes"],
  [/^(all )?paper ((and )?masking )?tapes$/, "Paper & Masking Tapes"],
  [/^(all )?foam tapes$/, "Foam Tapes"],
  [/^all double sided? tapes$/, "Double-Sided Tapes"],
  [/^(all )?foil,? duct (and )?drywall( tapes)?$/, "Foil, Duct & Drywall"],
  [/^(all )?(pvc|film|pvc (and )?film) tapes$/, "PVC & Film Tapes"],
  [/^(all )?(sealants?|sealants (and )?adhesives)$/, "Sealants & Adhesives"],
  [/^(all )?packaging (films|films (and )?foams)$/, "Packaging Films & Foams"],
];

function find(raw: string, ctx: Context): Reply {
  const t = clean(expand(raw));
  const all = read(expand(raw));
  const typed = topicSpelling(t);
  const { slugs, family, special, rest } = findProducts(all);

  // small talk
  if (/^(hi+|hello|hey+|namaste|namaskar|good (morning|afternoon|evening)|hii+)( there| sir| selmex| ji)?$/.test(t)) return { ...welcome(), text: [`${/namas/.test(t) ? "Namaste" : /good (morning|afternoon|evening)/.test(t) ? t.replace(/.*good (\w+).*/, "Good $1") : "Hello"}! How may I help you?`, "Tell me what you are looking for, or pick a product group."] };
  if (/^((ok(ay)? )?(thanks?( you)? )?(good ?)?(bye|night)( bye)?|see you( later)?|have a (good|nice) day|talk (to you )?later)$/.test(t)) return { text: ["Thank you for visiting Selmex. We look forward to working with you. Have a good day!"], chips: [QUOTE(ctx.product)], links: [callUs, whatsapp()] };
  if (/^(ok(ay)?|fine|great|nice|good|cool|got it|understood|theek hai|thik hai|accha|acha|hmm+|alright)$/.test(t)) return { text: ["Thank you. Is there anything else I can help you with?"], chips: [QUOTE(ctx.product), { label: "See all products", act: "categories" }, { label: "Help me choose", act: "choose:start" }] };
  if (/^((ok(ay)?|great|nice|fine) )?(thanks?( you)?( so much| very much| a lot)?|thank u|dhanyawad|dhanyavad|shukriya)( (sir|for (the|your) (help|information|reply|support)))?$/.test(t)) return { text: ["You are welcome. It was a pleasure to help you. Please ask me whenever you have another question."], chips: [QUOTE(ctx.product), { label: "See all products", act: "categories" }] };
  if (/\b(are you (a |an )?(bot|robot|human|real|ai|person)|who am i (talking|chatting))\b/.test(t))
    return { text: ["I am an automated assistant, not a person. I can answer questions about our products and orders. If you would like to speak with someone, our sales team will be glad to help you."], links: [callUs, whatsapp()] };

  if (/^(how are you( doing)?|how do you do|kaise ho|kya haal hai)$/.test(t)) return { ...welcome(), text: ["I am doing well, thank you for asking. How may I help you today?"] };
  if (/\b(what is your name|your name please|tum kaun|aap kaun)\b/.test(t)) return { text: ["I am the Selmex Assistant. I answer questions about our products and orders, and I can send your enquiry to our sales team."], chips: welcome().chips };
  if (/^(very |really |so )?(good|great|nice|excellent|awesome) (service|company|work|job|support|website|products)$|^(your|you|selmex) (?!.*\b(not|no|for|price|rate)\b).*\b(is|are|have) (a )?(very |really |so |the )?(good|great|nice|excellent|best|awesome)( (service|quality|products?|company|work|website))?$/.test(typed)) return { text: ["Thank you for the kind words. Our team will be glad to hear it. Is there anything I can help you with?"], chips: [QUOTE(ctx.product), { label: "See all products", act: "categories" }] };

  // an unhappy customer comes before everything else
  if (COMPLAINT.test(typed) && !/\b(policy|policies|terms)\b/.test(typed) && !(asks(raw) && /^\s*(is|are|does|do|which|what|how|can)\b/i.test(t) && !/\b(complain\w*|refund|return|replacement|service|staff|not repl\w+)\b/.test(typed))) return aboutBot.test(typed) && !/\b(service|staff|order|delivery|quality|company|selmex)\b/.test(typed) ? sorryBot(raw) : sorry(raw);
  if (/\b(stupid|idiot|dumb|nonsense|useless|bakwas|bekar)\b/.test(typed) || (aboutBot.test(typed) && /\b(you|bot|chat ?bot|assistant)\b/.test(typed) && /\bnot\b|\bwrong\b|\bno use\b/.test(typed))) return sorryBot(raw);
  if (/^(bad|very bad|so bad|worst|poor|not good|not happy|unhappy|i am (very )?(angry|upset|unhappy|disappointed))$/.test(typed)) return sorry(raw);

  if (/\b(weather|joke|cricket (match|score|team|world)|ipl|prime minister|president|politics|movie|song|poem|girlfriend|marry|horoscope|bitcoin|share market|homework|recipe|capital of|cook\w*|iphone|python|javascript|programming|news|astrology|dating|sell shoes|mobile price|train ticket|flight ticket|lottery|movie)\b/.test(t)) return { text: ["I am sorry, I can only help with Selmex products, packaging and orders. May I help you to find a tape, film, foam or sealant?"], chips: welcome().chips };

  const wanted = t.replace(/^(please )?((can you )?(show|see|list|give|tell)( me)?( the)?( list of)?|i (want|need)( to see)?|do you have) /, "").replace(/^(all )(your|the|types of|kinds of) /, "$1").replace(/ (please|list)$/, "");
  const group = productCategories.find((c) => c.toLowerCase() === raw.trim().toLowerCase()) ?? GROUPS.find(([name]) => name.test(wanted))?.[1];
  if (group) return act(`category:${group}`, ctx);

  // the visitor was asked "which product?" and now names it
  if (ctx.pending && (slugs.length || special.length) && !rest.length) {
    if (ctx.pending === "sample") return sampleForm(slugs[0] ? productBySlug(slugs[0])!.name : special[0].name);
    return find(`${raw} ${ctx.pending}`, { ...ctx, pending: undefined });
  }
  if (ctx.pending && family && !rest.length) return { text: [family.text, "Which one do you need?"], chips: productChips(family.slugs), pending: ctx.pending };

  // almost the same question as one on the website
  const full = useful(all);
  const hit = search(full, (d) => d.kind !== "product" && (!slugs.length || !d.slug || slugs.includes(d.slug)), slugs[0] ?? ctx.product);
  const exact = hit && hit.d.kind === "faq" && hit.cover >= 0.9 && hit.exact >= 0.75;

  // what a packaging buyer asks
  if (/\b(order status|track\w*|cancel (the |an |my )?order|order cancel\w*|where is my|my (order|material|goods|dispatch))\b/.test(typed)) return TOPICS.find((x) => x.when.source.includes("order status"))!.say(undefined, ctx);
  const pack = exact && useful(all).length > 1 && (!/\bjumbo\b/.test(t) || hit.d.slug === (slugs[0] ?? ctx.product)) ? undefined : findPacking(typed) ?? findPacking(t);
  if (pack?.figures && slugs[0] && productReport(slugs[0])) return figures(slugs[0]);
  if (pack && typeof pack.text === "function") return fromPacking(pack, t);
  if (pack && !(asksToBuy(t) && /\d/.test(t) && slugs.length && !asks(raw) && !pack.go)) return fromPacking(pack, t);

  // minimum order, delivery time, printing drum, samples: several can be asked at once
  const facts = orderAsked(typed);
  if (facts.length && !(facts.every((f) => f === "sample" || f === "price") && asksToBuy(t) && /\d/.test(t) && slugs.length && !asks(raw))) {
    const tape = special[0]?.name ?? (slugs.length ? undefined : ctx.item);
    // "moq?" after talking about masking tape means masking tape
    const printed = !facts.includes("drum") && /\b(print\w*|logo)\b/.test(typed) ? "bopp-packaging-tape" : undefined;
    const about = slugs[0] ?? printed ?? (tape || facts.includes("drum") ? undefined : ctx.product);
    const sample = facts[0] === "sample" && facts.length === 1;
    const drum = facts.includes("drum");
    const named = slugs[0] ?? special[0]?.name;
    if (sample && named && !asks(raw)) return sampleForm(productBySlug(named)?.name ?? named);
    // no product yet: ask for it, then answer exactly for that product
    if (facts.length === 1 && !drum && !about && !tape) return family ? { text: [whichProduct[facts[0]][1]], title: whichProduct[facts[0]][0], chips: productChips(family.slugs), pending: facts[0] } : which(facts[0]);
    if (sample) {
      const it = tape ?? productBySlug(about!)!.name;
      return { ...orderFacts(facts), end: `Would you like a sample of ${it}, or of another product?`, chips: [{ label: `Sample of ${it}`, act: tape ? `sample:${tape}` : `quote:${about}:sample` }, { label: "Another product", act: "which:sample" }], product: about, item: tape, yes: tape ? `sample:${tape}` : `quote:${about}:sample` };
    }
    return {
      ...orderFacts(facts, about, tape),
      chips: [drum ? { label: "Get a quote for printed tape", act: `quote:${about ?? "bopp-packaging-tape"}:printed` } : QUOTE(about), ...(drum || facts.length > 1 ? [] : [{ label: "Another product", act: `which:${facts[0]}` }]), ...(drum ? [] : [{ label: "Request a free sample", act: about ? `quote:${about}:sample` : tape ? `sample:${tape}` : "which:sample" }])],
      links: drum ? [{ label: "Send logo on WhatsApp", href: waHref("Hello Selmex, I want printed tape. I am sending you my logo / design.") }, { ...emailUs("Please find our logo / design attached.\n\nTape size:\nQuantity:\nNumber of colours:", "Printed tape: our logo / design"), label: "Send logo by email" }] : [callUs, whatsapp()],
      product: about,
      item: tape,
    };
  }

  // before the product questions, because "which companies use your tape" also sounds like "what is it used for"
  if (/\b(compan\w+|brands?|clients?|customers?)\b.*\b(use|uses|buy|buys|using)\b/.test(typed) && !slugs.length) return clients();

  // "what colours?" → about the product we are talking about, or ask which one
  const define = /^what (is|are|does|do)( a| an| the)? \w+( mean)?$/.test(t);
  const vague = !slugs.length && !family && rest.length > 0 && rest.every((w) => isDetail(w) || isFiller(w)) && rest.some(isDetail) && !rest.some((w) => /^(print|logo|brand)$/.test(w));
  if (vague && !define && !special.length) {
    if (ctx.item) return { title: ctx.item, text: [`We supply this one on request, so its ${DETAILS.find((d) => rest.some((w) => d.ask.test(w)))?.name ?? "details"} ${rest.some((w) => /^(colour|size|width)$/.test(w)) ? "are" : "is"} confirmed for each order. Shall I take your requirement?`], chips: [{ label: "Send my requirement", act: `need:${ctx.item}` }], item: ctx.item, yes: `need:${ctx.item}` };
    if (ctx.product) return productDetail(ctx.product, rest, ctx);
    return categoryList(["That depends on the product. Which one do you mean? Type its name or pick a group."], raw);
  }

  // "tape for glass"
  const need = /\b(tapes?|films?|foam|something|product) (for|to)\b/.test(t) && !/\b(difference|how)\b/.test(t);

  // "kraft vs bopp": the comparison of the two, not one question about them
  const versus = slugs.length === 2 && /\b(vs|versus)\b/i.test(raw) && compare.some((c) => c.of.every((s) => slugs.includes(s)));

  if (!special.length && !(asksToBuy(t) && full.length < 2) && hit && hit.cover >= 0.9 && hit.exact >= 0.75 && (rest.length || define) && !(need && full.length < 2) && !versus) return fromDoc(hit.d);

  // company and order questions
  const slug = slugs[0];
  const topic = TOPICS.find((x) => (x.when.test(t) || x.when.test(typed)) && !(need && x.when.source.includes("manufactur")));
  if (topic) {
    const about = slug ?? (!special.length && !ctx.item && (/\b(it|its|this|that|iska|iski|uska|uski)\b/.test(t) || rest.length <= 1) ? ctx.product : undefined);
    if (asksToBuy(t) && /\d/.test(t) && slug && !isQuestion(raw)) return { text: [], quote: { product: productBySlug(slug)!.name, note: raw } };
    const said = topic.say(about, special[0] ? { ...ctx, item: special[0].name } : ctx);
    return special[0] ? { ...said, item: special[0].name, product: undefined } : said;
  }

  if (asksToBuy(t) && !isQuestion(raw)) {
    const names = namedProducts(raw);
    const more = /\d/.test(t) || rest.some((w) => !/^(place|order|buy|purchase|quot\w*|enquir\w*|inquir\w*|bulk|send|make|give)$/.test(w));
    const known = talkedAbout(ctx);
    return { text: [], quote: { product: names.length ? names.join(", ").slice(0, 120) : more ? undefined : known, note: more ? raw : undefined } };
  }

  if (special[0] && !slugs.length) return specialCard(special[0], wants(t) ? "Yes, we can help with that. " : "");

  if (slugs.length > 1) {
    const asked = DETAILS.filter((d) => rest.some((w) => d.ask.test(w)));
    if (asked.length && rest.every((w) => isDetail(w) || isFiller(w))) {
      const value = (s: string) => (productDetails[s]?.options ?? []).filter(([label]) => asked.some((d) => d.rows.test(label))).map(([, v]) => v).join(", ");
      return { text: [], rows: slugs.slice(0, 3).map((s): [string, string] => [productBySlug(s)!.name, value(s) || "Please ask our sales team"]), chips: productChips(slugs.slice(0, 3)) };
    }
    const pair = compare.find((c) => c.of.every((s) => slugs.includes(s)));
    if (pair && slugs.length === 2) return { title: slugs.map((s) => productBySlug(s)!.name).join(" or "), text: [pair.text], chips: [...productChips(slugs), QUOTE()] };
    const names = (x: string) => slugs.every((s) => findProducts(words(x)).slugs.includes(s));
    if (hit && hit.cover >= 0.6 && names(hit.d.title)) return fromDoc(hit.d);
    const guide = guides.find((g) => names(g.title));
    return { text: guide?.sections[0].p ?? ["Here is what each one is for:"], links: guide ? [{ label: "Read the comparison", href: pathOf(guide) }] : undefined, rows: slugs.slice(0, 3).map((s): [string, string] => [productBySlug(s)!.name, productBySlug(s)!.blurb]), chips: productChips(slugs.slice(0, 3)) };
  }
  const double = FAMILIES[0];
  if (slug && family && double.slugs.includes(slug)) return { text: [double.text], chips: productChips(double.slugs), links: [double.href!] };
  if (slug && !rest.length && /^what (is|are|does)\b/.test(t)) {
    const meaning = docs.find((d) => d.kind === "faq" && d.slug === slug && /^what (is|does|are) [\w-]+( [\w-]+)?( tape| mean)?\?$/i.test(d.title));
    if (meaning) return fromDoc(meaning);
  }
  if (slug) {
    const found = productDetail(slug, rest, ctx, hit);
    if (found.unsure) {
      const job = needs.find((n) => n.slugs.includes(slug) && n.when.test(t));
      return job ? { ...found, text: [job.text] } : { ...found, chips: [{ label: "Ask the sales team", act: `question:${raw}` }, ...found.chips!.slice(0, 3)], yes: `question:${raw}`, unknown: true };
    }
    return wants(t) && !isQuestion(raw) && found.title === productBySlug(slug)!.name && !rest.some((w) => !isFiller(w))
      ? { ...found, text: [`Yes, we have this. ${productBySlug(slug)!.blurb}`], end: "Shall I take your requirement?", chips: [{ label: "Send my requirement", act: `quote:${slug}` }, ...questionChips(slug, undefined, 2)], yes: `quote:${slug}` }
      : found;
  }
  // a job: "tape for mirror", "how to stop a door rattling"
  const job = rest.length || family ? needs.find((n) => n.when.test(t)) : undefined;
  if (job && !(hit && hit.cover >= 0.9 && hit.exact >= 0.6 && full.length > 1 && !need)) return advice(job.text, job.slugs, job.special);
  if (family) {
    if (rest.length && hit && hit.cover >= 0.65) return fromDoc(hit.d);
    return { text: [family.text], chips: productChips(family.slugs), links: family.href ? [family.href] : undefined };
  }

  if (!full.length && wants(t)) return { ...choose("start"), text: ["Of course. I will help you to find the right one. What do you want to do?"] };
  if (!full.filter((w) => !isFiller(w) && !/^(product|item|list|everything)$/.test(w)).length) return categoryList([`We have ${products.length} products in eight groups. Which group are you interested in?`]);

  // "tape for glass" → products whose listed uses match
  const list = [...new Set(rest)].filter((w) => !isFiller(w) && !/^(best|suit|suitable|material|product|stick|fix|join|attach|paste|bond)$/.test(w));
  const sum = list.reduce((n, w) => n + worth(w), 0);
  const only = /\btapes?\b/.test(t) ? /tape/i : /\bfilms?\b/.test(t) ? /film/i : /./;
  const found = docs
    .filter((d) => d.kind === "product" && only.test(d.title) && d.slug !== "tape-dispenser")
    .map((d) => ({ d, cover: list.reduce((n, w) => n + worth(w) * (d.w.get(w) ?? 0), 0) / sum }))
    .filter((x) => x.cover >= 0.5)
    .sort((a, b) => b.cover - a.cover)
    .slice(0, 3);
  const fits = (): Reply => ({
    text: [found.length > 1 ? "These products from our range may fit:" : "This product from our range may fit:"],
    rows: found.map(({ d }): [string, string] => [d.title, d.text[0]]),
    chips: [...productChips(found.map(({ d }) => d.slug!)), QUOTE(found.length === 1 ? found[0].d.slug : undefined)],
  });
  const sector = sectors.find((s) => SECTOR_WORDS[s.slug]?.test(t));
  if (need && !sector && found.length && !(hit && hit.cover >= 0.9 && hit.exact >= 0.6 && full.length > 1)) return fits();
  if (hit && hit.cover >= 0.8) return fromDoc(hit.d);
  if (sector) return sectorReply(sector);
  if (found.length) return fits();

  if (hit && hit.cover >= 0.6) return fromDoc(hit.d);
  if (/\b\d+(\.\d+)? ?(mm|cm|inch|inches|meters?|metres?|mtr|micron|mic)\b/.test(t)) return { text: ["Yes, we make sizes to order. Which product is it for? Type its name, or send me your requirement."], chips: [QUOTE(), { label: "See all products", act: "categories" }] };
  if (/\b(help|menu|start|question)\b/.test(t) && full.length <= 2) return { ...welcome(), text: ["Of course. What are you looking for?"] };
  return fallback(raw, t);
}
