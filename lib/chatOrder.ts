/**
 * Order facts the chat assistant may state: minimum order (MOQ), delivery time, printing drum cost and samples.
 * Every figure here was given by Selmex (28 Dec 2026). To change one, change it here only.
 */
import { productBySlug } from "@/lib/content";

export type Fact = "moq" | "time" | "drum" | "sample" | "price";

export const DRUM_COST = 7000; // rupees, for each colour of each design
export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const BOPP = "bopp-packaging-tape";
/** products with their own minimum order; every other product: OTHER_MOQ */
const MOQ: Record<string, string> = { [BOPP]: "10 boxes", "air-bubble-film": "5,000 pieces", "pe-bags": "5,000 pieces" };
const OTHER_MOQ = "15 to 20 boxes";
export const BOPP_MIN_BOXES = 10;
const BOPP_DAYS = "10 days";
const OTHER_DAYS = "3 days";
const EARLY = "If it is ready earlier, we will inform you.";
const MORE = "The more you order, the better the rate.";

/* ───────────── what is asked ───────────── */

const NOT_ORDER = /\b(thickness|thin\w*|micron|width|temperature|heat|length|voltage|cur(e|es|ing)|dry|drying|set|last|lasts|leave|remove|store|storage|keep|expand|hold|carton weight)\b/;
const ASK: [Fact, RegExp][] = [
  ["drum", /\b(drums?|cylinders?|(printing|print) (plates?|blocks?|rollers?)|(development|making|design|artwork|plate|block|set ?up|tooling) (cost|costs|charges?|price|fees?)|print(ing|ed)? (cost|costs|charges?|price|rates?))\b/],
  ["moq", /\b(moq|minimum|smallest|least|kam se kam|(small|less|low|lower|trial|few|single|one) (order|quantity|quantities|rolls?|box|boxes|pieces?)|(only|just) (\d|one|two|five)+ (rolls?|box|boxes|pieces?|cartons?)|can (i|we) (order|get|buy|have|purchase|take) \d+ (rolls?|box|boxes|pieces?|cartons?))\b/],
  ["time", /\b(lead time|time ?line|turn ?around|(delivery|dispatch|supply|production|making|shipping) (time|days|period|schedule)|(how|kitn[aei]) (many |much |long |soon |fast |quick\w* )?.*\b(days?|time|deliver\w*|dispatch\w*|ship|receive|ready|din)|when (can|will|do) .*\b(deliver\w*|get|receive|dispatch\w*|ready|send|supply)|kab tak|kitne din|urgent\w*|same day|next day|ready stock|immediate\w*|fast delivery|quick delivery|early delivery|deliver (fast|quickly|early|urgently))\b/],
  ["sample", /\b(samples?|sampling|trial (roll|piece|material))\b/],
  ["price", /\b(price|prices|pricing|rates?|cost|costs|quotation|discount|bhav|daam|kimat|keemat)\b/],
];

/** which order facts a message asks for; empty when it is about something else */
export function orderAsked(t: string): Fact[] {
  if (/\bhow many (rolls?|pieces?|tapes?|sheets?|bags?)\b.*\b(in|per)\b/.test(t)) return [];
  const found = ASK.filter(([f, r]) => r.test(t) || (f === "time" && /\bmoq\b.*\btime\b|\btime\b.*\bmoq\b/.test(t))).map(([f]) => f);
  if (!found.includes("moq") && !found.includes("drum") && NOT_ORDER.test(t)) return found.filter((f) => f === "sample");
  if (NOT_ORDER.test(t) && !/\b(moq|order|quantity)\b/.test(t)) return found.filter((f) => f !== "moq" && f !== "time");
  // "printing cost" is the drum, not a second question about the price
  if (found.includes("drum") && !/\b(tapes?|bags?|film)\b.*\b(price|rate|quotation)|\b(price|rate|quotation)\b.*\b(tapes?|bags?|film)\b/.test(t)) return found.filter((f) => f !== "price");
  if (found.length === 1 && found[0] === "price") return /\b(print\w*|logo)\b/.test(t) ? ["price", "drum"] : [];
  return found;
}

