/**
 * All editable site content lives here.
 * Product names, specs and addresses come from the Selmex product brochure.
 * Anything marked  TODO  is still a placeholder.
 */

export const company = {
  name: "Selmex Industries Private Limited",
  short: "Selmex",
  established: 1967,
  tagline: "Packaging & Bonding Solutions",
  // primary contact shown in the header (contact details from the brochure)
  phone: "011-41600641", // office landline for now; new mobile numbers to come from Selmex
  email: "nitish@foamtapes.in",
  // management and sales: get every website enquiry, and are given in the chat to customers who prefer email
  enquiryEmails: ["md@selmex.in", "sales@selmex.in"],
  whatsapp: "918882576457", // +91 88825 76457 — digits only, with country code
  website: "www.selmex.in",
  // Companies Act 2013 s.12(3)(c): show CIN on official publications. Fill these in; they appear in the footer once set.
  cin: "U13946DL2023PTC411593",
  gstin: [
    { state: "Delhi", no: "07ABKCS4227R1ZM" },
    { state: "Haryana", no: "06ABKCS4227R1ZO" },
  ],
  offices: [
    {
      label: "Registered Office",
      city: "Karol Bagh, New Delhi",
      address: "T-2312, Faiz Road, Karol Bagh, New Delhi – 110005",
      phones: ["011-41600641"],
      emails: ["nitish@foamtapes.in", "md@selmex.in"],
      // Google Maps listing "Selmex industries"
      geo: { lat: 28.6458278, lng: 77.1974975 },
      mapLink: "https://maps.app.goo.gl/vvCLja36MFkKjAZJ7",
    },
    {
      label: "Works",
      city: "Bahadurgarh, Haryana",
      address: "GR-100, Ganpati Dham Industrial Area, Bahadurgarh, Haryana – 124507",
      phones: ["01276-298820"],
      emails: ["selmexent@gmail.com", "info@foamtapes.in"],
      // Google Maps listing "Selmex industries haryana unit"
      geo: { lat: 28.7109888, lng: 76.9037728 },
      mapLink: "https://maps.app.goo.gl/kywHwRuAN87TGyqw7",
    },
  ],
};

/** "011-41600641" → "tel:+911141600641", "+91 98765 43210" → "tel:+919876543210" */
export const telHref = (n: string) => {
  const d = n.replace(/[^\d+]/g, "");
  return "tel:" + (d.startsWith("+") ? d : d.startsWith("0") ? "+91" + d.slice(1) : d);
};

export { siteUrl } from "@/lib/site";

/** Printable PDF catalogue (generated from /catalogue — see scripts/build-catalogue.ps1) */
export const catalogueUrl = "/selmex-catalogue.pdf";

/** WhatsApp chat link with a pre-filled message */
export const waHref = (text: string) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: company.established, suffix: "", label: "Established", plain: true },
  { value: 36, suffix: "+", label: "Products in our range" },
  { value: 2, suffix: "", label: "Locations — Delhi & Bahadurgarh" },
  { value: 10, suffix: "+", label: "Export countries" }, // TODO: confirm figure
];

/* ───────────── Products (from brochure) ───────────── */

/** groups by type of tape; the industries have their own lists in lib/sectors.ts */
export const productCategories = [
  "Paper & Masking Tapes",
  "BOPP & Packaging Tapes",
  "Foam Tapes",
  "Double-Sided Tapes",
  "Foil, Duct & Drywall",
  "PVC & Film Tapes",
  "Sealants & Adhesives",
  "Packaging Films & Foams",
] as const;

export type Product = {
  slug: string;
  name: string;
  category: (typeof productCategories)[number];
  blurb: string;
  specs: string[];
  /** "cut" = product cut-out shown on brand background, "photo" = full-bleed photo */
  /** cut = transparent render on blue; studio = retouched photo on cream; photo = full-bleed photo */
  fit: "cut" | "studio" | "photo";
  badge?: string;
  featured?: boolean;
  /** supplied on request: the pages say "supplier", not "made in our plant", until Selmex confirms where it is made */
  supplied?: boolean;
};

const p = (x: Product) => x;

