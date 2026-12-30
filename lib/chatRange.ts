/**
 * What the chat assistant knows about the Selmex range beyond the product pages: special tapes on request, which
 * product suits which job, how products differ, and the "help me choose" questions.
 *
 * Write it like a good salesperson would say it: short and honest. General tape knowledge is fine here.
 * Selmex figures must match lib/productDetails.ts. No prices, delivery times, minimum orders or certificates.
 */

/** Tapes on the Industries page without a product page: supplied on request */
export type Special = { name: string; say: string[]; text: string; uses: string[] };
export const specials: Special[] = [
  { name: "Tamper-Evident Security Tape", say: ["tamper evident security tape", "tamper evident tape", "tamper proof tape", "security tape", "void tape"], text: "Security tape shows clearly when somebody has opened a parcel, so a carton cannot be opened and closed again unnoticed.", uses: ["E-commerce and courier parcels", "Pharma and high-value goods"] },
  { name: "Cleanroom Polyester (PET) Tape", say: ["cleanroom polyester tape", "cleanroom tape", "clean room tape"], text: "Cleanroom tape is a polyester tape for controlled areas, where paper dust and glue marks are a problem.", uses: ["Pharma packing areas", "Cleanrooms"] },
  { name: "Autoclave Indicator Tape", say: ["autoclave indicator tape", "autoclave tape", "autoclave", "sterilisation tape"], text: "Autoclave tape closes a pack before steam sterilisation. Its lines change colour to show that the pack has been through the process.", uses: ["Hospital and pharma sterilisation packs"] },
  { name: "Medical Double-Sided Tape", say: ["medical double sided tape", "medical tape"], text: "Medical double-sided tape is a grade for assembling medical products. The right grade depends on the use, so please describe it to us.", uses: ["Assembly of medical products"] },
  { name: "PET Polyester Tape", say: ["pet polyester tape", "single sided pet tape", "single sided polyester tape", "mylar tape", "green polyester tape"], text: "Single-sided polyester tape is thin, strong and stable in heat.", uses: ["Electrical insulation", "Holding and masking in electronics"] },
  { name: "Glass Cloth Tape", say: ["glass cloth tape", "glass cloth", "fibreglass cloth tape"], text: "Glass cloth tape has a woven glass backing. It is strong and handles heat well.", uses: ["Coil and motor insulation", "Wrapping in hot areas"] },
  { name: "Thermal Conductive Tape", say: ["thermal conductive tape", "thermally conductive tape", "thermal tape", "heat sink tape"], text: "Thermal conductive tape bonds two parts and carries heat from one to the other.", uses: ["Fixing heat sinks", "LED modules"] },
  { name: "Copper Foil Tape", say: ["copper foil tape", "copper tape", "copper foil", "shielding tape"], text: "Copper foil tape is a metal tape that conducts electricity and shields against interference.", uses: ["Shielding electronics and cables", "Earthing"] },
  { name: "PE Foam Tape", say: ["double sided pe foam tape", "pe foam tape", "polyethylene foam tape"], text: "PE foam tape is a light, double-sided foam tape for mounting and for cushioning.", uses: ["Mounting fittings and signs", "Furniture and appliance parts"] },
  { name: "Fleece Harness Tape", say: ["cloth fleece harness tape", "fleece harness tape", "wire harness tape", "cloth harness tape", "harness tape", "fleece tape"], text: "Fleece harness tape wraps wire bundles. It is soft, protects against rubbing and reduces rattling noise.", uses: ["Vehicle wire harnesses", "Appliance cables"] },
  { name: "High-Temperature Masking Tape", say: ["high temperature masking tape", "high temp masking tape", "temperature resistant masking tape", "high temperature tape", "temperature resistant tape", "temperature proof tape"], text: "This masking tape is for paint that is baked in an oven. Please tell us the oven temperature and time, so that we offer the right grade.", uses: ["Vehicle painting", "Powder coating and baked paint"] },
  { name: "Automotive Cloth Tape", say: ["automotive cloth tape"], text: "Automotive cloth tape wraps and protects cables where they rub against metal parts.", uses: ["Vehicle cables and harnesses"] },
  { name: "PTFE Adhesive Tape", say: ["ptfe adhesive tape", "ptfe tape", "ptfe", "teflon tape", "teflon"], text: "PTFE tape has a very smooth, non-stick surface and handles heat.", uses: ["Heat-sealing machines", "Sliding and non-stick surfaces"] },
  { name: "Seam Sealing Tape", say: ["seam sealing tape", "seam tape"], text: "Seam sealing tape covers stitched seams so that water does not pass through the needle holes.", uses: ["Rainwear and garments"] },
  { name: "Splicing Tape", say: ["splicing tape", "splice tape"], text: "Splicing tape joins the end of one roll to the start of the next, so a machine does not have to stop.", uses: ["Textile, paper and film lines"] },
  { name: "Fabric / Cloth Adhesive Tape", say: ["fabric adhesive tape", "cloth adhesive tape", "fabric tape"], text: "Fabric tape holds and finishes cloth during production.", uses: ["Garment and textile finishing"] },
  { name: "Transfer Adhesive Tape", say: ["transfer adhesive tape", "adhesive transfer tape", "transfer tape"], text: "Transfer tape is a layer of adhesive with no carrier inside, so the joint stays very thin.", uses: ["Paper, foam and fabric lamination", "Nameplates"] },
];

