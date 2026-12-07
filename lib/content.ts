/**
 * All editable site content lives here.
 * Anything marked  TODO  is a placeholder — replace with real Selmex details.
 */

export const company = {
  name: "Selmex Industries Private Limited",
  short: "Selmex",
  tagline: "BOPP Tapes · Special Tapes · Packaging Solutions",
  // TODO: real phone / email / WhatsApp
  phone: "+91 00000 00000",
  email: "sales@selmex.in",
  whatsapp: "910000000000", // digits only, with country code
  offices: [
    {
      label: "Corporate Office",
      city: "Karol Bagh, New Delhi",
      address: "Karol Bagh, New Delhi – 110005, India", // TODO: full street address
    },
    {
      label: "Manufacturing Plant",
      city: "Bahadurgarh, Haryana",
      address: "Bahadurgarh, Jhajjar District, Haryana, India", // TODO: full plant address
    },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
];

// TODO: replace with real figures
export const stats = [
  { value: 15, suffix: "+", label: "Years of manufacturing" },
  { value: 200, suffix: "+", label: "Tape & packaging SKUs" },
  { value: 1000, suffix: "+", label: "B2B clients & traders" },
  { value: 10, suffix: "+", label: "Export countries" },
];

export type Product = {
  slug: string;
  name: string;
  category: string;
  blurb: string;
  specs: string[];
  /** colours used to draw the placeholder tape roll until real photos arrive */
  tape: { film: string; edge: string; print?: string };
  badge?: string;
};

export const featuredProducts: Product[] = [
  {
    slug: "brown-bopp-tape",
    name: "Brown BOPP Tape",
    category: "BOPP Tapes",
    blurb: "High-tack carton sealing tape for e-commerce, logistics and warehouse packing.",
    specs: ["24–72 mm", "Up to 1000 m", "40–50 micron"],
    tape: { film: "#b7793a", edge: "#8a5a28" },
    badge: "Best seller",
  },
  {
    slug: "transparent-bopp-tape",
    name: "Transparent BOPP Tape",
    category: "BOPP Tapes",
    blurb: "Crystal-clear, low-noise tape with strong acrylic adhesive for everyday sealing.",
    specs: ["12–72 mm", "Low-noise option", "Hot-melt / acrylic"],
    tape: { film: "#e8dfcf", edge: "#c9bba3" },
  },
  {
    slug: "printed-bopp-tape",
    name: "Custom Printed Tape",
    category: "Printed Tapes",
    blurb: "Your logo on every carton. Brand protection and tamper evidence in one roll.",
    specs: ["Up to 3 colours", "Any message / logo", "Low MOQ"],
    tape: { film: "#f2efe8", edge: "#d6cfc1", print: "#e3202a" },
    badge: "Brand it",
  },
  {
    slug: "double-sided-tape",
    name: "Double-Sided Tape",
    category: "Special Tapes",
    blurb: "Tissue and foam double-sided tapes for mounting, bonding and assembly lines.",
    specs: ["Tissue / foam", "Permanent bond", "Industrial grade"],
    tape: { film: "#fbfbf7", edge: "#e2e0d6" },
  },
  {
    slug: "masking-tape",
    name: "Masking Tape",
    category: "Special Tapes",
    blurb: "Crepe-paper masking tape that peels clean — for painting, automotive and labelling.",
    specs: ["Crepe paper", "Clean removal", "Heat options"],
    tape: { film: "#f0dca8", edge: "#cdb377" },
  },
  {
    slug: "coloured-bopp-tape",
    name: "Coloured BOPP Tape",
    category: "BOPP Tapes",
    blurb: "Red, blue, green, yellow and more — colour-code shipments and warehouse zones.",
    specs: ["10+ colours", "Stock & custom", "Colour coding"],
    tape: { film: "#2e3192", edge: "#1d206a" },
  },
];

export const categories = [
  {
    title: "BOPP Packaging Tapes",
    text: "Brown, transparent, coloured and low-noise carton sealing tapes in every width and length.",
    icon: "Package",
    tags: ["Carton sealing", "Jumbo rolls", "Machine grade"],
  },
  {
    title: "Special & Industrial Tapes",
    text: "Double-sided, masking, cloth, foam, PVC, floor-marking and more — engineered for specific jobs.",
    icon: "Layers",
    tags: ["Double-sided", "Masking", "Foam & PVC"],
  },
  {
    title: "Custom Printed Tapes",
    text: "Logo-printed tapes in up to 3 colours that turn every box into brand advertising.",
    icon: "Stamp",
    tags: ["Branding", "Tamper evident", "Low MOQ"],
  },
  {
    title: "Industrial Adhesives",
    text: "Adhesive solutions for packaging lines, laminating and assembly applications.",
    icon: "Droplets",
    tags: ["Packaging lines", "Bonding", "Bulk supply"],
  },
  {
    title: "Packaging Solutions",
    text: "Stretch film, dispensers and complete end-of-line packing supplies from one partner.",
    icon: "Boxes",
    tags: ["Stretch film", "Dispensers", "Consumables"],
  },
  {
    title: "OEM & Private Label",
    text: "Your brand, our manufacturing. Private-label tapes for traders, distributors and exporters.",
    icon: "Handshake",
    tags: ["Traders", "Distributors", "Export"],
  },
];

export const process = [
  { step: "01", title: "Film & raw material", text: "Graded BOPP film and adhesives sourced and checked on arrival." },
  { step: "02", title: "Adhesive coating", text: "Uniform coating for consistent tack, holding power and unwind." },
  { step: "03", title: "Printing", text: "Logo and message printing for branded and security tapes." },
  { step: "04", title: "Slitting & rewinding", text: "Jumbo rolls slit to exact width and length for every order." },
  { step: "05", title: "Quality checks", text: "Thickness, adhesion and length tested batch by batch." },
  { step: "06", title: "Packing & dispatch", text: "Packed for domestic routes and export containers from Bahadurgarh." },
];

export const industries = [
  { name: "E-commerce & Logistics", icon: "Truck" },
  { name: "FMCG & Food", icon: "ShoppingBasket" },
  { name: "Pharmaceuticals", icon: "Pill" },
  { name: "Electronics & Appliances", icon: "Cpu" },
  { name: "Automotive", icon: "Car" },
  { name: "Textiles & Garments", icon: "Shirt" },
  { name: "Furniture & Hardware", icon: "Hammer" },
  { name: "Wholesale & Traders", icon: "Store" },
];

export const exportRegions = ["Middle East", "Africa", "South Asia", "South-East Asia", "Europe"]; // TODO: confirm