export const products: Product[] = [
  // Paper & Masking Tapes
  p({
    slug: "masking-tape", name: "Masking Tape", category: "Paper & Masking Tapes", fit: "studio", featured: true,
    blurb: "Crepe-paper tape with natural rubber adhesive for indoor and outdoor paint masking.",
    specs: ["80°C / 30 min", "20–45 m rolls", "Jumbo 1250 / 1550 mm"],
  }),
  p({
    slug: "brown-masking-tape", name: "Brown Masking Tape", category: "Paper & Masking Tapes", fit: "studio",
    blurb: "Brown crepe paper tape with a strong adhesive for carton sealing, splicing and packing.",
    specs: ["0.130 mm", "48 / 72 mm wide", "50 m rolls"],
  }),
  p({
    slug: "kraft-paper-tape", name: "Kraft Paper Tape", category: "Paper & Masking Tapes", fit: "studio", featured: true,
    blurb: "Brown kraft paper tape with hot-melt, rubber or acrylic adhesive for carton sealing and wire wrapping.",
    specs: ["Brown", "Hot melt / rubber", "Carton sealing"],
  }),
  p({
    slug: "water-activated-kraft-tape", name: "Water Activated Kraft Tape", category: "Paper & Masking Tapes", fit: "studio", badge: "Eco",
    blurb: "100% pulp kraft paper with plant-starch adhesive — tamper-proof, eco-friendly and printable.",
    specs: ["Reinforced", "Tamper proof", "Custom print"],
  }),
  p({
    slug: "tape-dispenser", name: "Water Activated Tape Dispenser", category: "Paper & Masking Tapes", fit: "studio",
    blurb: "Heavy-duty PP dispenser that evenly moistens and cleanly cuts water-activated kraft tape.",
    specs: ["Light weight", "Steel blade", "Built-in brush"],
  }),

  // BOPP & Packaging Tapes
  p({
    slug: "bopp-packaging-tape", name: "BOPP Packaging Tape", category: "BOPP & Packaging Tapes", fit: "studio", badge: "Best seller", featured: true,
    blurb: "BOPP film tape with water-acrylic or hot-melt adhesive for carton sealing, box packaging and gift wrapping.",
    specs: ["35–70 micron", "Transparent / brown", "Special colours"],
  }),
  p({
    slug: "laser-tape", name: "Laser Tape", category: "BOPP & Packaging Tapes", fit: "studio",
    blurb: "Holographic BOPP tape for decoration, carton sealing, packaging and stationery.",
    specs: ["39 micron", "Silver / colours", "Water acrylic"],
  }),
  p({
    slug: "cross-filament-tape", name: "Cross Filament Tape", category: "BOPP & Packaging Tapes", fit: "studio", featured: true,
    blurb: "Fibreglass-reinforced tape for heavy-duty packaging of metal, wood, furniture and white goods.",
    specs: ["160 micron", "Fibreglass backing", "Heavy duty"],
  }),
  p({
    slug: "hdpe-tape", name: "HDPE Tape", category: "BOPP & Packaging Tapes", fit: "studio",
    blurb: "High-shear tape for joining HDPE bags, FIBC bag jointing and heavy carton sealing.",
    specs: ["High shear", "FIBC jointing", "Blue / white / red / green"],
  }),

  // Foam Tapes
  p({
    slug: "gasket-eva-tape", name: "Gasket / EVA Tape", category: "Foam Tapes", fit: "studio",
    blurb: "EVA gasket tape for sealing and cushioning in a wide range of widths.",
    specs: ["1–8 mm", "6–1500 mm wide", "White / black"],
  }),
  p({
    slug: "white-eva-foam-tape", name: "White EVA Foam Tape", category: "Foam Tapes", fit: "studio",
    blurb: "White 6 mm EVA foam tape with hot melt adhesive for sealing, cushioning and filling larger gaps.",
    specs: ["6 mm thick", "Custom widths", "Hot melt adhesive"],
  }),
  p({
    slug: "deer-foam-tape", name: "Deer Foam Tape", category: "Foam Tapes", fit: "studio", supplied: true,
    blurb: "White EVA foam tape with a yellow liner for fixing and cushioning parts in vehicles, appliances and interiors.",
    specs: ["2 mm thick", "Yellow liner", "0 to 80°C"],
  }),
  p({
    slug: "spacer-tape", name: "Spacer Tape", category: "Foam Tapes", fit: "studio",
    blurb: "EVA foam tape with solvent acrylic adhesive for space filling in structural facades.",
    specs: ["2–8 mm", "EVA foam", "Blue film liner"],
  }),
  p({
    slug: "nitrile-foam-tape", name: "Nitrile Foam Tape", category: "Foam Tapes", fit: "studio",
    blurb: "Nitrile foam tape with solvent acrylic adhesive for ducting, HVAC and pipe joints.",
    specs: ["3–13 mm", "Paper liner", "Ducting / HVAC"],
  }),
  p({
    slug: "black-neoprene-foam-tape", name: "Black Neoprene Foam Tape", category: "Foam Tapes", fit: "studio",
    blurb: "Black neoprene foam tape with solvent adhesive for HVAC ducts, gaskets and gap filling.",
    specs: ["6 mm thick", "15 mm × 5 m", "Solvent adhesive"],
  }),
  p({
    slug: "acrylic-foam-tape", name: "Acrylic Foam Tape (XHB)", category: "Foam Tapes", fit: "studio", featured: true, badge: "High bond",
    blurb: "Extra-high-bonding acrylic foam tape for automotive trims, nameplates and structural glazing.",
    specs: ["0.25–2 mm", "Clear / white / grey", "Red liner"],
  }),

  // Double-Sided Tapes
  p({
    slug: "double-sided-tissue-tape", name: "Double Sided Tissue Tape", category: "Double-Sided Tapes", fit: "studio",
    blurb: "Tissue tape in hot-melt (general) and solvent grades for embroidery, nameplates and foam lamination.",
    specs: ["60–100 micron", "Hot melt / solvent", "Jumbo rolls"],
  }),
  p({
    slug: "double-sided-pet-tape", name: "Double Sided PET Tape", category: "Double-Sided Tapes", fit: "studio",
    blurb: "Red polyester tape for gasket mounting, nameplates, PCB fixing and flex jointing.",
    specs: ["125–205 micron", "Solvent acrylic", "Red PP liner"],
  }),

  // Foil, Duct & Drywall
  p({
    slug: "aluminium-foil-tape", name: "Aluminium Foil Tape", category: "Foil, Duct & Drywall", fit: "studio", featured: true,
    blurb: "Foil tape for sealing joints and seaming against moisture and vapour on insulation.",
    specs: ["25–50 micron foil", "Acrylic adhesive", "Release liner"],
  }),
  p({
    slug: "foil-scrim-kraft-tape", name: "Foil-Scrim-Kraft Tape", category: "Foil, Duct & Drywall", fit: "studio",
    blurb: "Aluminium foil laminated with kraft paper for vapour-tight sealing of foil jacketing.",
    specs: ["165 micron total", "Hot melt / solvent", "FSK"],
  }),
  p({
    slug: "cloth-duct-tape", name: "Cloth Duct Tape", category: "Foil, Duct & Drywall", fit: "studio",
    blurb: "PE-laminated cloth tape for pipe wrapping and heavy-duty packaging.",
    specs: ["Mesh 27–70", "Silver / colours", "Hot melt / rubber"],
  }),
  p({
    slug: "drywall-tape", name: "Drywall Tape", category: "Foil, Duct & Drywall", fit: "studio", supplied: true,
    blurb: "Self-adhesive joint tape for sealing drywall joints and reinforcing gypsum board seams.",
    specs: ["50 mm (2 inch)", "0.25–0.35 mm", "90–150 m rolls"],
  }),

  // PVC & Film Tapes
  p({
    slug: "pvc-insulation-tape", name: "PVC Electrical Tape", category: "PVC & Film Tapes", fit: "studio",
    blurb: "Flame-retardant PVC insulation tape withstanding up to 6500 V AC, in fade-resistant colours.",
    specs: ["Up to 70°C", "6500 V AC", "Flame retardant"],
  }),
  p({
    slug: "pvc-fine-line-tape", name: "PVC Fine Line Tape", category: "PVC & Film Tapes", fit: "studio",
    blurb: "Plasticised PVC masking tape for curved lines, irregular panels and seams.",
    specs: ["120 / 150 micron", "163°C / 60 min", "Green / blue"],
  }),
  p({
    slug: "floor-marking-tape", name: "PVC Floor Marking Tape", category: "PVC & Film Tapes", fit: "studio",
    blurb: "Single and double-colour PVC tape for warning and marking hazardous areas.",
    specs: ["130–170 micron", "Single colours", "Yellow & black"],
  }),
  p({
    slug: "protection-tape", name: "Protection Tape", category: "PVC & Film Tapes", fit: "studio",
    blurb: "PE film tape protecting floors, carpets, glass and aluminium panels. Printing available.",
    specs: ["2 ft × 100 ft", "White / blue", "Black & white"],
  }),
  p({
    slug: "kapton-tape", name: "Kapton Tape", category: "PVC & Film Tapes", fit: "studio", supplied: true,
    blurb: "Amber polyimide film tape with silicone adhesive for high-heat masking and electrical insulation.",
    specs: ["260°C", "0.055 mm", "33 m rolls"],
  }),
  p({
    slug: "blue-holding-tape", name: "Blue Holding Tape", category: "PVC & Film Tapes", fit: "studio", supplied: true,
    blurb: "Blue polyester tape for holding parts in place for a short time. Easy to remove without residue.",
    specs: ["80 micron", "Polyester (PET)", "150°C, 15 min"],
  }),

  // Sealants & Adhesives
  p({
    slug: "silicone-sealant-789", name: "Glass Seal 789 Silicone", category: "Sealants & Adhesives", fit: "studio",
    blurb: "Neutral-cure, non-bleeding weather silicone for facades, glazing and solar panels.",
    specs: ["Neutral cure", "Weatherproof", "Solar & glazing"],
  }),
  p({
    slug: "nail-free-glue", name: "Superr Bond Nail Free Glue", category: "Sealants & Adhesives", fit: "studio",
    blurb: "Building adhesive for ACP sheets, cladding, flooring, mouldings, mirrors and tiles.",
    specs: ["ACP & cladding", "Tiles & glass", "No nails"],
  }),
  p({
    slug: "pu-foam", name: "Hacker PU Foam", category: "Sealants & Adhesives", fit: "studio",
    blurb: "One-component self-expanding PU foam — CFC-free, high filling and insulation value.",
    specs: ["750 ml", "Thermal & acoustic", "CFC free"],
  }),

  // Packaging Films & Foams
  p({
    slug: "stretch-film", name: "Stretch Film", category: "Packaging Films & Foams", fit: "studio",
    blurb: "LLDPE stretch film for manual and automatic pallet wrapping.",
    specs: ["23 micron", "75 mm core", "Manual / machine"],
  }),
  p({
    slug: "pof-shrink-film", name: "POF Shrink Film", category: "Packaging Films & Foams", fit: "studio",
    blurb: "Strong, tear-resistant polyolefin shrink film for manual to fully automatic shrink lines.",
    specs: ["Food contact", "Tear resistant", "Tamper proof"],
  }),
  p({
    slug: "air-bubble-film", name: "Air Bubble Film", category: "Packaging Films & Foams", fit: "studio",
    blurb: "Lightweight cushioning film in rolls, pouches and cut pieces. Anti-static grades available.",
    specs: ["Anti-static option", "Rolls & pouches", "100% recyclable"],
  }),
  p({
    slug: "epe-foam", name: "EPE Foam", category: "Packaging Films & Foams", fit: "studio",
    blurb: "Closed-cell polyethylene foam sheets and rolls for cushioning and protective packaging.",
    specs: ["Sheets & rolls", "Anti-static PE", "Recyclable"],
  }),
  p({
    slug: "pe-bags", name: "PE & CPE Bags", category: "Packaging Films & Foams", fit: "studio",
    blurb: "LDPE and chlorinated PE bags protecting electronics and goods from dust, moisture and scratches.",
    specs: ["50+ micron", "All sizes", "Custom branding"],
  }),
];

