/**
 * Buying guides (/guides/…) and three buyer pages (/tape-manufacturer-delhi-ncr, /custom-printed-tape and /eva-foam-tape-manufacturer).
 * To add a guide: copy one entry, change the slug and text. It appears in the list, the sitemap and on its products' pages.
 * Do not add prices, delivery times, certificates or minimum quantities unless Selmex has confirmed them.
 */
import type { Faq } from "@/lib/buyerInfo";

export type Section = {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
};
export type Article = {
  slug: string;
  /** browser tab and Google title */
  title: string;
  /** heading on the page */
  h1: string;
  /** Google description and the text under the heading (keep under 160 letters) */
  description: string;
  eyebrow: string;
  sections: Section[];
  faqs: Faq[];
  /** products shown at the end; the guide is also linked from these product pages */
  products: string[];
  /** last real change of the text */
  updated: string;
};

const updated = "2026-12-28";

export const guides: Article[] = [
  {
    slug: "how-to-choose-carton-sealing-tape",
    title: "How to Choose Carton Sealing Tape: A Simple Buyer's Guide",
    h1: "How to choose the right carton sealing tape.",
    eyebrow: "Buying guide",
    description: "Which tape is best for carton packing? Compare BOPP, kraft, water-activated and filament tape by carton weight, security and packing speed.",
    sections: [
      {
        h: "Start with the carton, not the tape",
        p: [
          "The best tape depends on four things: how heavy the carton is, what its surface is like, how it travels, and how you pack. A tape that works well on a light e-commerce box can fail on a heavy export carton.",
        ],
        list: [
          "Weight: heavier cartons need a thicker or reinforced tape.",
          "Surface: recycled or dusty board needs an adhesive with a quick grip.",
          "Journey: long routes, humidity and repeated handling need a stronger seal.",
          "Packing method: hand rolls and automatic machines need different roll lengths.",
        ],
      },
      {
        h: "Carton sealing tapes compared",
        table: {
          head: ["Tape", "Best for", "Keep in mind"],
          rows: [
            ["BOPP tape", "Everyday cartons, high volumes", "Choose the micron by carton weight"],
            ["Printed BOPP tape", "Branding and warning messages", "Send your artwork with the enquiry"],
            ["Kraft paper tape", "Cartons with less plastic", "Best for light and medium cartons"],
            ["Water-activated tape", "Export, e-commerce, high-value goods", "Needs water or a dispenser"],
            ["Cross filament tape", "Very heavy cartons and bundles", "Costs more; use it where strength matters"],
          ],
        },
      },
      {
        h: "Which width should you use?",
        p: [
          "48 mm and 72 mm are common widths for cartons. 48 mm suits most small and medium boxes. A wider tape covers more of the flap, which helps on large or heavy cartons.",
          "Let the tape run past the edge and down each side of the box. A short strip that stops at the edge is the most common reason a carton opens.",
        ],
      },
      {
        h: "Why does tape come off a carton?",
        list: [
          "The board was dusty, damp or very cold when it was taped.",
          "The tape was not pressed down along its full length.",
          "The carton was overfilled, so the flaps push against the tape all the time.",
          "The adhesive did not suit recycled board. Try a hot melt grade.",
          "Old stock: keep tape in a cool, dry place and use the oldest rolls first.",
        ],
      },
    ],
    faqs: [
      ["Which tape is best for heavy cartons?", "Use a thicker BOPP tape, reinforced water-activated tape or cross filament tape. Test one filled carton before you order in bulk."],
      ["Which tape is best for e-commerce packing?", "BOPP tape is the most common because it is fast and economical. Printed tape adds your brand, and water-activated tape shows if a box has been opened."],
      ["How much tape does one carton need?", "Measure the length of the flap and add about 5 to 7 cm at each end, then double it for top and bottom. Multiply by the number of cartons to plan your order."],
    ],
    products: ["bopp-packaging-tape", "kraft-paper-tape", "water-activated-kraft-tape", "cross-filament-tape"],
    updated,
  },
  {
    slug: "bopp-tape-micron-guide",
    title: "BOPP Tape Micron Guide: Which Thickness Do You Need?",
    h1: "BOPP tape micron guide: which thickness do you need?",
    eyebrow: "Buying guide",
    description: "What does micron mean in BOPP tape? How film and adhesive add up, which thickness suits your cartons, and what to check before a bulk order.",
    sections: [
      {
        h: "What micron means",
        p: [
          "A micron is one thousandth of a millimetre. In tape, the micron number is normally the total thickness: the BOPP film plus the adhesive.",
          "For example, our 40 micron tape has a film of about 23 micron. The rest is adhesive. Two tapes can both be sold as 40 micron and still behave differently, because one has more film and the other has more glue.",
        ],
      },
      {
        h: "A starting point by carton",
        table: {
          head: ["Carton", "Where to start", "Why"],
          rows: [
            ["Light: garments, small parcels", "Lower end of the range", "Little load on the seal"],
            ["Medium: general goods", "About 40 micron", "Good balance of strength and cost"],
            ["Heavy or overfilled", "Upper end of the range", "Flaps push against the tape"],
            ["Export and long storage", "Upper end, tested first", "Humidity, stacking and handling"],
          ],
        },
        p: ["Selmex makes BOPP tape from 35 to 70 micron. Treat the table as a starting point and test a filled carton for a day or two before a large order."],
      },
      {
        h: "What to check before a bulk order",
        list: [
          "Ask for the total thickness and the film thickness separately.",
          "Ask for adhesion to steel and breaking strength. These are measured values and easy to compare.",
          "Check the real length of the roll, not only its outside size.",
          "Check the core size if you use a machine or a dispenser. 76 mm is our standard.",
          "Ask for a test report. Ours can be downloaded from the product page.",
        ],
      },
      {
        h: "Acrylic or hot melt?",
        p: [
          "Water-based acrylic adhesive stays clear and suits storage and general packing. Hot melt adhesive has a faster first grip, so it is often chosen for recycled cartons and quick packing lines.",
        ],
      },
    ],
    faqs: [
      ["Is a higher micron always better?", "No. A thicker tape is stronger but costs more and is not needed on light cartons. The right adhesive and firm pressure matter just as much."],
      ["What is the standard length of a BOPP tape roll?", "Lengths vary by supplier. Our standard is 65 m, and 650 m and 1000 m rolls are made for automatic machines."],
      ["Can I get a sample to test?", "Send us your carton size and weight in the enquiry form and ask for a sample. Our sales team will guide you."],
    ],
    products: ["bopp-packaging-tape", "cross-filament-tape", "kraft-paper-tape"],
    updated,
  },
  {
    slug: "kraft-paper-tape-vs-bopp-tape",
    title: "Kraft Paper Tape vs BOPP Tape: Which Is Better for Packing?",
    h1: "Kraft paper tape or BOPP tape?",
    eyebrow: "Comparison",
    description: "Kraft paper tape or BOPP tape? A plain comparison of strength, moisture, recycling, printing and cost to help you choose the right packing tape.",
    sections: [
      {
        h: "The short answer",
        p: [
          "Choose BOPP tape for low cost, moisture resistance and high packing volumes. Choose kraft paper tape when you want less plastic and a natural look. Choose water-activated kraft tape when you also need a strong, tamper-evident seal.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["Point", "BOPP tape", "Kraft paper tape", "Water-activated kraft tape"],
          rows: [
            ["Backing", "Plastic film", "Paper", "Paper, reinforced option"],
            ["Moisture", "Very good", "Keep dry", "Keep dry"],
            ["Tears by hand", "Needs a cutter", "Yes", "Needs a cutter or dispenser"],
            ["Shows tampering", "Only if printed or special", "Partly", "Yes, it tears the carton"],
            ["Printing", "Yes", "Ask us", "Yes"],
            ["Best for", "Everyday volume", "Light and medium cartons", "Export and high-value goods"],
          ],
        },
      },
      {
        h: "What about recycling?",
        p: [
          "A paper tape is closer in material to the carton, so it is the simpler choice if you want to cut down on plastic. Water-activated tape uses a plant-starch adhesive. Self-adhesive kraft tape uses synthetic adhesives, so ask your recycler what they accept.",
          "BOPP tape is plastic and is normally separated from the cardboard during recycling.",
        ],
      },
      {
        h: "When to use both",
        p: ["Many packers keep BOPP tape for bulk dispatch and use kraft or printed tape for customer parcels, where the look of the box matters."],
      },
    ],
    faqs: [
      ["Is kraft tape stronger than BOPP tape?", "Self-adhesive kraft tape suits light and medium cartons. Reinforced water-activated kraft tape can be stronger than ordinary BOPP tape on corrugated board, because it bonds into the carton."],
      ["Is paper tape waterproof?", "No. Paper weakens when wet. Use BOPP tape for damp conditions."],
      ["Which one costs less?", "BOPP tape usually costs less per metre. Send us your size and quantity to compare real prices."],
    ],
    products: ["kraft-paper-tape", "bopp-packaging-tape", "water-activated-kraft-tape", "tape-dispenser"],
    updated,
  },
  {
    slug: "tapes-for-hvac-and-insulation",
    title: "Which Tape for HVAC Ducts and Insulation? Foil, FSK and Foam",
    h1: "Which tape for HVAC ducts and insulation?",
    eyebrow: "Buying guide",
    description: "Aluminium foil, FSK, nitrile foam, EVA or cloth duct tape? What each one does on ducts and pipes, and how to apply it so the joint stays sealed.",
    sections: [
      {
        h: "Each tape has its own job",
        table: {
          head: ["Tape", "Use it for", "Main benefit"],
          rows: [
            ["Aluminium foil tape", "Duct seams, foil-faced insulation", "Blocks moisture and vapour, reflects heat"],
            ["FSK tape", "FSK-faced boards and blankets", "Reinforced, matches the facing"],
            ["Nitrile foam tape", "Pipe joints, valves, flanges", "Insulates and controls condensation"],
            ["EVA gasket tape", "Access panels, covers, frames", "Fills gaps and stops rattling"],
            ["Cloth duct tape", "Wrapping, holding, repairs", "Strong and tears by hand"],
          ],
        },
      },
      {
        h: "Why condensation happens",
        p: [
          "When warm, humid air touches cold metal, water forms. Insulation keeps the air away from the metal, and the tape closes the joints. If a joint is open, moist air gets in, water collects under the insulation and corrosion can start.",
          "This is why a small gap matters more than the brand of the tape.",
        ],
      },
      {
        h: "How to apply foil tape properly",
        list: [
          "Wipe off dust, oil and moisture. Let the surface dry.",
          "Centre the tape over the joint, so that both sides are covered equally.",
          "Remove the liner little by little and avoid creases.",
          "Rub the tape down firmly with a squeegee until it follows the surface.",
          "Check corners and elbows again. Most leaks start there.",
        ],
      },
      {
        h: "Check your project specification",
        p: ["Large projects often ask for a set foil thickness, fire behaviour or test standard. Send us that page of the specification with your enquiry, so that we quote the right grade."],
      },
    ],
    faqs: [
      ["Can I use cloth duct tape on HVAC ducts?", "It holds and repairs well, but for long-term sealing of duct joints, aluminium foil or FSK tape is usually the better choice."],
      ["Which tape stops water dripping from AC pipes?", "Dripping is condensation. Wrap the open joints with nitrile foam tape over clean, dry pipe and leave no gaps. Damaged pipe insulation should be replaced."],
      ["What thickness of foil tape is used for ducts?", "It depends on the specification. Our range is 25 to 50 micron foil, and thicker foil resists tearing better."],
    ],
    products: ["aluminium-foil-tape", "foil-scrim-kraft-tape", "nitrile-foam-tape", "gasket-eva-tape", "cloth-duct-tape"],
    updated,
  },
  {
    slug: "double-sided-tape-guide",
    title: "Double Sided Tape Guide: Tissue, PET, EVA or Acrylic Foam?",
    h1: "Which double-sided tape should you use?",
    eyebrow: "Buying guide",
    description: "Tissue, PET, EVA or acrylic foam double-sided tape? Choose by surface, load and temperature, and learn how to get a bond that lasts.",
    sections: [
      {
        h: "Look at the surfaces first",
        p: ["Two smooth, flat surfaces can be joined with a thin tape. If either surface is uneven, you need foam to fill the gap, because adhesive only works where it touches."],
      },
      {
        h: "Four types compared",
        table: {
          head: ["Tape", "Best for", "Strength"],
          rows: [
            ["Tissue tape", "Paper, embroidery, foam lamination", "Light"],
            ["PET tape (red polyester)", "Nameplates, gaskets, die-cut parts", "Medium to high on smooth surfaces"],
            ["EVA foam tape", "Uneven surfaces, cushioning, gaskets", "Light to medium"],
            ["Acrylic foam tape", "Trims, signs, panels, metal and glass", "Very high"],
          ],
        },
      },
      {
        h: "How to get a bond that lasts",
        list: [
          "Clean both surfaces and let them dry completely.",
          "Press firmly along the whole tape. The adhesive needs pressure to work.",
          "Do not touch the adhesive with your fingers.",
          "Avoid applying tape in the cold. Warmth helps the adhesive to spread.",
          "Wait before loading the joint. High-bond tapes gain strength over hours and days.",
        ],
      },
      {
        h: "Surfaces that are hard to stick to",
        p: ["Polyethylene, polypropylene, silicone, powder coating and oily metal can all be difficult. Tell us the exact material, so we can suggest a grade to test."],
      },
    ],
    faqs: [
      ["Which double-sided tape is the strongest?", "Acrylic foam tape is the strongest in our range. It is used for trims, nameplates and panels."],
      ["Which tape is best for embroidery?", "Double-sided tissue tape. It is thin and soft. Test it on your fabric first."],
      ["Can double-sided tape be removed?", "Tissue and light foam tapes usually come off with care. High-bond acrylic foam tape is meant to be permanent."],
    ],
    products: ["acrylic-foam-tape", "double-sided-pet-tape", "double-sided-tissue-tape", "gasket-eva-tape", "spacer-tape"],
    updated,
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
export const guidesForProduct = (slug: string) => guides.filter((g) => g.products.includes(slug)).slice(0, 3);

/** /tape-manufacturer-delhi-ncr */
export const delhiPage: Article = {
  slug: "tape-manufacturer-delhi-ncr",
  title: "Tape Manufacturer in Delhi NCR (Bahadurgarh, Haryana)",
  h1: "Tape manufacturer in Delhi NCR.",
  eyebrow: "Delhi NCR",
  description: "Selmex makes packaging and industrial tapes at its own plant in Bahadurgarh, with an office in Karol Bagh, New Delhi. Bulk, custom and printed orders.",
  sections: [
    {
      h: "A tape plant on Delhi's doorstep",
      p: [
        "Selmex Industries has its registered office in Karol Bagh, New Delhi, and its own works in Ganpati Dham Industrial Area, Bahadurgarh, Haryana, just past Delhi's western border.",
        "The family business began in Delhi in 1967. It has converted adhesive tape since 2011, and it opened the Bahadurgarh factory in 2016 to make BOPP and other adhesive tapes. The plant grew to 18,000 sq ft in 2024.",
      ],
    },
    {
      h: "What you can order",
      table: {
        head: ["Range", "Products"],
        rows: [
          ["Paper and masking tapes", "Masking, brown masking, kraft and water-activated kraft tape"],
          ["BOPP and packaging tapes", "BOPP, printed BOPP, laser, cross filament and HDPE tape"],
          ["Foam tapes", "EVA, deer foam, spacer, nitrile, neoprene and acrylic foam tape"],
          ["Double-sided tapes", "Tissue and PET tape"],
          ["Foil, duct and drywall tapes", "Aluminium foil, FSK, cloth duct and drywall tape"],
          ["PVC and film tapes", "PVC electrical, fine line, floor marking, protection, Kapton and holding tape"],
          ["Films and foams", "Stretch film, POF shrink film, bubble film, EPE foam and PE bags"],
        ],
      },
    },
    {
      h: "Why buyers in Delhi and across India choose Selmex",
      list: [
        "Direct from the manufacturer: tape made at our own 18,000 sq ft plant in Bahadurgarh.",
        "A trusted family business, established in 1967 and now in its third generation.",
        "Coating, printing, slitting and quality checks under one roof, with hot melt and water-based coating.",
        "Premium quality you can check: every batch is tested, and test reports can be downloaded.",
        "Made for you: width, length, thickness, colour and your own logo print.",
        "36 products from one supplier: tapes, films, foams and sealants.",
        "Supply across India, and exports to Europe and the UK.",
      ],
    },
    {
      h: "How to order",
      list: [
        "Send the product, size and quantity through the enquiry form, WhatsApp or phone.",
        "Add the use: carton weight, surface or temperature. It helps us to suggest the right grade.",
        "Ask for a sample or a test report if you need one.",
        "Our sales team replies with a specification and a quotation.",
      ],
    },
  ],
  faqs: [
    ["Where is the Selmex tape factory?", "At GR-100, Ganpati Dham Industrial Area, Bahadurgarh, Haryana 124507. The registered office is at T-2312, Faiz Road, Karol Bagh, New Delhi 110005."],
    ["Can I visit before placing an order?", "Yes. Please call or send an enquiry first, so that the right person is there to meet you."],
    ["Do you supply outside Delhi NCR?", "Yes. We supply across India and export to Europe and the UK."],
    ["Do you make custom sizes?", "Yes. Width, length, thickness, colour and print can be made to order. The options for each tape are on its product page."],
  ],
  products: ["bopp-packaging-tape", "masking-tape", "kraft-paper-tape", "aluminium-foil-tape", "double-sided-tissue-tape", "acrylic-foam-tape"],
  updated,
};

/** /eva-foam-tape-manufacturer */
export const foamPage: Article = {
  slug: "eva-foam-tape-manufacturer",
  title: "EVA Foam Tape & Foam Tape Manufacturer in India",
  h1: "EVA and foam tape manufacturer in India.",
  eyebrow: "EVA & foam tapes",
  description: "Premium-quality EVA, gasket, spacer, nitrile and acrylic foam tapes from Selmex, Bahadurgarh. In-house hot melt coating, custom widths and bulk supply.",
  sections: [
    {
      h: "Premium foam tapes, made in India",
      p: [
        "Selmex manufactures EVA and foam tapes at its own plant in Bahadurgarh, Haryana, for facade, HVAC, automotive, appliance and signage work.",
        "Foam is part of our history. Our family business has worked with foam sheets since 1990, and in 2018 the plant added water-based coating for foams and tapes.",
      ],
    },
    {
      h: "Our EVA and foam tape range",
      table: {
        head: ["Tape", "Thickness", "Best for"],
        rows: [
          ["EVA gasket tape", "1 to 8 mm", "Sealing, cushioning, stopping dust and rattle"],
          ["EVA spacer tape", "2 to 8 mm", "Structural glazing, between glass and frame"],
          ["Nitrile foam tape", "3 to 13 mm", "HVAC ducts, pipe joints, condensation control"],
          ["Acrylic foam tape (XHB)", "0.25 to 2 mm", "Trims, nameplates, signs and panels"],
        ],
      },
    },
    {
      h: "Now with in-house hot melt coating",
      p: [
        "In 2026 we added a high-speed hot melt coating machine to our production line. We now coat hot melt adhesive in our own plant, alongside water-based coating.",
        "Premium-quality hot melt adhesive matters on foam, because the surface is soft and full of small cells. It gives the tape a strong grip from the first touch.",
      ],
      list: [
        "Strong first grip, so parts stay in place while you work",
        "Holds well on foam, board and other slightly rough surfaces",
        "Coated without solvent",
        "Coated, slit and quality-checked in one plant, for even quality from roll to roll",
      ],
    },
    {
      h: "Quality you can check",
      p: ["Premium quality should be easy to prove. We publish test reports for our EVA gasket, spacer and nitrile foam tapes, and you can download them before you order."],
      list: [
        "Adhesion, thickness and length are checked in every batch.",
        "Our EVA gasket, spacer and nitrile foam tape reports all show a peel strength of at least 18 N/inch.",
        "EVA gasket tape has separate reports for 3 mm, 4 mm and 6 mm foam.",
      ],
    },
    {
      h: "Made to your size",
      list: [
        "EVA gasket tape in widths from 6 mm to 1500 mm",
        "Black or white EVA foam",
        "Clear, white or grey acrylic foam tape",
        "Bulk supply for manufacturers, contractors and distributors",
      ],
    },
    {
      h: "Which foam tape do you need?",
      list: [
        "To fill a gap or stop rattling, choose EVA gasket tape.",
        "To hold glass at an even distance from the frame while silicone cures, choose spacer tape.",
        "To insulate cold pipes and ducts, choose nitrile foam tape.",
        "To bond parts without screws, choose acrylic foam tape.",
      ],
    },
  ],
  faqs: [
    ["Do you manufacture EVA foam tape in India?", "Yes. Selmex manufactures EVA and foam tapes at its plant in Ganpati Dham Industrial Area, Bahadurgarh, Haryana, near Delhi."],
    ["Do you have hot melt coating?", "Yes. A high-speed hot melt coating machine joined our Bahadurgarh production line in 2026. Our EVA gasket tape uses hot melt adhesive. For higher temperatures, ask us about solvent adhesive grades."],
    ["What sizes of EVA foam tape can you supply?", "EVA gasket tape comes in 1 to 8 mm thickness and in widths from 6 mm to 1500 mm, in black or white."],
    ["What is the difference between EVA foam tape and acrylic foam tape?", "EVA foam tape is soft and is used for sealing, cushioning and spacing. Acrylic foam tape is a high-bond tape for joining parts permanently."],
    ["Do you supply foam tape in bulk?", "Yes, to manufacturers, contractors and distributors across India, and for export. Send the thickness, width, colour and quantity for a quotation."],
    ["Can I see a test report first?", "Yes. Reports for EVA gasket, spacer and nitrile foam tape can be opened and downloaded from their product pages."],
  ],
  products: ["gasket-eva-tape", "spacer-tape", "nitrile-foam-tape", "acrylic-foam-tape", "epe-foam"],
  updated,
};

/** /custom-printed-tape */
export const printedPage: Article = {
  slug: "custom-printed-tape",
  title: "Custom Printed BOPP Tape Manufacturer: Logo Packing Tape",
  h1: "Custom printed packing tape with your logo.",
  eyebrow: "Printed tape",
  description: "Logo printed BOPP tape in up to 3 colours, made in Bahadurgarh, Delhi NCR. Custom width, length and film colour for brands, sellers and distributors.",
  sections: [
    {
      h: "Why print your tape?",
      p: ["Printed tape does two jobs with one roll. It closes the carton and carries your name on every side the tape crosses. It also makes tampering easier to notice, because plain tape cannot be used to close the box again without being seen."],
      list: [
        "Brand name and logo on every parcel",
        "Warnings such as FRAGILE, HANDLE WITH CARE or DO NOT ACCEPT IF SEAL IS BROKEN",
        "No need to print the carton itself, which helps with small or changing box sizes",
      ],
    },
    {
      h: "What you can choose",
      table: {
        head: ["Option", "What we offer"],
        rows: [
          ["Print", "1 to 3 colours: logo, text or warning message"],
          ["Film", "Transparent, brown, white or coloured BOPP"],
          ["Thickness", "35 to 70 micron"],
          ["Size", "Custom width and length"],
          ["Paper option", "Printed water-activated kraft tape"],
        ],
      },
    },
    {
      h: "How to prepare your artwork",
      list: [
        "Send a vector file if you can: AI, PDF, EPS or CDR. A small JPG prints with rough edges.",
        "Keep the design simple. Thin lines and tiny text are hard to read on a moving roll.",
        "Give the exact colours, with Pantone numbers if you have them.",
        "Choose strong contrast: dark print on white film, or white print on brown film.",
        "Tell us which way the text should read when the tape is unrolled.",
      ],
    },
    {
      h: "What to send for a quotation",
      list: ["Your logo or artwork", "Tape width and length", "Film colour and number of print colours", "Quantity, and how often you reorder", "Carton weight, so we can suggest the thickness"],
    },
  ],
  faqs: [
    ["How many colours can you print on tape?", "Up to 3 colours."],
    ["What is the minimum order for printed tape?", "It depends on the size, film and number of colours. Send your requirement and our sales team will confirm it with the quotation."],
    ["Can I print on paper tape?", "Yes, water-activated kraft tape can be custom printed."],
    ["Will I see the design before printing?", "Ask for a layout to approve when you send the artwork, and check the spelling, colours and reading direction."],
  ],
  products: ["bopp-packaging-tape", "water-activated-kraft-tape", "kraft-paper-tape"],
  updated,
};