/** the question when we do not know the product yet: [title, text] */
export const whichProduct: Record<Fact, [title: string, text: string]> = {
  moq: ["Minimum order (MOQ)", "Our minimum order depends on the product. Which product do you need?"],
  time: ["Delivery time", "Our delivery time depends on the product. Which product do you need?"],
  sample: ["Free samples", "Yes, our samples are free anywhere in India. Outside India you pay only the shipping. Which product would you like to test?"],
  price: ["Price", "The price depends on the product, size, quantity and printing. Which product do you need?"],
  drum: ["", ""],
};
/** what "Show all products" lists */
export const allProducts = (f: Fact) => orderFacts([f]);

/* ───────────── what we say ───────────── */

/** `special`: a tape on request, whose figures are confirmed for each order */
export function orderFacts(asked: Fact[], slug?: string, special?: string): { title: string; text: string[]; rows?: [string, string][] } {
  const name = special ?? (slug ? productBySlug(slug)!.name : "");
  const onRequest = Boolean(special) || slug === "tape-dispenser" || Boolean(slug && productBySlug(slug)?.supplied);
  const own = slug ? MOQ[slug] : undefined;
  const moq = own ?? `Usually ${OTHER_MOQ}`;
  const days = slug === BOPP ? BOPP_DAYS : `Usually ${OTHER_DAYS}`;
  const confirm = "Our sales team confirms it with your quotation.";
  const drum = `${rupees(DRUM_COST)} per colour, per design`;

  if (asked.length > 1) {
    const rows: Record<Fact, [string, string]> = {
      moq: ["Minimum order", onRequest ? "Confirmed with the quotation" : name ? moq : `BOPP tape: 10 boxes. Bubble pouches: 5,000 pieces. Other products: usually ${OTHER_MOQ}`],
      time: ["Delivery time", onRequest ? "Confirmed with the quotation" : name ? days : `BOPP tape: ${BOPP_DAYS}. Other products: usually ${OTHER_DAYS}`],
      drum: ["Printing drum", drum],
      sample: ["Samples", "Free across India. Outside India you pay only the shipping"],
      price: ["Price", "Depends on size, quantity and printing"],
    };
    return { title: name ? `${name}: order details` : "Order details", text: [], rows: asked.map((f) => rows[f]) };
  }
  switch (asked[0]) {
    case "drum":
      return {
        title: "Printing drum (cylinder) cost",
        text: [
          "The drum is the cylinder that carries your design and prints it on the tape. Each colour needs its own drum.",
          `The development cost is ${drum}. For example, one design in 2 colours costs 2 × ${rupees(DRUM_COST)} = ${rupees(DRUM_COST * 2)}.`,
          "To go ahead, please send us your logo or design.",
        ],
      };
    case "sample":
      return { title: "Free samples", text: ["Samples of all our products are free anywhere in India. Outside India the sample is also free, and you pay only the shipping charges."] };
    case "time":
      if (onRequest) return { title: `${name}: delivery time`, text: [`We supply this one on request. ${confirm}`] };
      if (slug === BOPP) return { title: `${name}: delivery time`, text: [`Our lead time for BOPP tape is ${BOPP_DAYS}. ${EARLY}`] };
      if (slug) return { title: `${name}: delivery time`, text: [`Our lead time is usually ${OTHER_DAYS}. It can change with the product and quantity, so our sales team confirms the date with your order.`] };
      return { title: "Delivery time", text: [`It depends on the product. ${EARLY}`], rows: [["BOPP tape", BOPP_DAYS], ["Other products", `Usually ${OTHER_DAYS}`]] };
    default:
      if (onRequest) return { title: `${name}: minimum order`, text: [`We supply this one on request. ${confirm}`] };
      if (own) return { title: `${name}: minimum order`, text: [`Our minimum order (MOQ) is ${own}${slug === "air-bubble-film" ? " for bubble pouches" : ""}. ${MORE}`] };
      if (slug) return { title: `${name}: minimum order`, text: [`Our minimum order (MOQ) is usually ${OTHER_MOQ}. It changes from product to product, so our sales team confirms it with your quotation. ${MORE}`] };
      return { title: "Minimum order (MOQ)", text: ["It depends on the product."], rows: [["BOPP tape", MOQ[BOPP]], ["Bubble pouches", MOQ["air-bubble-film"]], ["Other products", `Usually ${OTHER_MOQ}`]] };
  }
}
