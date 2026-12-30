/**
 * Product test reports, copied from the Selmex calculator app (test report section) and the spacer tape report PDF.
 * A product gets the "Test report" button, page and PDF as soon as it has an entry here (key = product slug).
 * After changing anything, rebuild the PDFs:  powershell -ExecutionPolicy Bypass -File scripts\build-test-reports.ps1
 *
 *  keys   → the big figures at the top   [label, value, unit]
 *  tables → first column = property; a cell that ends with "PASS" or "BEST" gets a green mark
 */
export type ReportTable = { title: string; head: string[]; rows: string[][]; /** one column per tape */ compare?: boolean };
export type TestReport = {
  id: string;
  /** values from the maker's data sheet, not a Selmex test: shown as "Technical data sheet" with "typical values" everywhere */
  sheet?: true;
  name: string;
  /** grade, size or material, shown next to the name */
  code: string;
  intro?: string;
  conditions?: string;
  date?: string;
  keys: [string, string, string][];
  tables: ReportTable[];
  why: string[];
  uses: string[];
  more?: { title: string; items: string[] }[];
  /** replaces the usual note under the report, e.g. when one column comes from a data sheet */
  note?: string;
  /** the product photo shows another colour or grade: print the logo instead */
  noPhoto?: boolean;
};
/** one tape on its own. short = button text, file = name of its PDF */
export type SingleReport = TestReport & { short: string; file: string };

const ROOM = "23 ± 2 °C, humidity 50 ± 5% RH";
const results = (head: string[], rows: string[][]): ReportTable => ({ title: "Test results", head, rows });
const typical = (head: string[], rows: string[][]): ReportTable => ({ title: "Typical values", head, rows });

const eva = (id: string, mm: string, colour: string): TestReport => ({
  id,
  name: `EVA Foam Tape, ${mm} mm`,
  code: `${colour} EVA foam`,
  conditions: ROOM,
  date: "12 March 2026",
  keys: [["Thickness", mm, "mm ± 0.5"], ["Peel strength @ 90°", "≥ 18", "N/inch"], ["Adhesive", "55", "g/m² ± 5"], ["Temperature", "50 to 60", "°C"]],
  tables: [
    results(["Property", "Test result", "Test method"], [
      ["Thickness of backing and glue", `${mm} mm ± 0.5 mm`, "PSTC-33"],
      ["Initial tack", "≤ 5 cm", "PSTC-6"],
      ["Peel strength @ 90°", "≥ 18 N/inch", "PSTC-1"],
      ["Holding power", "> 2 N/inch", "PSTC-7"],
      ["Release paper", "90 g ± 2 g/m²", ""],
      ["Adhesive", "Hot melt", ""],
      ["Backing", `${colour} EVA foam`, ""],
      ["Thickness of backing", `${mm} mm ± 0.5 mm`, ""],
      ["Quantity of adhesive", "55 g/m² ± 5", ""],
      ["Temperature resistance", "50 to 60 °C", ""],
      ["Width", "Custom, as per requirement", ""],
    ]),
  ],
  why: [`${colour} EVA foam, ${mm} mm ± 0.5 mm thick`, "Peel strength ≥ 18 N/inch with hot melt adhesive", "Custom widths available, with release paper"],
  uses: ["Gasketing and sealing", "Cushioning and gap filling", "Use within 50 to 60 °C"],
});

/** similar tapes side by side. Every value stays under its own tape: never mix values of two tapes into one column. */
const compare = (head: string[], rows: string[][]): ReportTable => ({ title: "Test results, side by side", head, rows, compare: true });