/** A job → the right products. Checked from top to bottom, on small letters without punctuation. */
export type Need = { when: RegExp; text: string; slugs: string[]; special?: string };
export const needs: Need[] = [
  { when: /\b(scratch\w*|protect\w*|cover)\b.*\b(floors?|carpets?|glass|windows?|marble|granite|tiles?|panels?|aluminium|metal|steel|surface|furniture)\b|\b(floors?|carpets?|glass|windows?|marble|tiles?|panels?|aluminium|surface)\b.*\bprotect/, text: "To keep a surface free from scratches, dust and paint, use protection tape. Smooth glass and polished metal need a low tack, textured surfaces need more. Test a small area first.", slugs: ["protection-tape"] },
  { when: /\b(facades?|glazing|curtain walls?|glass (and|to|with) (frame|aluminium|metal))\b/, text: "For glazing you normally need two products. Spacer tape keeps an even gap between the glass and the frame, and silicone seals the joint. The structural design should come from your facade engineer.", slugs: ["spacer-tape", "silicone-sealant-789", "acrylic-foam-tape"] },
  { when: /\bmirrors?\b/, text: "For mirrors, use Superr Bond nail-free glue or acrylic foam tape. Some mirror backings are sensitive, so test a small spot on the back first, and support a heavy mirror until the bond has set.", slugs: ["nail-free-glue", "acrylic-foam-tape"] },
  { when: /\b(acp|cladding)\b/, text: "For ACP and cladding, Superr Bond nail-free glue and acrylic foam tape do the bonding, Glass Seal 789 silicone seals the joints, and protection tape keeps the panels clean on site.", slugs: ["nail-free-glue", "acrylic-foam-tape", "silicone-sealant-789", "protection-tape"] },
  { when: /\b(solar)\b/, text: "For solar panel framing and weather sealing, we have Glass Seal 789, a neutral-cure silicone.", slugs: ["silicone-sealant-789"] },
  { when: /\b(sign ?boards?|signage|signs?|name ?plates?|emblems?|badges?|trims?|mouldings? on (car|vehicle)|letters)\b/, text: "For signs, nameplates and trims, acrylic foam tape gives the strongest bond and also fills small gaps. On smooth, flat parts, the thinner red PET tape works well too.", slugs: ["acrylic-foam-tape", "double-sided-pet-tape", "double-sided-tissue-tape"] },
  { when: /\b(two tone|stripes?|curves?|fine paint|sharp (paint )?(line|edge)s?)\b/, text: "For curves, stripes and sharp paint edges, use PVC fine line tape, and cover the area next to it with masking tape.", slugs: ["pvc-fine-line-tape", "masking-tape"] },
  { when: /\b(car|vehicle|auto\w*|bike) .*paint|\bpaint\w* .*(car|vehicle|bike)\b/, text: "For vehicle painting, use PVC fine line tape for sharp edges and masking tape for larger areas. If the paint is baked, tell us the oven temperature and time, because the grade must match.", slugs: ["pvc-fine-line-tape", "masking-tape"], special: "High-Temperature Masking Tape" },
  { when: /\b(solder\w*|pcbs?|circuit boards?)\b/, text: "To fix parts to a circuit board, use double-sided PET tape. To mask a board during soldering, use Kapton tape. It is rated 260°C and leaves no residue.", slugs: ["kapton-tape", "double-sided-pet-tape"] },
  { when: /\b(anti ?static|static|esd|(electronics?|mobiles?|phones?) .*(pack\w*|ship\w*|bags?))\b/, text: "To pack electronics, choose the anti-static grade of air bubble film or EPE foam. CPE bags protect phones and accessories from dust and scratches.", slugs: ["air-bubble-film", "epe-foam", "pe-bags"] },
  { when: /\b(ovens?|baking|baked|high (heat|temperature|temp)|(heat|temperature) (proof|resistant|resistance)|garam)\b/, text: "For heat, our PVC fine line tape is rated 163°C for 60 minutes and our standard masking tape 80°C for 30 minutes. Kapton tape is rated 260°C, for masking and insulating electrical parts. Please tell us the temperature and the time.", slugs: ["kapton-tape", "pvc-fine-line-tape", "masking-tape"], special: "High-Temperature Masking Tape" },
  { when: /\b(condensation|dripping|chilled|cold (pipe|line|water)s?|ac (pipe|line)s?|sweating)\b/, text: "Dripping on cold pipes is condensation. Wrap the joints with nitrile foam tape on a clean, dry pipe and leave no gaps. Foil tape then seals foil-faced insulation.", slugs: ["nitrile-foam-tape", "aluminium-foil-tape"] },
  { when: /\b(ducts?|ducting|hvac|insulation|rockwool|glass ?wool)\b/, text: "For duct and insulation joints, use aluminium foil tape, or FSK tape if the insulation has an FSK facing. Nitrile foam tape is for cold pipes, valves and flanges.", slugs: ["aluminium-foil-tape", "foil-scrim-kraft-tape", "nitrile-foam-tape"] },
  { when: /\b(leak\w*|water ?proof\w*|water resistant|rain|roof|moisture|damp)\b/, text: "It depends on the job. BOPP tape handles moisture better than paper tape on cartons, aluminium foil tape blocks moisture on insulation, and Glass Seal 789 silicone weather-seals building joints. For a leaking pipe or roof, please describe it and our team will advise you.", slugs: ["bopp-packaging-tape", "aluminium-foil-tape", "silicone-sealant-789"] },
  { when: /\b(pipes?)\b/, text: "For pipes, use cloth duct tape to wrap and hold, nitrile foam tape to insulate cold joints, and foil or FSK tape to seal pipe insulation.", slugs: ["cloth-duct-tape", "nitrile-foam-tape", "aluminium-foil-tape", "foil-scrim-kraft-tape"] },
  { when: /\b(aisles?|parking|lanes?|hazard|safety (line|mark\w*|zone)s?|(floor|line|zone) marking|mark (a |the |our )?(floor|line)s?|5s)\b/, text: "For lines on a floor, use PVC floor marking tape. It comes in single colours and in yellow & black for hazards. Clean and dry the floor well first.", slugs: ["floor-marking-tape"] },
  { when: /\b(events?|stage|exhibition)\b/, text: "To hold down cables at events, use cloth duct tape. It tears by hand and holds on rough floors.", slugs: ["cloth-duct-tape"] },
  { when: /\b(wires?|wiring|electric\w*|cables?|taar|bijli|switch ?board)\b/, text: "To insulate and colour-code wires, use PVC electrical tape. It is flame retardant. Always switch off the supply first. For wire harnesses, we supply fleece harness tape on request.", slugs: ["pvc-insulation-tape"], special: "Fleece Harness Tape" },
  { when: /\b(without (nail|drill|screw)\w*|no (nail|drill)\w*|hooks?|shelf|shelves|hang\w*|skirting|walls?|ceiling|tiles?|deewar|diwar)\b/, text: "To fix things without nails or drilling, use Superr Bond nail-free glue on tiles, wood, metal and clean, dry walls. For smooth parts, acrylic foam tape works too. Loose paint or damp plaster must be repaired first.", slugs: ["nail-free-glue", "acrylic-foam-tape"] },
  { when: /\b(rattl\w*|vibrat\w*|dust|gaskets?|noise|draughts?)\b/, text: "To fill a small gap, keep out dust or stop rattling, use EVA gasket tape. Choose a foam a little thicker than the gap. For larger cavities, use PU foam.", slugs: ["gasket-eva-tape", "nitrile-foam-tape", "pu-foam"] },
  { when: /\b(doors?|windows?|cavit\w+|holes?|big gaps?|cracks?)\b/, text: "To fill gaps around door and window frames, use Hacker PU foam: fill about half the gap, because it expands. To stop dust and draughts where a door closes, use EVA gasket tape.", slugs: ["pu-foam", "gasket-eva-tape"] },
  { when: /\b(gaps?|rattl\w*|vibrat\w*|dust|gaskets?|sound ?proof\w*|noise|cushion between)\b/, text: "To fill a small gap, keep out dust or stop rattling, use EVA gasket tape. Choose a foam a little thicker than the gap. For larger cavities, use PU foam.", slugs: ["gasket-eva-tape", "nitrile-foam-tape", "pu-foam"] },
  { when: /\b(pallets?|palletis\w*|load (wrap|secur)\w*|wrap(ping)? (goods|machine|load|furniture))\b/, text: "To hold a pallet load together, use stretch film, for hand or machine wrapping. Cross filament tape is useful for heavy bundles.", slugs: ["stretch-film", "cross-filament-tape"] },
  { when: /\b(bundl\w*|strapp\w*|rods?|tie|tying)\b/, text: "To bundle rods, pipes and heavy goods, use cross filament tape. Its fibreglass threads run both ways, so it resists tearing.", slugs: ["cross-filament-tape", "stretch-film"] },
  { when: /\b(fragile|delicate|glassware|bottles?|crockery|breakage|break in transit|cushion\w*)\b/, text: "For fragile goods, wrap them in air bubble film with the bubbles facing the product, and use EPE foam sheets between polished or painted parts.", slugs: ["air-bubble-film", "epe-foam"] },
  { when: /\b(retail pack\w*|multipacks?|combo pack|shrink pack\w*|tray)\b/, text: "For retail packs and multipacks, use POF shrink film. It is clear, strong at the seal and supplied for food contact.", slugs: ["pof-shrink-film"] },
  { when: /\b(gifts?|decorat\w*|festiv\w*|diwali|craft|stationery|shiny|glitter)\b/, text: "For gifts and decoration, use laser tape, a holographic tape in silver, gold and other colours. For paper and craft work, double-sided tissue tape is ideal.", slugs: ["laser-tape", "double-sided-tissue-tape"] },
  { when: /\b(embroider\w*|kadhai|stitch\w*|lamination|paper|posters?|photos?|books?)\b/, text: "For embroidery, paper and foam lamination, use double-sided tissue tape. It is thin, soft and tears by hand.", slugs: ["double-sided-tissue-tape"] },
  { when: /\b(eco|environment\w*|green pack\w*|plasticfree|sustainab\w*|recycl\w*|biodegrad\w*)\b/, text: "For packaging with less plastic, use water-activated kraft tape with its plant-starch adhesive, or self-adhesive kraft paper tape for light and medium cartons.", slugs: ["water-activated-kraft-tape", "kraft-paper-tape"] },
  { when: /\b(theft|steal\w*|tamper\w*|pilfer\w*|security|chori)\b/, text: "To show tampering, use water-activated kraft tape. It bonds into the carton, so opening it tears the box. Printed BOPP tape also helps. We supply security tape on request.", slugs: ["water-activated-kraft-tape", "bopp-packaging-tape"], special: "Tamper-Evident Security Tape" },
  { when: /\b((heavy|export|bhari|strong) (weight )?(cartons?|box(es)?|goods|parcels?|pack\w*|material)|machine parts)\b/, text: "For heavy or export cartons, use cross filament tape, reinforced water-activated kraft tape, or BOPP tape from the thicker end of our 35 to 70 micron range. Test one filled carton first.", slugs: ["cross-filament-tape", "water-activated-kraft-tape", "bopp-packaging-tape"] },
  { when: /\b(hold\w*|fix\w*|secur\w*)\b.*\b(temporar\w*|short time|fridges?|refrigerators?|appliances?|shelves|drawers?)\b|\btemporar\w*\b.*\b(hold\w*|fix\w*|mount\w*)\b/, text: "To hold parts in place for a short time, use blue holding tape. It is a thin polyester tape that comes off without residue.", slugs: ["blue-holding-tape"] },
  { when: /\b(repair\w*|torn|patch|temporary)\b/, text: "For quick repairs, use cloth duct tape. It is strong, sticks to rough surfaces and tears by hand.", slugs: ["cloth-duct-tape"] },
  { when: /\b(wood\w*|plywood|ply|lakdi|mdf|laminate)\b/, text: "To bond wood, use Superr Bond nail-free glue. On smooth, sealed wood, acrylic foam tape can work too. To mask wood for painting, use masking tape.", slugs: ["nail-free-glue", "acrylic-foam-tape", "masking-tape"] },
  { when: /\b(glass|kanch|sheesha|shisha)\b/, text: "It depends on the job. To bond to glass, use acrylic foam tape (clear is available). To hold glass away from a frame, use spacer tape. To protect glass, use protection tape. To seal around it, use Glass Seal 789 silicone.", slugs: ["acrylic-foam-tape", "spacer-tape", "protection-tape", "silicone-sealant-789"] },
  { when: /\b(plastics?|polypropylene|polyethylene|acrylic sheet|rubber|powder ?coat\w*)\b/, text: "On many smooth plastics, double-sided PET or acrylic foam tape works well. Polyethylene, polypropylene, silicone and powder coating are hard to stick to, so tell us the exact material and we will suggest a grade to test.", slugs: ["double-sided-pet-tape", "acrylic-foam-tape"] },
  { when: /\b(metals?|steel|iron|loha|aluminium)\b/, text: "To bond metal, use acrylic foam tape, or red PET tape on smooth, flat parts. Wipe off all oil and dust first. To protect polished metal, use protection tape.", slugs: ["acrylic-foam-tape", "double-sided-pet-tape", "protection-tape"] },
  { when: /\b(paint\w*|polish\w*|masking work)\b/, text: "For painting, cover the edges with masking tape. For very sharp or curved edges, add PVC fine line tape.", slugs: ["masking-tape", "pvc-fine-line-tape"] },
  { when: /\b(label\w*|write on)\b/, text: "To write on a tape, use masking tape or kraft paper tape. Both take pen and marker.", slugs: ["masking-tape", "kraft-paper-tape"] },
  { when: /\b(dispatch pack\w*|cartons?|box(es)?|parcels?|packets?|courier|dabba|peti|seal(ing)? (carton|box)\w*|e ?commerce|packing|packaging)\b/, text: "For everyday cartons, BOPP tape is fast and economical. Kraft paper tape uses less plastic, and water-activated kraft tape shows if a box has been opened.", slugs: ["bopp-packaging-tape", "kraft-paper-tape", "water-activated-kraft-tape"] },
];

