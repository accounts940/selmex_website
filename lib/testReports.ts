/**
 * Product test reports, copied from the Selmex calculator app (test report section) and the spacer tape report PDF.
 * A product gets the "Test report" button, page and PDF as soon as it has an entry here (key = product slug).
 * After changing anything, rebuild the PDFs:  powershell -ExecutionPolicy Bypass -File scripts\build-test-reports.ps1
 *
 *  keys   → the big figures at the top   [label, value, unit]
 *  tables → first column = property; a cell that ends with "PASS" gets a green mark
 */
export type ReportTable = { title: string; head: string[]; rows: string[][] };
export type TestReport = {
  id: string;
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
};

const ROOM = "23 ± 2 °C, humidity 50 ± 5% RH";
const results = (head: string[], rows: string[][]): ReportTable => ({ title: "Test results", head, rows });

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
      id: "ra703",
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
      name: "Aluminium Foil Tape",
      code: "Aluminium foil, 40 micron",
      intro: "Soft aluminium foil tape for permanent sealing, holding, splicing or masking.",
      keys: [["Thickness", "40", "micron ± 0.05"], ["Peel adhesion", "≥ 16", "N/25 mm"], ["Tensile strength", "≥ 30", "N/25 mm"], ["Temperature", "0 to 60", "°C"]],
      tables: [
        results(["Property", "Value"], [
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
      id: "nitrile-6",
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
  ],
  "gasket-eva-tape": [eva("eva-3", "3", "Black"), eva("eva-4", "4", "Black"), eva("eva-6", "6", "White")],
  "double-sided-tissue-tape": [
    {
      id: "hotmelt",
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
      id: "lldpe-cast",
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
  ],
};

export const hasTestReport = (slug: string) => slug in testReports;
export const testReportSlugs = Object.keys(testReports);
export const testReportPdf = (slug: string) => `/test-reports/selmex-${slug}-test-report.pdf`;
export const REPORT_NOTE =
  "Values are typical test values of the tested sample, for reference only. Please check that the product suits your application before commercial use.";