export const testReports: Record<string, TestReport[]> = {
  "bopp-packaging-tape": [
    {
      id: "bopp-40",
      name: "BOPP Tape",
      code: "BOPP film, 40 micron",
      intro: "Carton sealing tape made from superior quality adhesive, giving high tack and adhesion strength for sealing cartons and making them pilfer proof.",
      keys: [["Tape thickness", "40", "micron ± 1"], ["Adhesion to steel", "550", "g/25 mm min."], ["Breaking strength", "5.5", "kgf/25 mm min."], ["Elongation", "100", "% min."]],
      tables: [
        results(["Property", "Value"], [
          ["Tape thickness", "40 ± 1 micron"],
          ["Film thickness", "23 ± 1 micron"],
          ["Breaking strength", "5.5 kgf/25 mm min."],
          ["Elongation", "100% min."],
          ["Adhesion to steel", "550 g/25 mm min."],
          ["Colour", "Brown and transparent"],
          ["Width", "Any width up to 1300 mm"],
          ["Standard length", "65 m, or as required"],
          ["Core inner diameter", "76 mm"],
          ["Shelf life", "12 months"],
        ]),
      ],
      why: ["High tack and adhesion strength, pilfer-proof sealing", "Can be printed with company name or logo", "Colours available: red, green, blue, black and more", "650 m and 1000 m rolls for automatic machines"],
      uses: ["Carton sealing", "Reinforcing and bundling", "Splicing and laminating", "Label protection and tabbing"],
      more: [{ title: "Storage", items: ["Room temperature 27 ± 2 °C, 50 to 70% humidity", "Cool, dry place, away from sunlight"] }],
    },
  ],
  "kraft-paper-tape": [
    {
      id: "kraft-120",
      name: "Kraft Paper Tape",
      code: "Kraft paper, 0.120 mm",
      conditions: ROOM,
      keys: [["Total thickness", "0.120", "mm ± 10%"], ["Adhesion to steel", "2400", "g/25 mm min."], ["Tensile strength", "13", "kgf/25 mm min."], ["Elongation", "8", "% min."]],
      tables: [
        results(["Property", "Required value"], [
          ["Backing material", "Kraft paper, 80 gsm"],
          ["Colour", "Brown"],
          ["Total thickness", "0.120 mm ± 10%"],
          ["Adhesion to steel", "2400 g/25 mm min."],
          ["Tensile strength", "13 kgf/25 mm min."],
          ["Elongation", "8% min."],
        ]),
      ],
      why: ["Strong adhesion to steel: 2400 g/25 mm minimum", "Tensile strength 13 kgf/25 mm minimum", "Kraft paper backing, 0.120 mm thick"],
      uses: ["Carton sealing and general packaging", "Bundling and labelling", "Light-duty fixing and masking"],
    },
  ],
  "masking-tape": [
    {
      id: "masking-range",
      name: "Masking Tape, 2 Grades",
      code: "Grade RA703 and Brown crepe paper",
      intro: "Two paper masking tapes side by side: RA703 for general masking, Brown for stronger sticking and carton sealing. BEST marks the better value between the two grades.",
      keys: [["Adhesion to steel", "600", "g/25 mm min., Brown"], ["Tensile strength", "> 60", "N/25 mm, RA703"], ["Temperature", "60", "°C, RA703"], ["Total thickness", "130", "micron ± 10, both"]],
      tables: [
        compare(["Property", "Grade RA703", "Brown"], [
          ["Backing", "Paper, tears easily by hand", "Crepe paper, tear resistant"],
          ["Total thickness", "130 ± 10 micron", "0.130 ± 0.010 mm"],
          ["Adhesion to steel", "> 5.0 N/25 mm", "600 g/25 mm min. (5.9 N/25 mm) BEST"],
          ["Tensile strength", "> 60 N/25 mm", "6.2 kgf/25 mm min. (61 N/25 mm)"],
          ["Elongation", "< 20 %/100 mm", "6% min."],
          ["Ball tack", "> #8", ""],
          ["Holding power", "> 1.0 hour", ""],
          ["Temperature resistance", "60 °C", ""],
          ["Adhesive type", "Solvent-based natural rubber", ""],
        ]),
      ],
      why: ["RA703: economical, tears easily by hand, ball tack > #8", "Brown: strong adhesion to steel, 600 g/25 mm minimum", "Brown: 48 mm and 72 mm wide, 50 m long"],
      uses: ["RA703: general and paint masking, light bundling", "Brown: sealing light to medium weight cartons", "Brown: butt splicing in board manufacturing", "Brown: replacing plastic tapes in e-commerce packing"],
      more: [
        { title: "Which one to choose", items: ["Painting and general masking: RA703", "Carton sealing and stronger sticking: Brown"] },
        { title: "Test methods, RA703", items: ["Thickness PSTC-33, tensile and elongation PSTC-31", "Adhesion PSTC-101, ball tack PSTC-6"] },
      ],
    },
  ],
  "pvc-fine-line-tape": [
    {
      id: "6174",
      name: "PVC Fine Line Tape, Yellow",
      code: "Grade 6174",
      intro: "PVC film tape coated with rubber-type pressure-sensitive adhesive. Used for paint masking and for fine-line colour separation after the painting job.",
      keys: [["Total thickness", "135", "micron ± 15"], ["Peel adhesion @ 180°", "≥ 5", "N/25 mm"], ["Holding power", "≥ 24", "hours"], ["Heat resistance", "150", "°C for 1 hour"]],
      tables: [
        results(["Property", "Specification", "Test method"], [
          ["Substrate", "PVC film", ""],
          ["Adhesive", "Natural rubber", ""],
          ["Total thickness", "135 ± 15 micron", "GB/T 7125-2014"],
          ["Initial tack (ball tack)", "≥ 10#", "GB/T 4852-2002"],
          ["Peel adhesion @ 180°", "≥ 5 N/25 mm", "GB/T 2792-2014"],
          ["Holding power", "≥ 24 hours", "GB/T 4851-2014"],
          ["Tensile strength", "≥ 20 N/cm", "GB/T 30776-2014"],
          ["Elongation at break", "≥ 100%", "GB/T 30776-2014"],
          ["Temperature resistance (steel board)", "150 °C for 1 hour", ""],
        ]),
      ],
      why: ["Heat resistant: 150 °C for 1 hour", "No deformation and no glue residue", "Hand tearable, resists lifting around curves", "Good adhesion to various surfaces"],
      uses: ["Paint masking", "Fine-line colour separation after painting", "Indoor use only: may leave residue outdoors"],
      more: [
        { title: "Size", items: ["Jumbo roll 990 mm × 500 m", "Finished roll size as per customer requirement"] },
        { title: "Storage", items: ["Shelf life 12 months from date of production", "Cool place, 15 to 35 °C, humidity 40% to 75%", "Keep jumbo rolls upright, away from sunlight and heat"] },
      ],
    },
  ],
  "floor-marking-tape": [
    {
      id: "yellow-150",
      name: "PVC Floor Marking Tape, Yellow",
      code: "Soft PVC, 150 micron",
      conditions: ROOM,
      keys: [["Total thickness", "150", "micron ± 2%"], ["Adhesion to steel", "2", "N/cm"], ["Tensile strength", "32", "N/cm"], ["Elongation", "215", "%"]],
      tables: [
        results(["Property", "Required value"], [
          ["Backing material", "Soft PVC"],
          ["Colour", "Yellow"],
          ["Total thickness", "150 micron ± 2%"],
          ["Adhesion to steel", "2 N/cm"],
          ["Tensile strength", "32 N/cm"],
          ["Elongation", "215%"],
          ["Adhesive", "Natural rubber"],
        ]),
      ],
      why: ["Soft PVC backing, 150 micron thick, with 215% elongation", "Tensile strength 32 N/cm", "Bright yellow for high visibility"],
      uses: ["Floor marking in factories and warehouses", "Aisle, walkway and safety zone lines", "Marking hazard and equipment areas"],
    },
  ],
  "spacer-tape": [
    {
      id: "blue-liner-10",
      name: "Double-Sided Spacer Tape, Blue Liner",
      code: "10 mm foam",
      conditions: ROOM,
      keys: [["Thickness", "10", "mm ± 0.5"], ["Peel strength @ 180°", "≥ 18", "N/inch"], ["Adhesive", "55", "g/m² ± 5"], ["Initial tack", "≤ 5", "cm"]],
      tables: [
        results(["Property", "Test result", "Test method"], [
          ["Thickness of backing and glue", "10 mm ± 0.5 mm", "PSTC-33"],
          ["Initial tack", "≤ 5 cm", "PSTC-6"],
          ["Peel strength @ 180°", "≥ 18 N/inch", "PSTC-1"],
          ["Holding power", "> 2", "PSTC-7"],
          ["Release paper", "83 g ± 2 g/m²", ""],
          ["Adhesive", "Solvent adhesive", ""],
          ["Thickness of backing", "10 mm foam ± 0.5", ""],
          ["Quantity of adhesive", "55 g/m² ± 5", ""],
        ]),
      ],
      why: ["Any width available up to 900 mm", "Standard length 10 m or 50 m", "Other dimensions also available", "Shelf life 6 months"],
      uses: ["Fills the space between aluminium channel and glass in structural glazing", "Holds the glass to the aluminium structure while silicone sealant cures", "Gasket that controls hot air inside the building"],
    },
  ],
  "aluminium-foil-tape": [
    {
      id: "foil-40",
      sheet: true,
      name: "Aluminium Foil Tape",
      code: "Aluminium foil, 40 micron",
      intro: "Soft aluminium foil tape for permanent sealing, holding, splicing or masking.",
      keys: [["Thickness", "40", "micron ± 0.05"], ["Peel adhesion", "≥ 16", "N/25 mm"], ["Tensile strength", "≥ 30", "N/25 mm"], ["Temperature", "0 to 60", "°C"]],
      tables: [
        typical(["Property", "Typical value"], [
          ["Colour", "Silver"],
          ["Backing", "Aluminium foil"],
          ["Adhesive type", "Hot melt based"],
          ["Thickness", "40 ± 0.05 micron"],
          ["Initial tack", "Steel ball no. 20"],
          ["Tensile strength", "≥ 30 N/25 mm"],
          ["Holding power", "≥ 12 hours"],
          ["Peel adhesion", "≥ 16 N/25 mm"],
          ["Temperature resistance", "0 to 60 °C"],
        ]),
      ],
      why: ["Reflective foil backing for heat and light", "Electrical and thermal conductivity", "Holding power of 12 hours or more"],
      uses: ["Splicing thin gauge foils and heat reflection", "Thermal heat conduction", "Sealing and patching, indoors and outdoors", "Electroplating mask and truck trailer repairs"],
    },
  ],
  "nitrile-foam-tape": [
    {
      id: "rubber-foam-range",
      name: "Nitrile and Neoprene Foam Tape",
      code: "Rubber foam tapes, 6 mm",
      intro: "Three 6 mm rubber foam tapes side by side, all with solvent adhesive and the same peel strength. BEST marks the better value between them.",
      conditions: "Nitrile: 200 to 250 °C (short time), humidity 50 ± 5%. Neoprene: " + ROOM,
      date: "Nitrile: 21 March 2025",
      keys: [["Peel strength @ 180°", "≥ 18", "N/inch, all three"], ["Short-time heat", "200 to 250", "°C, Nitrile"], ["Foam thickness", "6", "mm ± 0.5, Nitrile and HVAC"], ["Initial tack", "≤ 5", "cm, all three"]],
      tables: [
        compare(["Property", "Nitrile", "Neoprene, HVAC", "Black Neoprene gasket"], [
          ["Size", "6 mm × 15 mm × 5 m", "6 mm × 15 mm × 5 m", "6 mm, 15 ± 1 mm wide"],
          ["Backing", "Nitrile foam, aluminium foil scrim", "Neoprene foam", "Black neoprene foam"],
          ["Thickness of backing", "6 mm ± 0.5 mm BEST", "6 mm ± 0.5 mm BEST", "6 mm ± 1 mm"],
          ["Total thickness", "", "6 mm + 160 micron", "6 mm ± 1 mm, with glue"],
          ["Initial tack", "≤ 5 cm", "≤ 5 cm", "≤ 5 cm"],
          ["Peel strength @ 180°", "≥ 18 N/inch", "≥ 18 N/inch", "≥ 18 N/inch"],
          ["Holding power", "> 2", "> 2", "> 2"],
          ["Short-time heat", "200 to 250 °C", "", ""],
          ["Adhesive", "Solvent adhesive", "Solvent adhesive", "Solvent adhesive"],
          ["Quantity of adhesive", "", "", "55 g/m² ± 5"],
          ["Release paper", "160 g ± 2 g/m²", "160 g ± 2 g/m²", "83 g ± 2 g/m²"],
          ["Mesh", "#50", "", ""],
        ]),
      ],
      why: ["Same peel strength in all three: ≥ 18 N/inch", "Nitrile: tested for short-time heat of 200 to 250 °C", "Neoprene: for HVAC ducts and gaskets"],
      uses: ["Nitrile: sealing and insulating joints, short-time heat", "Neoprene HVAC: duct sealing and insulation", "Black Neoprene: gasketing, cushioning and gap filling"],
      more: [
        { title: "Which one to choose", items: ["Short-time heat: Nitrile", "HVAC ducts: Neoprene, HVAC", "Gaskets and gap filling: Black Neoprene"] },
        { title: "Test methods", items: ["Thickness PSTC-33, initial tack PSTC-6", "Peel strength PSTC-1, holding power PSTC-7"] },
      ],
    },
  ],
  "gasket-eva-tape": [
    {
      id: "eva-range",
      name: "EVA Foam Tape, 2 to 6 mm",
      code: "EVA 3, 4 and 6 mm, and Deer Foam 2 mm",
      intro: "Our EVA foam tapes with hot melt adhesive, side by side. EVA 3, 4 and 6 mm: test results. Deer Foam 2 mm: typical values from the manufacturer's data sheet.",
      note: "EVA 3, 4 and 6 mm: typical test values of the tested sample. Deer Foam 2 mm: typical values from the manufacturer's data sheet, not the result of a Selmex test. For reference only. Please check that the product suits your application before commercial use.",
      conditions: "EVA 3, 4 and 6 mm: " + ROOM,
      date: "EVA 3, 4 and 6 mm: 12 March 2026",
      keys: [["Peel strength @ 90°", "≥ 18", "N/inch, EVA 3, 4, 6 mm"], ["Temperature", "0 to 80", "°C, Deer Foam data sheet"], ["Thickness tolerance", "± 0.05", "mm, Deer Foam data sheet"], ["Adhesive", "55", "g/m² ± 5, EVA 3, 4, 6 mm"]],
      tables: [
        { ...compare(["Property", "EVA 3, 4 and 6 mm (tested)", "Deer Foam 2 mm (data sheet)"], [
          ["Colour", "3 and 4 mm black, 6 mm white", "White foam, yellow liner"],
          ["Thickness", "3, 4 or 6 mm ± 0.5 mm", "2.0 ± 0.05 mm"],
          ["Peel strength", "≥ 18 N/inch @ 90° (17.7 N/25 mm)", "≥ 14 N/25 mm"],
          ["Temperature resistance", "50 to 60 °C", "0 to 80 °C"],
          ["Initial tack", "≤ 5 cm", "Steel ball no. 15"],
          ["Holding power", "> 2 N/inch", "≥ 2 hours"],
          ["Tensile strength", "", "≥ 50 N/25 mm"],
          ["Elongation", "", "≥ 5%"],
          ["Adhesive", "Hot melt, 55 g/m² ± 5", "Hot melt based"],
          ["Release paper", "90 g ± 2 g/m²", ""],
          ["Width", "Custom, as per requirement", ""],
        ]), title: "Side by side" },
      ],
      why: ["EVA 3, 4, 6 mm: stronger peel, ≥ 18 N/inch", "Deer Foam: wider heat range, 0 to 80 °C", "Deer Foam: closer thickness, ± 0.05 mm", "Deer Foam: resistant to moisture and most chemicals"],
      uses: ["EVA 3, 4, 6 mm: gasketing, sealing and gap filling", "Deer Foam: fixing accessories in vehicles", "Deer Foam: securing parts in electronics and white goods", "Deer Foam: mounting in interiors and signage"],
      more: [
        { title: "Which one to choose", items: ["Strong sticking and thicker gaps: EVA 3, 4 or 6 mm", "More heat and exact thickness: Deer Foam 2 mm"] },
        { title: "Test methods, EVA 3, 4 and 6 mm", items: ["Thickness PSTC-33, initial tack PSTC-6", "Peel strength PSTC-1, holding power PSTC-7"] },
      ],
    },
  ],
  "double-sided-tissue-tape": [
    {
      id: "tissue-range",
      name: "Double-Sided Tissue Tape, 2 Grades",
      code: "Hot Melt and Green Liner (SIPL-TT100G)",
      intro: "Two double-sided tissue tapes side by side: thin Hot Melt for stronger sticking, Green Liner in solvent acrylic for easy die-cutting. BEST marks the better value between the two grades.",
      conditions: "Hot Melt: " + ROOM,
      date: "Hot Melt: production of October 2024",
      keys: [["Peel adhesion @ 180°", "17.8", "N/inch, Hot Melt"], ["Tensile strength", "120", "N/inch, Hot Melt"], ["Holding power", "≥ 90", "minutes, Green Liner"], ["Total thickness", "0.055", "mm, Hot Melt"]],
      tables: [
        compare(["Property", "Hot Melt", "Green Liner"], [
          ["Adhesive type", "Hot melt", "Solvent acrylic"],
          ["Total thickness", "0.055 mm (limit 0.06 ± 0.01)", "100 ± 5 micron"],
          ["Peel adhesion @ 180°", "17.8 N/inch (limit ≥ 17) BEST", "≥ 9 N/25 mm"],
          ["Tensile strength", "120 N/inch (limit ≥ 120)", ""],
          ["Initial tack", "Steel ball no. 11 (limit ≥ 10)", "≤ 150 mm, ball tack"],
          ["Holding power (24 × 24 mm)", "", "≥ 90 minutes"],
          ["Carrier", "Tissue paper", "Tissue paper"],
          ["Release liner", "", "Green siliconised paper"],
          ["Tape colour", "", "Translucent"],
          ["Temperature resistance", "", "Normal industrial use"],
          ["Release force", "", "Good"],
          ["Jumbo roll width", "", "1020 and 1240 mm"],
        ]),
      ],
      why: ["Hot Melt: passed all ex-factory tests", "Hot Melt: peel 17.8 N/inch against ≥ 17 required", "Green Liner: holding power ≥ 90 minutes, die-cuts easily"],
      uses: ["Hot Melt: bonding paper, foam and plastic", "Green Liner: foam lamination, nameplates, displays", "Both: die-cut parts and general joining"],
      more: [
        { title: "Test methods, Hot Melt", items: ["Thickness GB/T 7125-2014, tack GB/T 4852-2002 (30°)", "Peel GB/T 2792-2014, tensile GB/T 30776-2014", "Peel and tensile: 300 mm/min, 25.4 mm width"] },
        { title: "Storage, Green Liner", items: ["Cool, dry place, 15 to 30 °C, 40% to 70% RH", "Away from direct sunlight and moisture", "Shelf life 12 months from date of manufacture"] },
      ],
    },
  ],
  "silicone-sealant-789": [
    {
      id: "glass-seal",
      name: "Glass Seal Silicone",
      code: "Glass Seal",
      keys: [["Tack-free time", "≤ 40", "minutes"], ["Max. elongation", "≥ 150", "%"], ["Tensile strength", "≥ 0.20", "MPa"], ["Flexible down to", "-30", "°C"]],
      tables: [
        results(["Property", "Value"], [
          ["Appearance", "Smooth paste, free of bubbles and particles"],
          ["Colour", "White, black, grey or any common colour"],
          ["Sag, placed vertically", "No sag"],
          ["Tack-free time", "≤ 40 minutes"],
          ["Young's modulus", "0.20 MPa"],
          ["Low-temperature flexibility", "-30 °C"],
          ["Tensile strength", "≥ 0.20 MPa"],
          ["Maximum elongation", "≥ 150%"],
          ["Shrinkage, volume", "< 30%"],
          ["Extrusion speed", "> 100 ml/min"],
          ["Density", "1.55 ± 0.1 g/cm³"],
          ["Hardness, Shore A", "> 30"],
          ["Shelf life", "12 months"],
        ]),
      ],
      why: ["Smooth paste, no sag when applied vertically", "Tack-free in 40 minutes or less", "Flexible down to -30 °C, elongation ≥ 150%", "12 month shelf life"],
      uses: ["Sealing joints and gaps", "Colours: white, black, grey or any common colour"],
    },
  ],
  "stretch-film": [
    {
      id: "film-range",
      name: "Stretch Film, 17 to 51 micron",
      code: "LLDPE cast film and LDPE film",
      intro: "LLDPE cast film and 51 micron LDPE film, side by side. BEST marks the better value between them.",
      conditions: "LLDPE: as per ASTM D5458 / D5748",
      keys: [["Guaranteed stretch", "250", "% LLDPE, high elongation"], ["Puncture force", "45", "LLDPE high elong., 25 mic."], ["Thickness", "17 to 51", "micron, both films"], ["Haze", "3.1", "% LDPE, 51 micron"]],
      tables: [
        compare(["Property", "LLDPE, 17 / 20 / 23 / 25 micron", "LDPE, 51 micron"], [
          ["Roll length", "1825 / 1550 / 1350 / 1225 m", ""],
          ["Width, roll weight, diameter", "500 mm ± 1%, 16 kg ± 5%, 22.7 cm ± 5%", ""],
          ["Guaranteed stretch", "150%, high elongation 250% BEST", "150% pre-stretch"],
          ["Max. stretch, standard", "200 / 250 / 270 / 290%", ""],
          ["Max. stretch, high elongation", "280 / 300 / 320 / 350%", ""],
          ["Puncture force, standard", "22 / 28 / 32 / 34", ""],
          ["Puncture force, high elongation", "28 / 32 / 40 / 45", ""],
          ["Cling and unwind, machine", "< 150 g, < 75 N (25+ micron < 80 N)", ""],
          ["Elongation at break", "", "650% length, 830% width"],
          ["Tensile strength", "", "490 kg/cm² length, 230 width"],
          ["Dart impact F50", "", "60 g"],
          ["Weight, yield and density", "", "46 g/m², 21 m²/kg, 0.92 g/cm³"],
          ["Haze and gloss 45°", "", "3.1%, 76"],
        ]),
      ],
      why: ["LLDPE: up to 250% stretch, good puncture strength", "LDPE: thicker 51 micron film, low haze of 3.1%", "LLDPE: widths of 250 to 1500 mm and colours on request"],
      uses: ["LLDPE: pallet wrapping, machine and jumbo (hand) rolls", "LDPE: protecting and packing goods for transport"],
      more: [
        { title: "Tolerance and storage, LLDPE", items: ["Thickness ± 10% on spot, ± 5% on average", "Mechanical properties −5%", "Dry, ventilated room, away from direct sunlight", "-50 to +40 °C, max. 70% RH, 6 months below 30 °C"] },
        { title: "Test methods, LDPE", items: ["Tensile and elongation ASTM D882, density D1505", "Dart D1709, haze and gloss D1003", "Thickness, weight, yield, pre-stretch: ASP TP001 to TP004"] },
      ],
    },
  ],
  "kapton-tape": [
    {
      id: "kapton",
      name: "Kapton Tape",
      code: "Polyimide film, silicone adhesive",
      intro: "Polyimide film tape with pressure-sensitive silicone adhesive. It handles high temperatures, insulates electrically and leaves no residue after removal.",
      keys: [["Total thickness", "0.055", "mm"], ["Temperature", "260", "°C"], ["Voltage resistance", "≥ 5", "kV"], ["Adhesion", "≥ 4.5", "N/25 mm"]],
      tables: [
        results(["Property", "Value"], [
          ["Backing", "Polyimide film, 0.025 mm"],
          ["Adhesive", "Silicone"],
          ["Colour", "Amber"],
          ["Total thickness", "0.055 mm"],
          ["Roll length", "33 m"],
          ["Tensile strength", "≥ 140 N/25 mm"],
          ["Elongation", "≥ 40%"],
          ["Voltage resistance", "≥ 5 kV"],
          ["Adhesion", "≥ 4.5 N/25 mm"],
          ["Temperature resistance", "260 °C"],
        ]),
      ],
      why: ["Handles temperatures up to 260 °C", "Electrical insulation, voltage resistance ≥ 5 kV", "Solvent and radiation resistant", "No residue after removal"],
      uses: ["Masking PCB gold fingers during wave soldering", "Coil insulation in transformers", "Fixing lithium batteries in mobile phones", "Fixing heaters and masking electrical parts in high heat"],
    },
  ],
  "drywall-tape": [
    {
      id: "drywall",
      name: "Drywall Tape",
      code: "Reinforced paper / fibreglass mesh, 50 mm",
      intro: "Heavy-grade self-adhesive tape for sealing drywall joints and reinforcing gypsum board seams.",
      keys: [["Width", "50", "mm (2 inch)"], ["Peel adhesion", "≥ 18", "N/25 mm"], ["Tensile strength", "≥ 600", "N/50 mm"], ["Temperature", "-10 to +80", "°C"]],
      tables: [
        results(["Property", "Typical value", "Test method"], [
          ["Base material", "Reinforced paper / fibreglass mesh", "ASTM C474"],
          ["Width", "50 mm (2 inch)", "Internal"],
          ["Roll length", "90 m to 150 m", "Internal"],
          ["Thickness", "0.25 to 0.35 mm", "ASTM D374"],
          ["Adhesive type", "Modified acrylic / synthetic resin", "Internal"],
          ["Adhesive coating weight", "35 to 45 g/m² (heavy grade)", "Internal"],
          ["Peel adhesion", "≥ 18 N/25 mm", "ASTM D3330"],
          ["Shear strength", "≥ 150 N/25 mm", "ASTM D3654"],
          ["Tensile strength", "≥ 600 N/50 mm", "ASTM D882"],
          ["Temperature resistance", "-10 to +80 °C", "Internal"],
          ["Moisture resistance", "Excellent", "ASTM D570"],
        ]),
      ],
      why: ["Heavy adhesive coating for strong initial tack", "Helps to prevent joint cracks and lifting", "Quick to install, no extra adhesive needed", "Durable bond in humid or warm conditions"],
      uses: ["Sealing drywall joints", "Reinforcing gypsum board seams", "High-humidity environments"],
      more: [
        { title: "How to apply", items: ["Clean the board. It must be dry and free of dust.", "Apply the tape at +10 to +40 °C and press it down along the full joint.", "It sticks at once. Full bond strength develops in 24 to 48 hours.", "Cover the tape with joint compound."] },
        { title: "Storage", items: ["Store in a cool, dry place at +5 to +30 °C."] },
      ],
    },
  ],
};