/** How two products differ, where the product pages do not say it themselves */
export const compare: { of: [string, string]; text: string }[] = [
  { of: ["acrylic-foam-tape", "double-sided-pet-tape"], text: "Acrylic foam tape is thicker and stronger. It fills small gaps and absorbs vibration, so it suits panels, trims and uneven parts. PET tape is thin and stable. It suits smooth, flat parts and die-cutting." },
  { of: ["acrylic-foam-tape", "double-sided-tissue-tape"], text: "Acrylic foam tape is a permanent, high-strength tape for metal, glass and panels. Tissue tape is thin and economical, for paper, embroidery and light bonding." },
  { of: ["acrylic-foam-tape", "gasket-eva-tape"], text: "Acrylic foam tape joins parts permanently. EVA foam tape is softer. It is used to seal, cushion and stop rattling." },
  { of: ["acrylic-foam-tape", "spacer-tape"], text: "Acrylic foam tape is a high-bond tape that holds parts together. Spacer tape only keeps glass at an even distance from the frame while the silicone cures." },
  { of: ["acrylic-foam-tape", "nail-free-glue"], text: "Acrylic foam tape is clean and sticks at once, and is best on smooth surfaces. Nail-free glue copes better with rough or slightly uneven ones, such as tiles and wood, but needs support until it sets." },
  { of: ["gasket-eva-tape", "spacer-tape"], text: "Both are EVA foam tapes. Gasket tape (1 to 8 mm) seals and cushions covers, doors and panels. Spacer tape (2 to 8 mm) is made for structural glazing, between the glass and the frame." },
  { of: ["gasket-eva-tape", "epe-foam"], text: "EVA gasket tape has adhesive on it and stays in place as a seal. EPE foam comes in sheets and rolls without adhesive, for wrapping and cushioning goods." },
  { of: ["bopp-packaging-tape", "cross-filament-tape"], text: "BOPP tape is the economical choice for everyday cartons. Cross filament tape has fibreglass threads, so it holds heavy cartons and bundles where BOPP tape would snap." },
  { of: ["bopp-packaging-tape", "water-activated-kraft-tape"], text: "BOPP tape is quick to use, handles moisture and costs less. Water-activated kraft tape bonds into the carton and shows tampering, so it suits export and high-value goods. It needs water or a dispenser." },
  { of: ["bopp-packaging-tape", "kraft-paper-tape"], text: "Choose BOPP tape for low cost, moisture resistance and high packing volumes. Choose kraft paper tape when you want less plastic and a natural look. Choose water-activated kraft tape when you also need a strong, tamper-evident seal." },
  { of: ["bopp-packaging-tape", "masking-tape"], text: "BOPP tape closes cartons and is meant to stay on. Masking tape is made of paper. It covers edges while you paint and then peels off." },
  { of: ["bopp-packaging-tape", "laser-tape"], text: "Laser tape is a thin holographic BOPP tape for gifts and decoration. For strength on cartons, choose standard BOPP tape." },
  { of: ["bopp-packaging-tape", "hdpe-tape"], text: "BOPP tape is for cartons. HDPE tape has high shear strength for joining HDPE and jumbo bags, where carton tape usually lifts." },
  { of: ["kraft-paper-tape", "masking-tape"], text: "Both are paper tapes. Kraft tape is strong and stays on cartons. Masking tape is thinner, stretches slightly and is made to be removed after painting." },
  { of: ["masking-tape", "brown-masking-tape"], text: "Masking tape covers edges while you paint and then peels off. Brown masking tape has a strong adhesive for packing, and seals light to medium cartons." },
  { of: ["nitrile-foam-tape", "black-neoprene-foam-tape"], text: "Both are rubber foam tapes with the same peel strength. Nitrile was tested for short-time heat of 200 to 250°C. Black neoprene suits HVAC ducts, gaskets and gap filling." },
  { of: ["masking-tape", "protection-tape"], text: "Masking tape covers edges during painting. Protection tape is a wide film that covers whole surfaces such as floors, glass and panels." },
  { of: ["aluminium-foil-tape", "cloth-duct-tape"], text: "Foil tape seals duct and insulation joints for the long term and blocks moisture. Cloth duct tape is for wrapping, holding and repairs." },
  { of: ["aluminium-foil-tape", "nitrile-foam-tape"], text: "Foil tape seals the joints of insulation and blocks vapour. Nitrile foam tape is the insulation itself, for pipe joints, valves and flanges." },
  { of: ["silicone-sealant-789", "nail-free-glue"], text: "Glass Seal 789 is a flexible silicone that seals joints against weather. Nail-free glue is an adhesive that holds panels, tiles and mouldings in place." },
  { of: ["silicone-sealant-789", "pu-foam"], text: "Silicone seals narrow joints and stays flexible. PU foam expands to fill large gaps and cavities, and also insulates." },
  { of: ["nail-free-glue", "pu-foam"], text: "Nail-free glue bonds panels, tiles and mouldings. PU foam fills and insulates gaps, for example around door frames." },
];