export const featuredProducts = products.filter((x) => x.featured);
export const productBySlug = (slug: string) => products.find((x) => x.slug === slug);

/* ───────────── Categories & services ───────────── */

export const categories = [
  {
    title: "Paper & Masking Tapes",
    text: "Masking, brown masking, kraft and water-activated tapes, with a dispenser for kraft tape.",
    icon: "Layers",
    tags: ["Masking", "Kraft", "Water activated"],
  },
  {
    title: "BOPP & Packaging Tapes",
    text: "BOPP, holographic laser, cross filament and HDPE tapes for cartons, bags and heavy packing.",
    icon: "Package",
    tags: ["BOPP", "Cross filament", "HDPE"],
  },
  {
    title: "Foam Tapes",
    text: "EVA, deer foam, spacer, nitrile, neoprene and acrylic foam (XHB) tapes for sealing and bonding.",
    icon: "Handshake",
    tags: ["EVA", "Nitrile", "Acrylic XHB"],
  },
  {
    title: "Double-Sided Tapes",
    text: "Tissue and PET tapes for mounting, nameplates, embroidery and lamination.",
    icon: "Stamp",
    tags: ["Tissue", "PET"],
  },
  {
    title: "Foil, Duct & Drywall",
    text: "Aluminium foil, FSK, cloth duct and drywall tapes for insulation, pipes and wall joints.",
    icon: "Wind",
    tags: ["Foil", "FSK", "Duct"],
  },
  {
    title: "PVC & Film Tapes",
    text: "PVC electrical, fine line, floor marking, protection, Kapton and holding tapes.",
    icon: "Zap",
    tags: ["Electrical", "Protection", "Kapton"],
  },
  {
    title: "Sealants & Adhesives",
    text: "Glass Seal silicone, Superr Bond nail-free glue and Hacker PU foam for construction.",
    icon: "Droplets",
    tags: ["Silicone", "Nail-free glue", "PU foam"],
  },
  {
    title: "Packaging Films & Foams",
    text: "Stretch film, POF shrink film, air bubble film, EPE foam and PE/CPE bags.",
    icon: "Boxes",
    tags: ["Stretch", "Bubble", "EPE"],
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

/** Link that opens the product list already filtered to a category card */
export const categoryHref = (title: string) => {
  const c = productCategories.find((x) => title.startsWith(x));
  return c ? `/products?category=${encodeURIComponent(c)}#products` : "/products";
};

// Industries and their product lists live in lib/sectors.ts

export const exportRegions = ["Europe", "UK"]; // confirmed by Selmex, 22 Dec 2026