/** Reports for tapes that have no product page yet: same page, same PDF, but not linked from a product. Key = address of the report. */
export const otherReports: Record<string, TestReport[]> = {
  "blue-holding-tape": [
    {
      id: "blue-holding",
      sheet: true,
      name: "Blue Holding Tape",
      code: "Light blue polyester (PET), 80 micron",
      intro: "Single-sided polyester tape: 50 micron polyester film with acrylic adhesive. For temporary fixing or holding, and easy to remove without residue.",
      keys: [["Total thickness", "80", "micron"], ["Adhesion to steel", "3.5", "N/25 mm"], ["Tensile strength", "200", "N/25 mm"], ["Short-time heat", "150", "°C, 15 minutes"]],
      tables: [
        typical(["Property", "Typical value"], [
          ["Total thickness", "80 micron"],
          ["Backing material", "Polyester film"],
          ["Adhesive type", "Acrylic adhesive"],
          ["Adhesion to steel", "3.5 N/25 mm"],
          ["Tensile strength", "200 N/25 mm"],
          ["Elongation", "80%"],
          ["Volume resistivity", "10¹² Ω·cm"],
          ["Dielectric breakdown voltage", "8 kV"],
          ["Electrolytic corrosion", "10¹¹ Ω·m"],
          ["Temperature resistance, short time", "150 °C, 15 minutes"],
          ["Temperature resistance, long time", "80 °C, 90 days"],
        ]),
      ],
      why: ["Easy to remove without residue", "Heat resistant: 150 °C for 15 minutes, 80 °C for 90 days", "Dielectric breakdown voltage 8 kV", "Jumbo or cut rolls, sizes as per requirement"],
      uses: ["Temporary holding in electrical, electronic and automotive work", "Protective masking during assembly, shipping and storage", "Temporary mounting of parts for vehicles and home appliances"],
    },
  ],
};
const otherNames: Record<string, string> = {
  "blue-holding-tape": "Blue Holding Tape",
};