/** "Help me choose": each answer leads to another question or to products */
export type Choice = { label: string; to?: string; text?: string; slugs?: string[]; special?: string };
export const chooser: Record<string, { ask: string; options: Choice[] }> = {
  start: {
    ask: "What do you want to do?",
    options: [
      { label: "Close cartons", to: "cartons" },
      { label: "Stick two things together", to: "bond" },
      { label: "Paint or protect a surface", to: "paint" },
      { label: "Seal ducts or pipes", to: "hvac" },
      { label: "Fill or seal a gap", to: "gap" },
      { label: "Wrap or cushion goods", to: "wrap" },
      { label: "Mark a floor", text: "Use PVC floor marking tape, in single colours or in yellow & black for hazards.", slugs: ["floor-marking-tape"] },
      { label: "Insulate wires", text: "Use PVC electrical tape. It is flame retardant and comes in colours for phase marking.", slugs: ["pvc-insulation-tape"] },
    ],
  },
  cartons: {
    ask: "What kind of cartons do you pack?",
    options: [
      { label: "Light or medium", text: "BOPP tape of about 40 micron is a good starting point. Kraft paper tape is the choice if you want less plastic.", slugs: ["bopp-packaging-tape", "kraft-paper-tape"] },
      { label: "Heavy or export", text: "Use cross filament tape, reinforced water-activated kraft tape, or a thicker BOPP tape. Test one filled carton first.", slugs: ["cross-filament-tape", "water-activated-kraft-tape", "bopp-packaging-tape"] },
      { label: "With our logo", text: "We print BOPP tape in up to 3 colours, and water-activated kraft tape can be printed too.", slugs: ["bopp-packaging-tape", "water-activated-kraft-tape"] },
      { label: "Must show tampering", text: "Water-activated kraft tape bonds into the carton, so opening it tears the box.", slugs: ["water-activated-kraft-tape"], special: "Tamper-Evident Security Tape" },
      { label: "HDPE or jumbo bags", text: "Use HDPE tape. It has high shear strength for joining HDPE and FIBC bags.", slugs: ["hdpe-tape"] },
    ],
  },
  bond: {
    ask: "What are you sticking?",
    options: [
      { label: "Metal, glass or signs", text: "Acrylic foam tape gives the strongest bond in our range. On smooth, flat parts, red PET tape works too.", slugs: ["acrylic-foam-tape", "double-sided-pet-tape"] },
      { label: "Paper, fabric or foam", text: "Double-sided tissue tape is thin, soft and economical.", slugs: ["double-sided-tissue-tape"] },
      { label: "Panels, tiles or wood", text: "Superr Bond nail-free glue holds panels, tiles, wood and mirrors without drilling.", slugs: ["nail-free-glue", "acrylic-foam-tape"] },
      { label: "Uneven surfaces", text: "You need foam to fill the gap: acrylic foam tape for strength, EVA foam tape for sealing and cushioning.", slugs: ["acrylic-foam-tape", "gasket-eva-tape"] },
    ],
  },
  paint: {
    ask: "Which job is it?",
    options: [
      { label: "Wall painting", text: "Use masking tape. Remove it soon after painting so that it leaves no marks.", slugs: ["masking-tape"] },
      { label: "Vehicles or curved lines", text: "Use PVC fine line tape for the edge and masking tape for the larger area.", slugs: ["pvc-fine-line-tape", "masking-tape"], special: "High-Temperature Masking Tape" },
      { label: "Protect floors, glass or panels", text: "Use protection tape. Tell us the surface, so that we suggest the right tack.", slugs: ["protection-tape"] },
    ],
  },
  hvac: {
    ask: "What are you sealing?",
    options: [
      { label: "Duct or foil insulation joints", text: "Use aluminium foil tape, or FSK tape if the insulation has an FSK facing.", slugs: ["aluminium-foil-tape", "foil-scrim-kraft-tape"] },
      { label: "Cold pipes and valves", text: "Use nitrile foam tape. Leave no gaps, so that no water forms on the pipe.", slugs: ["nitrile-foam-tape"] },
      { label: "Wrapping and holding", text: "Use cloth duct tape. It is strong and tears by hand.", slugs: ["cloth-duct-tape"] },
    ],
  },
  gap: {
    ask: "Where is the gap?",
    options: [
      { label: "Covers, doors or panels", text: "Use EVA gasket tape, a little thicker than the gap.", slugs: ["gasket-eva-tape"] },
      { label: "Around door or window frames", text: "Use Hacker PU foam. Fill about half the gap, because it expands.", slugs: ["pu-foam"] },
      { label: "Glass or facade joints", text: "Spacer tape sets the gap, and Glass Seal 789 silicone weather-seals the joint.", slugs: ["spacer-tape", "silicone-sealant-789"] },
    ],
  },
  wrap: {
    ask: "What are you packing?",
    options: [
      { label: "Pallets", text: "Use stretch film, for hand or machine wrapping.", slugs: ["stretch-film"] },
      { label: "Fragile goods", text: "Use air bubble film, and EPE foam sheets between polished parts.", slugs: ["air-bubble-film", "epe-foam"] },
      { label: "Electronics", text: "Choose anti-static bubble film or EPE foam, and CPE bags against dust.", slugs: ["air-bubble-film", "epe-foam", "pe-bags"] },
      { label: "Retail or food packs", text: "Use POF shrink film. It is clear and supplied for food contact.", slugs: ["pof-shrink-film"] },
    ],
  },
};

