/**
 * Extra content for each product's detail page (/products/[slug]).
 * Facts come from the Selmex brochure — please review and correct anything that
 * differs from your current specifications.
 *
 *  uses     → "Applications" list
 *  options  → rows of the "Specifications" table  [label, value]
 *  variants → optional chips, e.g. colours / grades
 */

export type ProductDetail = {
  uses: string[];
  options: [string, string][];
  variants?: string[];
};

export const productDetails: Record<string, ProductDetail> = {
  "bopp-packaging-tape": {
    uses: ["Carton sealing", "Box packaging", "E-commerce dispatch", "Gift wrapping", "Custom printed branding"],
    options: [
      ["Film", "BOPP (biaxially oriented polypropylene)"],
      ["Adhesive", "Water-based acrylic / hot melt"],
      ["Thickness", "35–70 micron"],
      ["Colours", "Transparent, brown and special colours"],
      ["Printing", "Logo and message printing available"],
      ["Supply", "Cut rolls and jumbo rolls"],
    ],
    variants: ["Transparent", "Brown", "Coloured", "Printed"],
  },
  "kraft-paper-tape": {
    uses: ["Carton sealing", "Wire and cable wrapping", "Eco-friendly packaging", "Bundling"],
    options: [
      ["Backing", "Brown kraft paper"],
      ["Adhesive", "Hot melt / rubber / acrylic"],
      ["Colour", "Brown"],
      ["Supply", "Cut rolls and jumbo rolls"],
    ],
  },
  "cross-filament-tape": {
    uses: ["Heavy-duty carton sealing", "Metal and wood packaging", "Furniture and white goods", "Bundling and palletising"],
    options: [
      ["Backing", "Film reinforced with fibreglass filaments"],
      ["Thickness", "160 micron"],
      ["Strength", "High tensile, tear resistant"],
      ["Supply", "Cut rolls"],
    ],
  },
  "water-activated-kraft-tape": {
    uses: ["Tamper-evident carton sealing", "E-commerce and export cartons", "Plastic-free packaging", "Branded printed packaging"],
    options: [
      ["Backing", "100% pulp kraft, reinforced option"],
      ["Adhesive", "Plant-starch, water activated"],
      ["Security", "Tamper proof, bonds into carton"],
      ["Printing", "Custom print available"],
      ["Dispensing", "Use with the Selmex water-activated tape dispenser"],
    ],
    variants: ["Plain", "Reinforced", "Printed"],
  },
  "laser-tape": {
    uses: ["Decorative packaging", "Carton sealing", "Gift and festive packaging", "Stationery"],
    options: [
      ["Film", "Holographic BOPP"],
      ["Thickness", "39 micron"],
      ["Adhesive", "Water-based acrylic"],
      ["Colours", "Silver, gold and other colours"],
    ],
    variants: ["Silver", "Gold", "Colours"],
  },
  "hdpe-tape": {
    uses: ["HDPE bag joining", "FIBC / jumbo bag jointing", "Heavy carton sealing"],
    options: [
      ["Property", "High shear strength"],
      ["Application", "FIBC bag jointing"],
      ["Colours", "Blue, white, red, green"],
    ],
    variants: ["Blue", "White", "Red", "Green"],
  },
  "tape-dispenser": {
    uses: ["Dispensing water-activated kraft tape", "Packing stations and warehouses", "E-commerce fulfilment"],
    options: [
      ["Body", "Heavy-duty PP, light weight"],
      ["Cutter", "Steel blade for clean cuts"],
      ["Moistening", "Built-in brush and water tank"],
      ["Compatible with", "Selmex water-activated kraft tape"],
    ],
  },
  "masking-tape": {
    uses: ["Indoor and outdoor paint masking", "Automotive refinishing", "Construction and interiors", "Labelling and bundling"],
    options: [
      ["Backing", "Crepe paper"],
      ["Adhesive", "Natural rubber"],
      ["Heat resistance", "80°C for 30 minutes"],
      ["Roll length", "20–45 m"],
      ["Jumbo width", "1250 / 1550 mm"],
    ],
  },
  "acrylic-foam-tape": {
    uses: ["Automotive trims and emblems", "Nameplates and signage", "Structural glazing", "Panel and mirror mounting"],
    options: [
      ["Core", "Acrylic foam, extra-high bond (XHB)"],
      ["Thickness", "0.25–2 mm"],
      ["Colours", "Clear, white, grey"],
      ["Liner", "Red film liner"],
    ],
    variants: ["Clear", "White", "Grey"],
  },
  "protection-tape": {
    uses: ["Floor and carpet protection", "Glass and window protection", "Aluminium and ACP panels", "Site and renovation work"],
    options: [
      ["Film", "Polyethylene (PE)"],
      ["Size", "2 ft × 100 ft"],
      ["Colours", "White, blue, black & white"],
      ["Printing", "Available on request"],
    ],
    variants: ["White", "Blue", "Black & white"],
  },
  "spacer-tape": {
    uses: ["Structural facade glazing", "Space filling between glass and frame", "Curtain wall systems"],
    options: [
      ["Foam", "EVA"],
      ["Adhesive", "Solvent acrylic"],
      ["Thickness", "2–8 mm"],
      ["Liner", "Blue film liner"],
    ],
  },
  "pvc-fine-line-tape": {
    uses: ["Curved and fine-line masking", "Automotive two-tone painting", "Irregular panels and seams"],
    options: [
      ["Film", "Plasticised PVC"],
      ["Thickness", "120 / 150 micron"],
      ["Heat resistance", "163°C for 60 minutes"],
      ["Colours", "Green, blue"],
    ],
    variants: ["Green", "Blue"],
  },
  "floor-marking-tape": {
    uses: ["Warehouse and factory floor marking", "Hazard and safety zones", "Aisle and lane marking"],
    options: [
      ["Film", "PVC"],
      ["Thickness", "130–170 micron"],
      ["Colours", "Single colours and yellow & black"],
    ],
    variants: ["Yellow", "Red", "Green", "Yellow & black"],
  },
  "drywall-tape": {
    uses: ["Sealing drywall joints", "Reinforcing gypsum board seams", "Joints in humid areas"],
    options: [
      ["Backing", "Reinforced paper / fibreglass mesh"],
      ["Width", "50 mm (2 inch)"],
      ["Thickness", "0.25–0.35 mm"],
      ["Roll length", "90–150 m"],
      ["Adhesive", "Modified acrylic / synthetic resin"],
      ["Temperature range", "-10 to +80°C"],
    ],
  },
  "aluminium-foil-tape": {
    uses: ["Insulation joint sealing", "HVAC duct seaming", "Moisture and vapour barrier", "Heat reflection"],
    options: [
      ["Foil", "Aluminium, 25–50 micron"],
      ["Adhesive", "Acrylic"],
      ["Liner", "Release liner"],
    ],
  },
  "foil-scrim-kraft-tape": {
    uses: ["Sealing foil-faced insulation", "Vapour-tight jacketing", "HVAC and pipe insulation"],
    options: [
      ["Construction", "Aluminium foil + scrim + kraft (FSK)"],
      ["Total thickness", "165 micron"],
      ["Adhesive", "Hot melt / solvent"],
    ],
  },
  "nitrile-foam-tape": {
    uses: ["HVAC ducting", "Pipe joint insulation", "Vibration and condensation control"],
    options: [
      ["Foam", "Nitrile rubber"],
      ["Adhesive", "Solvent acrylic"],
      ["Thickness", "3–13 mm"],
      ["Liner", "Paper liner"],
    ],
  },
  "gasket-eva-tape": {
    uses: ["Sealing and gasketing", "Cushioning and anti-rattle", "Dust and weather sealing"],
    options: [
      ["Foam", "EVA"],
      ["Thickness", "1–8 mm"],
      ["Width", "6–1500 mm"],
      ["Colours", "White, black"],
    ],
    variants: ["Black", "White"],
  },
  "cloth-duct-tape": {
    uses: ["Pipe wrapping", "Heavy-duty packaging", "Repairs and bundling", "Event and stage cable fixing"],
    options: [
      ["Backing", "PE-laminated cloth"],
      ["Mesh", "27–70"],
      ["Adhesive", "Hot melt / rubber"],
      ["Colours", "Silver and colours"],
    ],
  },
  "double-sided-pet-tape": {
    uses: ["Gasket mounting", "Nameplates and labels", "PCB and component fixing", "Flex and banner jointing"],
    options: [
      ["Carrier", "Polyester (PET)"],
      ["Thickness", "125–205 micron"],
      ["Adhesive", "Solvent acrylic"],
      ["Liner", "Red PP liner"],
    ],
  },
  "double-sided-tissue-tape": {
    uses: ["Embroidery", "Nameplates", "Foam lamination", "Paper and craft bonding"],
    options: [
      ["Carrier", "Tissue"],
      ["Thickness", "60–100 micron"],
      ["Adhesive", "Hot melt (general) / solvent"],
      ["Supply", "Cut rolls and jumbo rolls"],
    ],
    variants: ["Hot melt", "Solvent"],
  },
  "pvc-insulation-tape": {
    uses: ["Electrical wire insulation", "Cable harnessing", "Colour coding"],
    options: [
      ["Film", "Flame-retardant PVC"],
      ["Voltage", "Up to 6500 V AC"],
      ["Temperature", "Up to 70°C"],
      ["Colours", "Fade-resistant colours"],
    ],
  },
  "kapton-tape": {
    uses: ["Masking circuit boards during wave soldering", "Coil insulation in transformers", "Fixing lithium batteries in mobile phones", "Masking electrical parts in high heat"],
    options: [
      ["Film", "Polyimide, 0.025 mm"],
      ["Adhesive", "Silicone"],
      ["Total thickness", "0.055 mm"],
      ["Heat resistance", "260°C"],
      ["Voltage resistance", "5 kV minimum"],
      ["Roll length", "33 m"],
      ["Colour", "Amber"],
    ],
  },
  "blue-holding-tape": {
    uses: ["Temporary holding in electrical and electronic work", "Holding parts of vehicles and home appliances", "Protective masking during assembly and shipping"],
    options: [
      ["Backing", "Polyester (PET) film, 50 micron"],
      ["Adhesive", "Acrylic"],
      ["Total thickness", "80 micron"],
      ["Heat resistance", "150°C for 15 minutes, 80°C for 90 days"],
      ["Breakdown voltage", "8 kV"],
      ["Rolls", "Jumbo or cut rolls, sizes as required"],
      ["Colour", "Blue"],
    ],
  },
  "brown-masking-tape": {
    uses: ["Sealing light to medium weight cartons", "Butt splicing in board manufacturing", "E-commerce packing in place of plastic tape"],
    options: [
      ["Backing", "Crepe paper, brown"],
      ["Thickness", "0.130 mm"],
      ["Width", "48 mm and 72 mm"],
      ["Roll length", "50 m"],
      ["Adhesion to steel", "600 g/25 mm minimum"],
    ],
  },
  "black-neoprene-foam-tape": {
    uses: ["HVAC duct sealing and insulation", "Gasketing and sealing", "Cushioning and gap filling"],
    options: [
      ["Foam", "Black neoprene"],
      ["Adhesive", "Solvent adhesive"],
      ["Thickness", "6 mm"],
      ["Size", "15 mm × 5 m"],
      ["Peel strength", "18 N/inch minimum"],
    ],
  },
  "white-eva-foam-tape": {
    uses: ["Gasketing and sealing", "Cushioning between parts", "Filling larger gaps"],
    options: [
      ["Foam", "White EVA"],
      ["Adhesive", "Hot melt"],
      ["Thickness", "6 mm"],
      ["Width", "Custom, as per requirement"],
      ["Peel strength", "18 N/inch minimum"],
      ["Heat resistance", "50 to 60°C"],
    ],
  },
  "deer-foam-tape": {
    uses: ["Fixing accessories in vehicles", "Securing parts in electronics and white goods", "Mounting in interiors and signage"],
    options: [
      ["Foam", "White EVA"],
      ["Adhesive", "Hot melt based"],
      ["Thickness", "2 mm"],
      ["Liner", "Yellow"],
      ["Temperature range", "0 to 80°C"],
      ["Peel adhesion", "14 N/25 mm minimum"],
    ],
  },
  "silicone-sealant-789": {
    uses: ["Facade and curtain wall weather sealing", "Glazing", "Solar panel framing", "Expansion joints"],
    options: [
      ["Type", "Neutral cure silicone"],
      ["Property", "Non-bleeding, weatherproof"],
      ["Applications", "Facades, glazing, solar"],
    ],
  },
  "nail-free-glue": {
    uses: ["ACP sheets and cladding", "Flooring and mouldings", "Mirrors and glass", "Tiles"],
    options: [
      ["Type", "Construction (nail-free) adhesive"],
      ["Bonds", "ACP, wood, glass, tiles, metal"],
      ["Benefit", "No drilling or nails"],
    ],
  },
  "pu-foam": {
    uses: ["Filling gaps and cavities", "Door and window frame fixing", "Thermal and acoustic insulation", "Pipe penetrations"],
    options: [
      ["Type", "One-component self-expanding PU foam"],
      ["Can size", "750 ml"],
      ["Environment", "CFC free"],
      ["Property", "High filling and insulation value"],
    ],
  },
  "stretch-film": {
    uses: ["Pallet wrapping", "Load stabilisation", "Dust and moisture protection"],
    options: [
      ["Material", "LLDPE"],
      ["Thickness", "23 micron"],
      ["Core", "75 mm"],
      ["Grades", "Manual and machine"],
    ],
    variants: ["Manual", "Machine"],
  },
  "pof-shrink-film": {
    uses: ["Retail product shrink wrapping", "Food packaging", "Multipacks and bundling"],
    options: [
      ["Material", "Polyolefin (POF)"],
      ["Property", "Strong, tear resistant, tamper proof"],
      ["Compliance", "Food contact"],
      ["Lines", "Manual to fully automatic"],
    ],
  },
  "air-bubble-film": {
    uses: ["Cushioning fragile goods", "Electronics packaging", "E-commerce void fill", "Furniture wrapping"],
    options: [
      ["Material", "Polyethylene"],
      ["Formats", "Rolls, pouches and cut pieces"],
      ["Anti-static", "Available"],
      ["Recyclable", "100%"],
    ],
    variants: ["Rolls", "Pouches", "Anti-static"],
  },
  "epe-foam": {
    uses: ["Protective packaging", "Furniture and appliance cushioning", "Glass and tile interleaving"],
    options: [
      ["Material", "Closed-cell polyethylene foam"],
      ["Formats", "Sheets and rolls"],
      ["Anti-static", "Available"],
      ["Recyclable", "Yes"],
    ],
  },
  "pe-bags": {
    uses: ["Electronics and component protection", "Dust and moisture barrier", "Garment and product packing"],
    options: [
      ["Material", "LDPE / chlorinated PE (CPE)"],
      ["Thickness", "50 micron and above"],
      ["Sizes", "All sizes"],
      ["Branding", "Custom printing available"],
    ],
  },
};