/**
 * Products with a side by side report: each tape also has its own page (/products/<product>/test-report/<id>) and its own one page PDF,
 * for a customer who needs one tape only. If a value changes, change it here and in the side by side report above.
 */
export const singleReports: Record<string, SingleReport[]> = {
  "masking-tape": [
    {
      id: "ra703",
      short: "RA703",
      file: "masking-tape-ra703",
      name: "Masking Tape, Grade RA703",
      code: "General purpose",
      intro: "Economical, general purpose paper-backed masking tape. The paper backing can be torn easily by hand with a quick tearing action.",
      keys: [["Total thickness", "130", "micron ± 10"], ["Adhesion to steel", "> 5.0", "N/25 mm"], ["Tensile strength", "> 60", "N/25 mm"], ["Temperature", "60", "°C"]],
      tables: [
        results(["Property", "Value", "Test method"], [
          ["Total thickness", "130 ± 10 micron", "PSTC-33"],
          ["Tensile strength", "> 60 N/25 mm", "PSTC-31"],
          ["Elongation", "< 20 %/100 mm", "PSTC-31"],
          ["Adhesion to steel", "> 5.0 N/25 mm", "PSTC-101"],
          ["Ball tack", "> #8", "PSTC-6"],
          ["Holding power", "> 1.0 hour", ""],
          ["Temperature resistance", "60 °C", ""],
          ["Adhesive type", "Solvent-based natural rubber", ""],
        ]),
      ],
      why: ["Economical general purpose masking tape", "Paper backing tears easily by hand", "Adhesion > 5.0 N/25 mm and ball tack > #8"],
      uses: ["General masking", "Paint masking and surface protection", "Temporary holding and light bundling"],
    },
    {
      id: "brown",
      short: "Brown",
      file: "masking-tape-brown",
      noPhoto: true,
      name: "Masking Tape, Brown",
      code: "Crepe paper, 0.130 mm",
      intro: "Brown crepe paper masking tape coated with a strong adhesive. High adhesion strength and tear resistant, for packing solutions.",
      keys: [["Total thickness", "0.130", "mm ± 0.010"], ["Adhesion to steel", "600", "g/25 mm min."], ["Tensile strength", "6.2", "kgf/25 mm min."], ["Elongation", "6", "% min."]],
      tables: [
        results(["Property", "Required value"], [
          ["Colour", "Brown"],
          ["Total thickness", "0.130 ± 0.010 mm"],
          ["Adhesion to steel", "600 g/25 mm min."],
          ["Tensile strength", "6.2 kgf/25 mm min."],
          ["Elongation", "6% min."],
        ]),
      ],
      why: ["Strong adhesion to steel: 600 g/25 mm minimum", "Tear-resistant crepe paper backing, 0.130 mm thick", "Standard width 48 mm and 72 mm, length 50 m"],
      uses: ["Sealing light to medium weight corrugated cartons", "Security seal due to high adhesive power", "Butt splicing in board manufacturing", "Replacing plastic-based tapes in e-commerce packing"],
    },
  ],
  "nitrile-foam-tape": [
    {
      id: "nitrile",
      short: "Nitrile",
      file: "nitrile-foam-tape-6-mm",
      name: "Nitrile Foam Tape",
      code: "6 mm × 15 mm × 5 m",
      conditions: "200 to 250 °C (short time), humidity 50 ± 5%",
      date: "21 March 2025",
      keys: [["Foam thickness", "6", "mm ± 0.5"], ["Peel strength @ 180°", "≥ 18", "N/inch"], ["Initial tack", "≤ 5", "cm"], ["Short-time heat", "200 to 250", "°C"]],
      tables: [
        results(["Property", "Test result", "Test method"], [
          ["Thickness of backing", "6 mm ± 0.5 mm", "PSTC-33"],
          ["Initial tack", "≤ 5 cm", "PSTC-6"],
          ["Peel strength @ 180°", "≥ 18 N/inch", "PSTC-1"],
          ["Holding power", "> 2", "PSTC-7"],
          ["Release paper", "160 g ± 2 g/m²", ""],
          ["Adhesive", "Solvent adhesive", ""],
          ["Backing scrim", "Aluminium foil", ""],
          ["Mesh", "#50", ""],
        ]),
      ],
      why: ["Nitrile foam tape with aluminium foil scrim backing", "Peel strength ≥ 18 N/inch", "Tested for short-time exposure at 200 to 250 °C"],
      uses: ["Sealing and insulating joints", "Heat-exposed applications (short time)"],
    },
    {
      id: "neoprene-hvac",
      short: "Neoprene HVAC",
      file: "neoprene-foam-tape-hvac",
      noPhoto: true,
      name: "Neoprene Foam Tape (HVAC)",
      code: "6 mm × 15 mm × 5 m",
      conditions: ROOM,
      keys: [["Foam thickness", "6", "mm ± 0.5"], ["Peel strength @ 180°", "≥ 18", "N/inch"], ["Initial tack", "≤ 5", "cm"], ["Width", "15", "mm"]],
      tables: [
        results(["Property", "Test result", "Test method"], [
          ["Thickness of backing", "6 mm ± 0.5 mm", "PSTC-33"],
          ["Initial tack", "≤ 5 cm", "PSTC-6"],
          ["Peel strength @ 180°", "≥ 18 N/inch", "PSTC-1"],
          ["Holding power", "> 2", "PSTC-7"],
          ["Release paper", "160 g ± 2 g/m²", ""],
          ["Adhesive", "Solvent adhesive", ""],
          ["Width", "15 mm", ""],
          ["Total thickness", "6 mm + 160 micron", "PSTC-33"],
        ]),
      ],
      why: ["Neoprene foam tape, 6 mm thick", "Peel strength ≥ 18 N/inch", "Solvent adhesive with release paper"],
      uses: ["HVAC duct sealing and insulation", "Sealing and insulating joints", "Gasketing and cushioning"],
    },
    {
      id: "neoprene-gasket",
      short: "Black Neoprene",
      file: "neoprene-gasket-tape-6-mm",
      noPhoto: true,
      name: "Black Neoprene Gasket, 6 mm",
      code: "Black neoprene foam, 15 mm wide",
      conditions: ROOM,
      keys: [["Thickness", "6", "mm ± 1"], ["Peel strength @ 180°", "≥ 18", "N/inch"], ["Adhesive", "55", "g/m² ± 5"], ["Width", "15", "mm ± 1"]],
      tables: [
        results(["Property", "Test result", "Test method"], [
          ["Thickness of backing and glue", "6 mm ± 1 mm", "PSTC-33"],
          ["Initial tack", "≤ 5 cm", "PSTC-6"],
          ["Peel strength @ 180°", "≥ 18 N/inch", "PSTC-1"],
          ["Holding power", "> 2", "PSTC-7"],
          ["Release paper", "83 g ± 2 g/m²", ""],
          ["Adhesive", "Solvent adhesive", ""],
          ["Backing", "Neoprene gasket", ""],
          ["Thickness of backing", "6 mm foam ± 1", ""],
          ["Quantity of adhesive", "55 g/m² ± 5", ""],
          ["Width", "15 mm ± 1 mm", ""],
        ]),
      ],
      why: ["6 mm black neoprene foam backing", "Peel strength ≥ 18 N/inch with solvent adhesive"],
      uses: ["Gasketing and sealing", "Cushioning and gap filling"],
    },
  ],
  "gasket-eva-tape": [
    { ...eva("eva-3", "3", "Black"), short: "EVA 3 mm", file: "eva-foam-tape-3-mm" },
    { ...eva("eva-4", "4", "Black"), short: "EVA 4 mm", file: "eva-foam-tape-4-mm" },
    { ...eva("eva-6", "6", "White"), short: "EVA 6 mm", file: "eva-foam-tape-6-mm", noPhoto: true },
    {
      id: "deer-2",
      sheet: true,
      short: "Deer Foam 2 mm",
      file: "deer-foam-tape-2-mm",
      noPhoto: true,
      name: "Deer Foam Tape, Yellow Liner",
      code: "White EVA foam, 2 mm",
      intro: "Single-side EVA foam tape coated with hot melt adhesive, with excellent adhesion, high shear strength and long ageing properties.",
      keys: [["Thickness", "2.0", "mm ± 0.05"], ["Peel adhesion", "≥ 14", "N/25 mm"], ["Tensile strength", "≥ 50", "N/25 mm"], ["Temperature", "0 to 80", "°C"]],
      tables: [
        typical(["Property", "Typical value"], [
          ["Colour", "White foam, yellow liner"],
          ["Backing", "EVA foam"],
          ["Adhesive type", "Hot melt based"],
          ["Thickness", "2.0 ± 0.05 mm"],
          ["Initial tack", "Steel ball no. 15"],
          ["Tensile strength", "≥ 50 N/25 mm"],
          ["Holding power", "≥ 2 hours"],
          ["Peel adhesion", "≥ 14 N/25 mm"],
          ["Elongation", "≥ 5%"],
          ["Temperature resistance", "0 to 80 °C"],
        ]),
      ],
      why: ["Follows different surfaces and shapes well", "Strong adhesion with high shear strength", "Resistant to moisture and most chemicals"],
      uses: ["Fixing accessories and impact protection in vehicles", "Securing parts in electronics and white goods", "Mounting in construction, interiors and signage"],
    },
  ],
  "double-sided-tissue-tape": [
    {
      id: "hot-melt",
      short: "Hot Melt",
      file: "tissue-tape-hot-melt",
      name: "Double-Sided Tissue Tape, Hot Melt",
      code: "Ex-factory test report",
      conditions: ROOM,
      date: "Production of October 2024",
      keys: [["Total thickness", "0.055", "mm"], ["Peel adhesion @ 180°", "17.8", "N/inch"], ["Tensile strength", "120", "N/inch"], ["Initial tack", "11", "steel ball no."]],
      tables: [
        results(["Property", "Requirement", "Result", "Test method"], [
          ["Total thickness", "0.06 ± 0.01 mm", "0.055 PASS", "GB/T 7125-2014, thickness gauge"],
          ["Initial tack", "≥ 10", "11 PASS", "GB/T 4852-2002, rolling ball, angle 30°"],
          ["Peel adhesion @ 180°", "≥ 17 N/inch", "17.8 PASS", "GB/T 2792-2014, 300 mm/min, 25.4 mm width"],
          ["Tensile strength", "≥ 120 N/inch", "120 PASS", "GB/T 30776-2014, 300 mm/min, 25.4 mm width"],
        ]),
      ],
      why: ["Passed all ex-factory tests", "Peel 17.8 N/inch against ≥ 17 required", "Initial tack 11 against ≥ 10 required", "Thin 0.055 mm hot melt tissue tape"],
      uses: ["Bonding paper, foam and plastic", "Die-cut parts and nameplates", "General industrial joining"],
    },
    {
      id: "green-liner",
      short: "Green Liner",
      file: "tissue-tape-green-liner",
      name: "Double-Sided Tissue Tape, Green Liner",
      code: "Grade SIPL-TT100G",
      intro: "Solvent acrylic double-sided tissue tape on tissue carrier with green siliconised paper liner. Suited to bonding plastics, foams, metal, paper and nameplates, with easy die-cutting.",
      keys: [["Total thickness", "100", "micron ± 5"], ["Peel adhesion @ 180°", "≥ 9", "N/25 mm"], ["Holding power", "≥ 90", "minutes"], ["Initial tack", "≤ 150", "mm, ball tack"]],
      tables: [
        results(["Property", "Specification"], [
          ["Total thickness", "100 ± 5 micron"],
          ["Adhesive type", "Solvent acrylic"],
          ["Carrier", "Tissue paper"],
          ["Release liner", "Green siliconised paper"],
          ["Tape colour", "Translucent"],
          ["Initial tack (ball tack)", "≤ 150 mm"],
          ["Peel adhesion @ 180°", "≥ 9 N/25 mm"],
          ["Holding power (24 × 24 mm)", "≥ 90 minutes"],
          ["Temperature resistance", "Normal industrial use"],
          ["Release force", "Good"],
          ["Jumbo roll width", "1020 and 1240 mm"],
        ]),
      ],
      why: ["Solvent acrylic adhesive with holding power ≥ 90 minutes", "Tissue carrier die-cuts easily", "Jumbo rolls in 1020 and 1240 mm widths"],
      uses: ["Foam lamination", "Nameplate, signage and display mounting", "Paper and cardboard bonding", "Die-cut parts and component assembly"],
      more: [{ title: "Storage", items: ["Cool, dry place, 15 to 30 °C, 40% to 70% RH", "Keep away from direct sunlight and moisture", "Shelf life 12 months from date of manufacture"] }],
    },
  ],
  "stretch-film": [
    {
      id: "lldpe-cast",
      short: "LLDPE",
      file: "stretch-film-lldpe",
      name: "Stretch Film",
      code: "LLDPE cast film, 17 to 25 micron",
      intro: "Multi-layer, transparent LLDPE stretch film made by cast extrusion, for packing and protecting palletised loads and large items.",
      conditions: "As per ASTM D5458 / D5748",
      keys: [["Thickness", "17 to 25", "micron"], ["Guaranteed stretch", "250", "% high elongation"], ["Puncture force", "45", "high elongation, 25 micron"], ["Roll weight", "16", "kg ± 5%"]],
      tables: [
        {
          title: "Dimensions",
          head: ["Thickness (micron)", "17", "20", "23", "25"],
          rows: [["Width, mm ± 1%", "500", "500", "500", "500"], ["Roll length, m", "1825", "1550", "1350", "1225"], ["Roll weight, kg ± 5%", "16", "16", "16", "16"], ["Roll diameter, cm ± 5%", "22.7", "22.7", "22.7", "22.7"]],
        },
        {
          title: "Mechanical properties",
          head: ["Thickness (micron)", "17", "20", "23", "25+"],
          rows: [
            ["Standard grade: guaranteed stretch, %", "150", "150", "150", "150"],
            ["Standard grade: ultimate stretch, %", "200", "250", "270", "290"],
            ["Standard grade: puncture force", "22", "28", "32", "34"],
            ["High elongation: guaranteed stretch, %", "250", "250", "250", "250"],
            ["High elongation: ultimate stretch, %", "280", "300", "320", "350"],
            ["High elongation: puncture force", "28", "32", "40", "45"],
            ["Cling, machine, g", "< 150", "< 150", "< 150", "< 150"],
            ["Unwind force, machine, N", "< 75", "< 75", "< 75", "< 80"],
          ],
        },
      ],
      why: ["Standard and high elongation grades, up to 250% guaranteed stretch", "Good puncture strength", "Other widths (250 to 1500 mm), coloured and custom film on request"],
      uses: ["Pallet wrapping and load bundling", "Protecting large individual items", "Machine and jumbo (hand) rolls"],
      more: [
        { title: "Tolerance", items: ["Thickness ± 10% on spot, ± 5% on average", "Mechanical properties −5%"] },
        { title: "Storage", items: ["Dry, well-ventilated room away from direct sunlight", "Storage and use at -50 to +40 °C, max. 70% RH", "Properties kept up to 6 months below 30 °C"] },
      ],
    },
    {
      id: "ldpe-51",
      short: "LDPE 51 micron",
      file: "stretch-film-ldpe-51-micron",
      name: "LDPE Stretch Film, 51 micron",
      code: "Polyethylene, 51 micron",
      intro: "Technical data for 51 micron polyethylene stretch film.",
      keys: [["Thickness", "51", "micron"], ["Pre-stretch", "150", "%"], ["Elongation, length", "650", "% (MD)"], ["Dart impact", "60", "g (F50)"]],
      tables: [
        results(["Property", "Value", "Test method"], [
          ["Thickness", "51 micron", "ASP TP001"],
          ["Weight per area", "46 g/m²", "ASP TP002"],
          ["Yield", "21 m²/kg", "ASP TP003"],
          ["Film density", "0.92 g/cm³", "ASTM D1505"],
          ["Tensile strength, length (MD)", "490 kg/cm²", "ASTM D882"],
          ["Tensile strength, width (TD)", "230 kg/cm²", "ASTM D882"],
          ["Elongation, length (MD)", "650%", "ASTM D882"],
          ["Elongation, width (TD)", "830%", "ASTM D882"],
          ["Pre-stretch", "150%", "ASP TP004"],
          ["Dart impact F50", "60 g", "ASTM D1709"],
          ["Haze", "3.1%", "ASTM D1003"],
          ["Gloss 45°", "76", "ASTM D1003"],
        ]),
      ],
      why: ["High pre-stretch of 150%", "Elongation 650% (MD) and 830% (TD)", "Dart impact 60 g, low haze of 3.1%"],
      uses: ["Pallet wrapping and load bundling", "Protecting and packing goods for transport"],
    },
  ],
};