/** How the assistant asks for the size: [question, example]. Anything not listed gets the general question. */
export const sizeQuestion: Record<string, [ask: string, example: string]> = {
  "bopp-packaging-tape": ["Which size do you need? Width, length, micron and colour help us most.", "48 mm × 65 m, 40 micron, brown"],
  "kraft-paper-tape": ["Which width and length do you need?", "48 mm × 50 m"],
  "cross-filament-tape": ["Which width and length do you need?", "24 mm × 50 m"],
  "water-activated-kraft-tape": ["Which width and length do you need, plain or reinforced?", "70 mm wide, reinforced"],
  "laser-tape": ["Which width, length and colour do you need?", "48 mm wide, silver"],
  "hdpe-tape": ["Which width, length and colour do you need?", "48 mm wide, blue"],
  "brown-masking-tape": ["Which width and how many rolls do you need? Standard widths are 48 mm and 72 mm, 50 m long.", "48 mm × 50 m"],
  "masking-tape": ["Which width and length do you need? Our standard rolls are 20 to 45 m.", "24 mm × 20 m"],
  "acrylic-foam-tape": ["Which thickness, width and colour do you need? We have 0.25 to 2 mm, in clear, white and grey.", "1 mm thick, 12 mm wide, grey"],
  "protection-tape": ["Which size and colour do you need? Our standard size is 2 ft × 100 ft.", "2 ft × 100 ft, blue"],
  "spacer-tape": ["Which thickness and width do you need? We have 2 to 8 mm.", "6 mm thick, 12 mm wide"],
  "pvc-fine-line-tape": ["Which width do you need, in green or blue?", "12 mm wide, blue"],
  "floor-marking-tape": ["Which width and colour do you need?", "48 mm wide, yellow & black"],
  "drywall-tape": ["How many rolls or metres do you need, and in which width? Our standard width is 50 mm.", "50 mm wide, 90 m rolls"],
  "aluminium-foil-tape": ["Which width and foil thickness do you need? We have 25 to 50 micron.", "48 mm wide, 40 micron"],
  "foil-scrim-kraft-tape": ["Which width and length do you need?", "72 mm × 50 m"],
  "nitrile-foam-tape": ["Which thickness and width do you need? We have 3 to 13 mm.", "3 mm thick, 50 mm wide"],
  "black-neoprene-foam-tape": ["Which width and length do you need? Our tested size is 6 mm thick, 15 mm wide and 5 m long.", "6 mm thick, 15 mm wide"],
  "white-eva-foam-tape": ["Which width and quantity do you need? This foam is 6 mm thick.", "6 mm thick, 24 mm wide"],
  "deer-foam-tape": ["Which width and quantity do you need? This foam is 2 mm thick.", "2 mm thick, 24 mm wide"],
  "gasket-eva-tape": ["Which thickness, width and colour do you need? We have 1 to 8 mm, up to 1500 mm wide, in black and white.", "3 mm thick, 24 mm wide, black"],
  "cloth-duct-tape": ["Which width, length and colour do you need?", "48 mm wide, silver"],
  "double-sided-pet-tape": ["Which thickness and width do you need? We have 125 to 205 micron.", "205 micron, 12 mm wide"],
  "double-sided-tissue-tape": ["Which width do you need, in hot melt or solvent?", "12 mm wide, hot melt"],
  "pvc-insulation-tape": ["Which width and colours do you need?", "18 mm wide, black and red"],
  "kapton-tape": ["Which width do you need? Our standard roll is 33 m long.", "12 mm × 33 m"],
  "blue-holding-tape": ["Which width and roll length do you need, and what will it hold?", "24 mm × 50 m"],
  "silicone-sealant-789": ["What will you seal with it?", "facade joints"],
  "nail-free-glue": ["What will you fix with it?", "ACP sheets on a metal frame"],
  "pu-foam": ["What will you use it for? Our can is 750 ml.", "door frames"],
  "tape-dispenser": ["What tape width will you use in the dispenser?", "70 mm"],
  "stretch-film": ["Do you need it for hand or machine wrapping, and in which width?", "hand grade, 500 mm wide"],
  "pof-shrink-film": ["Which width and thickness do you need, or what will you pack?", "400 mm wide, for gift boxes"],
  "air-bubble-film": ["Do you need rolls, pouches or cut pieces, and in which size?", "rolls, 1 m wide"],
  "epe-foam": ["Do you need sheets or rolls, and in which thickness and size?", "sheets, 10 mm thick"],
  "pe-bags": ["Which size and thickness do you need? Width × length is enough to start.", "10 × 12 inch, 50 micron"],
};