export const hasTestReport = (slug: string) => slug in testReports;
/** every report page: products first, then tapes without a product page */
export const testReportSlugs = [...Object.keys(testReports), ...Object.keys(otherReports)];
export const reportsFor = (slug: string): TestReport[] | undefined => testReports[slug] ?? otherReports[slug];
/** name of a tape that has a report but no product page */
export const otherReportName = (slug: string): string | undefined => otherNames[slug];
/** a data sheet from the maker, not a test report. key = product, or the file name of a single tape */
export const isSheet = (key: string) => !!(reportsFor(key)?.[0] ?? allSingles.find((x) => x.report.file === key)?.report)?.sheet;
export const testReportPdf = (slug: string) => `/test-reports/selmex-${slug}-${isSheet(slug) ? "data-sheet" : "test-report"}.pdf`;
export const singleReport = (slug: string, id: string) => singleReports[slug]?.find((r) => r.id === id);
/** all single tape reports with their product, for the pages and PDFs */
export const allSingles = Object.entries(singleReports).flatMap(([slug, list]) => list.map((report) => ({ slug, report })));
export const SHEET_NOTE =
  "Typical values from the manufacturer's data sheet, not the result of a Selmex test. Please check that the product suits your application.";
export const REPORT_NOTE =
  "Values are typical test values of the tested sample, for reference only. Please check that the product suits your application before commercial use.";
