/**
 * "How to choose" text and buyer questions for each product page (/products/[slug]).
 * Written for buyers first: it also helps Google understand what each page is about.
 *
 * Product figures here must match lib/productDetails.ts and lib/testReports.ts.
 * Do not add prices, delivery times, certificates or minimum quantities unless Selmex has confirmed them.
 *
 *  about → short paragraphs
 *  faqs  → [question, answer]
 */
export type Faq = [question: string, answer: string];
export type BuyerInfo = { about: string[]; faqs: Faq[] };

export const buyerInfo: Record<string, BuyerInfo> = {
  "bopp-packaging-tape": {
    about: [
      "BOPP tape is the everyday carton sealing tape, also called packing tape, brown tape, transparent tape or self-adhesive tape. A stretched polypropylene film carries the adhesive, which makes it strong for its thickness and economical per carton.",
      "Choose the thickness by carton weight. Around 40 micron suits light and medium cartons. Heavy, overfilled or export cartons need a thicker tape. Water-based acrylic adhesive ages well and stays clear in storage, while hot melt grips faster on rough or recycled cartons and on quick packing lines.",
    ],
    faqs: [
      ["Which micron of BOPP tape is best for carton sealing?", "About 40 micron is a common choice for light and medium cartons. For heavy or export cartons, go higher in our 35 to 70 micron range. Tell us the carton weight and we will suggest a thickness."],
      ["What is the difference between acrylic and hot melt BOPP tape?", "Water-based acrylic resists yellowing and suits storage and general packing. Hot melt has a stronger first grip, so it holds better on recycled cartons and on fast or automatic lines."],
      ["Can you print our logo on BOPP tape?", "Yes. We print logos, text and warning messages in up to 3 colours on transparent, brown, white or coloured film."],
      ["What roll sizes are available?", "Our 40 micron tape is made in any width up to 1300 mm. The standard length is 65 m, with 650 m and 1000 m rolls for automatic machines. Jumbo rolls are available for converters."],
    ],
  },
  "kraft-paper-tape": {
    about: [
      "Kraft paper tape is a self-adhesive brown paper tape. It needs no water or dispenser machine: you apply it from the roll like a plastic tape, and it tears cleanly by hand.",
      "Buyers choose it when they want less plastic in their packaging, or a tape that blends in with a brown carton. The adhesive decides where it works best: hot melt for quick grip, rubber for rough surfaces and acrylic for longer storage.",
    ],
    faqs: [
      ["Is kraft paper tape strong enough for cartons?", "Yes, for light and medium cartons. Our 80 gsm kraft tape has a minimum tensile strength of 13 kgf per 25 mm. For heavy or high-value cartons, water-activated reinforced kraft tape is stronger."],
      ["What is the difference between kraft paper tape and water-activated tape?", "Kraft paper tape is already sticky and is used straight from the roll. Water-activated tape has a dry starch adhesive that bonds into the carton when wetted, so it shows clearly if someone opens the box."],
      ["Can I write on kraft paper tape?", "Yes. The paper surface takes pen and marker well, which helps when labelling cartons by hand."],
      ["Do you supply jumbo rolls?", "Yes, both cut rolls and jumbo rolls are available. Share the width and length you need."],
    ],
  },
  "cross-filament-tape": {
    about: [
      "Cross filament tape has fibreglass threads running in both directions inside the tape. The threads carry the load, so it resists tearing and splitting far better than plain film tape.",
      "Use it where ordinary packing tape would snap: bundling metal rods and pipes, holding appliance doors and drawers in transit, closing heavy cartons and securing palletised goods.",
    ],
    faqs: [
      ["What is the difference between mono and cross filament tape?", "Mono filament tape has threads along its length only, so it is strong in one direction. Cross filament tape has threads both ways, which makes it harder to split when the edge is damaged."],
      ["What is cross filament tape used for?", "Heavy cartons, metal and wood packing, furniture, white goods, bundling and palletising."],
      ["How thick is Selmex cross filament tape?", "160 micron in our standard range, with a high-tensile, tear-resistant fibreglass backing."],
      ["Can it replace strapping?", "For many light and medium bundles, yes. For very heavy loads or sharp edges, test it first or use it together with strapping."],
    ],
  },
  "water-activated-kraft-tape": {
    about: [
      "Water-activated tape, also called gummed paper tape or WAT, has a plant-starch adhesive that stays dry until it is wetted. Once wet, it soaks into the carton and becomes part of it.",
      "That bond makes it a tamper-evident seal: the tape cannot be peeled off and put back without tearing the box. It suits e-commerce, export and high-value goods, and the paper backing keeps the carton free of plastic tape.",
    ],
    faqs: [
      ["How do you apply water-activated tape?", "Wet the adhesive side evenly and press the tape onto a clean carton. A dispenser with a brush and water tank gives an even result and cuts each strip to length."],
      ["Why is water-activated tape tamper evident?", "The adhesive bonds into the carton fibres. Anyone who removes it tears the surface of the box, so opening cannot be hidden."],
      ["What does reinforced mean?", "Reinforced tape has threads inside the paper. It is made for heavier cartons and longer journeys. Plain tape is enough for lighter boxes."],
      ["Can water-activated tape be printed?", "Yes. It can carry your logo, text or handling message, and we make printed versions to order."],
    ],
  },
  "laser-tape": {
    about: [
      "Laser tape is a holographic BOPP tape that reflects light in rainbow patterns. It works as a decorative tape and still closes a light carton.",
      "It is popular for gift packing, festive packaging, stationery, craft and retail display. For heavy cartons, use a standard packaging tape for strength and add laser tape for the finish.",
    ],
    faqs: [
      ["What is laser tape?", "A thin holographic BOPP film coated with adhesive. Ours is 39 micron with a water-based acrylic adhesive."],
      ["Which colours are available?", "Silver, gold and other colours. Tell us the shade you need and the quantity."],
      ["Can laser tape seal cartons?", "Yes, for light cartons and gift boxes. Use our BOPP packaging or cross filament tape for heavier cartons."],
      ["Where is laser tape used?", "Gift wrapping, festive packaging, decoration, stationery and craft."],
    ],
  },
  "hdpe-tape": {
    about: [
      "HDPE tape is made for joining and closing woven and HDPE bags, including FIBC or jumbo bags. These surfaces are hard to stick to and carry a constant load, so the tape needs high shear strength, which means it does not creep or slide under weight.",
      "Ordinary carton tape usually lifts from woven bags. If your joint carries weight, choose a high-shear tape and test it on your own bag material first.",
    ],
    faqs: [
      ["What is HDPE tape used for?", "Joining HDPE bags, FIBC and jumbo bag jointing, and heavy carton sealing."],
      ["What does high shear mean?", "Shear is a sliding load. A high-shear tape keeps its position when a weight pulls along the joint for a long time."],
      ["Which colours do you supply?", "Blue, white, red and green."],
      ["How should the surface be prepared?", "Wipe off dust, oil and moisture, press the tape down firmly along its full length, and let the joint rest before loading it."],
    ],
  },
  "tape-dispenser": {
    about: [
      "A water-activated tape dispenser wets, feeds and cuts gummed kraft tape in one movement. Even wetting matters: too little water gives a weak bond, and too much washes the adhesive away.",
      "Our dispenser has a light but heavy-duty PP body, a steel blade, and a built-in brush with a water tank, so it can move between packing tables.",
    ],
    faqs: [
      ["Which tape works with this dispenser?", "It is made for Selmex water-activated kraft tape. Self-adhesive tapes such as BOPP need a different dispenser."],
      ["Do I need a dispenser for water-activated tape?", "You can wet the tape by hand for a few cartons. For regular packing, a dispenser is faster and gives a more even bond."],
      ["How do I look after it?", "Empty the tank at the end of the day, rinse the brush, and wipe adhesive off the blade so cuts stay clean."],
      ["Can I order tape and dispenser together?", "Yes. Send one enquiry with the tape size and quantity and the number of packing tables."],
    ],
  },
  "masking-tape": {
    about: [
      "Masking tape is a crepe paper tape that covers edges while you paint and then peels away. The crepe paper stretches slightly, so it follows corners and tears by hand. It is also called painter's tape or paper tape.",
      "Match the grade to the job. General-purpose tape suits wall painting, labelling and light bundling. Work that goes into an oven needs a tape rated for that heat and time. Remove the tape as soon as the job allows: long exposure to sun and heat makes residue more likely.",
    ],
    faqs: [
      ["What temperature can masking tape take?", "It depends on the grade. Our standard range is rated 80°C for 30 minutes, and the general purpose grade RA703 is rated 60°C. For hotter paint baking, ask for a high-temperature grade."],
      ["How do I stop masking tape leaving residue?", "Use it on a clean, dry surface, choose the right grade, remove it soon after the work is done, and pull it back slowly at an angle."],
      ["Which widths and lengths are available?", "Rolls of 20 to 45 m in our standard range, cut to the width you need. Jumbo rolls are 1250 mm or 1550 mm wide."],
      ["What is the difference between masking tape and fine line tape?", "Masking tape is paper and suits general masking. PVC fine line tape is a thin film that gives a sharper paint edge and follows tight curves."],
    ],
  },
  "acrylic-foam-tape": {
    about: [
      "Acrylic foam tape is a double-sided, extra-high-bond tape. It can replace screws, rivets or welds in many jobs. The foam core spreads the load, absorbs vibration and allows for small movements between materials that expand differently.",
      "The bond builds over time, so surface cleaning, pressure and waiting time matter as much as the tape. Use thinner tape for smooth, flat parts and thicker tape for uneven surfaces or larger panels.",
    ],
    faqs: [
      ["Can acrylic foam tape replace screws?", "In many jobs, yes: trims, nameplates, signs and panels are commonly bonded this way. For structural or safety-critical parts, have the joint designed and tested by your engineer."],
      ["Which thickness should I choose?", "Our range is 0.25 to 2 mm. Smooth, flat parts can use thin tape. Uneven surfaces and larger panels need a thicker foam to fill the gap."],
      ["How do I get the strongest bond?", "Clean both surfaces, dry them fully, press firmly along the whole joint, and avoid loading it straight away. The bond keeps building during the first hours and days."],
      ["When should I use clear, white or grey?", "Clear tape is chosen for glass and see-through parts, while white and grey are used where the tape edge should blend in."],
    ],
  },
  "protection-tape": {
    about: [
      "Surface protection tape is a polyethylene film with a light adhesive. It keeps new floors, carpets, glass and panels free from scratches, dust and paint during handling and site work, then peels away.",
      "The right tack is the key choice. Smooth glass and polished metal need a low tack, while textured surfaces and carpets need more. Always test on a small area, and do not leave the film on longer than the job needs, especially in sunlight.",
    ],
    faqs: [
      ["Which surfaces can it protect?", "Floors, carpets, glass, windows, aluminium sections and ACP panels. Tell us the surface so we can suggest the right tack."],
      ["Will it leave glue behind?", "It is made to peel off. Residue is more likely after long exposure to sun and heat, so test first and remove it as soon as the work is finished."],
      ["What size does it come in?", "The standard size is 2 ft × 100 ft, in white, blue and black & white."],
      ["Can protection tape be printed?", "Yes, printing is available on request, for example your brand or handling instructions."],
    ],
  },
  "spacer-tape": {
    about: [
      "Spacer tape is a double-sided EVA foam tape used in structural glazing. We manufacture it in Bahadurgarh. It sits between the glass and the aluminium frame, keeps the gap even and holds the glass in position while the silicone sealant cures.",
      "Choose the thickness from the joint size in your facade drawings. The tape sets the depth of the sealant joint, so its thickness must match the design. The structural load is carried by the silicone, not by the spacer.",
    ],
    faqs: [
      ["What does spacer tape do in structural glazing?", "It keeps a uniform gap between the glass and the frame, and supports the glass while the silicone sealant cures."],
      ["Which thickness do I need?", "Follow the joint size given by your facade designer. Our standard range is 2 to 8 mm. Other sizes can be discussed."],
      ["Does spacer tape carry the weight of the glass?", "No. The structural silicone and the frame system carry the load. The tape is a spacer and a temporary support."],
      ["What is the tape made of?", "EVA foam with a solvent acrylic adhesive and a blue film liner."],
    ],
  },
  "pvc-fine-line-tape": {
    about: [
      "PVC fine line tape is a thin film tape for sharp paint edges. The film stretches, so it follows curves that a paper tape would crease on, and paint does not soak under a smooth film edge as easily.",
      "It is used for two-tone painting, stripes and detailed masking, often with paper masking tape covering the larger area next to it.",
    ],
    faqs: [
      ["Why use fine line tape instead of masking tape?", "The smooth film gives a sharper paint line and bends around curves. Paper masking tape is better for covering straight edges and large areas at lower cost."],
      ["Can it be used in a paint oven?", "Our standard range is rated 163°C for 60 minutes. Heat rating changes with the grade, so share your oven temperature and time."],
      ["Which thickness is available?", "120 and 150 micron in the standard range."],
      ["Is it suitable for outdoor use?", "It is best used indoors and removed after painting. Sunlight can make residue more likely."],
    ],
  },
  "floor-marking-tape": {
    about: [
      "PVC floor marking tape makes clear lines on factory and warehouse floors without paint. There is no drying time, and a damaged section can be replaced on its own.",
      "Good results come from a clean floor. Remove dust, oil and old paint, let the floor dry, press the tape down firmly and keep heavy traffic off it at first. Dragging pallets shortens the life of any floor tape.",
    ],
    faqs: [
      ["What do the colours mean?", "Many sites use yellow for aisles, and yellow & black for hazards. Colour codes differ between companies, so follow your own site safety rules."],
      ["Can forklifts drive over it?", "PVC tape handles normal traffic, but tight turns and dragged pallets wear it faster. Test a short length on your busiest route first."],
      ["How should the floor be prepared?", "Sweep, remove oil and grease, let it dry fully, then press the tape down along its full length."],
      ["Which thicknesses do you offer?", "130 to 170 micron, in single colours and in yellow & black."],
    ],
  },
  "drywall-tape": {
    about: [
      "Drywall tape covers the joint between two gypsum boards before the joint compound goes on. It holds the compound together over the gap, so the finished wall is less likely to show a crack along the joint.",
      "The tape is self-adhesive, so it goes straight on the board without a first layer of compound. The board must be clean, dry and free of dust. Press the tape down along its full length, then cover it with compound.",
    ],
    faqs: [
      ["What is drywall tape used for?", "It seals the joints between gypsum boards and reinforces the seams, which helps to prevent cracks and lifting."],
      ["What is the difference between paper and mesh drywall tape?", "Fibreglass mesh lets the joint compound pass through the tape. Paper tape is smoother and folds neatly into inside corners. Tell us your job and we will suggest one."],
      ["Which size of drywall tape do you supply?", "The width is 50 mm (2 inch), with roll lengths from 90 to 150 m."],
      ["At what temperature should drywall tape be applied?", "Apply it at +10 to +40°C on a clean, dry surface. The full bond strength develops in 24 to 48 hours."],
    ],
  },
  "aluminium-foil-tape": {
    about: [
      "Aluminium foil tape seals the joints of insulation and ductwork. The metal foil blocks moisture and vapour and reflects heat, which ordinary plastic tape cannot do.",
      "Foil thickness is given in micron. Thicker foil is harder to tear and better for rough handling. Thinner foil folds more easily around corners. Clean, dry surfaces and firm pressure with a squeegee make the seal last.",
    ],
    faqs: [
      ["What is aluminium foil tape used for?", "Sealing insulation joints and duct seams, forming a moisture and vapour barrier, and reflecting heat."],
      ["Which foil thickness should I choose?", "Our range is 25 to 50 micron. Choose thicker foil for ducts that get handled a lot, and thinner foil where the tape must fold around tight shapes."],
      ["What is the difference between foil tape and FSK tape?", "Foil tape is plain aluminium. FSK tape has foil, a reinforcing scrim and kraft paper together, so it resists tearing and matches FSK-faced insulation."],
      ["Is it fire rated?", "Do not assume so. If your project needs a fire rating, tell us the standard in your specification before ordering, so it can be checked."],
    ],
  },
  "foil-scrim-kraft-tape": {
    about: [
      "FSK stands for foil, scrim and kraft. Aluminium foil gives the vapour barrier, a reinforcing mesh stops tears from spreading, and kraft paper gives body.",
      "It is the natural match for insulation boards and blankets that already have an FSK facing: the joint looks the same and has a similar strength to the surface around it.",
    ],
    faqs: [
      ["What does FSK tape mean?", "Foil-Scrim-Kraft: aluminium foil, a reinforcing scrim and kraft paper laminated together and coated with adhesive."],
      ["Where is FSK tape used?", "For sealing joints in foil-faced insulation, vapour-tight jacketing, and HVAC and pipe insulation."],
      ["How thick is it?", "165 micron in total in our standard range."],
      ["Which adhesive should I choose?", "Both hot melt and solvent adhesives are available. Tell us the working temperature and the surface, and we will suggest one."],
    ],
  },
  "nitrile-foam-tape": {
    about: [
      "Nitrile foam tape is a soft, closed-cell rubber foam with adhesive on it. It insulates the places where sheets and tubes cannot reach: pipe joints, valves, brackets and duct flanges.",
      "On cold pipes and ducts, its main job is to keep warm, humid air away from the cold metal so that water does not form on it. Leave no gaps: one open joint is enough for condensation to start.",
    ],
    faqs: [
      ["What is nitrile foam tape used for?", "HVAC ducting, pipe joints, valves, and reducing vibration and condensation."],
      ["How do I choose the thickness?", "Our range is 3 to 13 mm. Thicker foam insulates better. On chilled lines, match the insulation thickness in your HVAC specification."],
      ["Is nitrile foam better than EVA foam?", "For cold pipes and ducts, nitrile foam is usually preferred because it is flexible and handles condensation well. EVA foam suits general gaskets and cushioning."],
      ["How should it be applied?", "Clean and dry the surface, wrap without stretching the tape, overlap or butt the edges tightly, and press down firmly."],
    ],
  },
  "gasket-eva-tape": {
    about: [
      "EVA foam tape, also called gasket tape or foam gasket tape, is a cushioning and sealing tape that we manufacture in Bahadurgarh. It fills the gap between two parts, keeps out dust and stops rattling. It is used in doors, panels, enclosures, appliances and packaging.",
      "Pick a foam slightly thicker than the gap, so that it is compressed when the parts close. Too thin leaves a leak, and too thick can stop the cover from closing. Our EVA tape has a premium-quality hot melt adhesive for a strong first grip.",
    ],
    faqs: [
      ["Which thickness of EVA tape do I need?", "Measure the gap and choose a foam a little thicker, so it compresses when closed. Our range is 1 to 8 mm."],
      ["Which widths can you supply?", "From 6 mm to 1500 mm, cut to your requirement."],
      ["Is EVA foam tape waterproof?", "It helps to keep out dust and splashes when it is properly compressed. For standing water or a rated enclosure, test the full assembly."],
      ["Are you a manufacturer of EVA foam tape?", "Yes. Selmex manufactures EVA foam tape at its own plant in Bahadurgarh, Haryana, and supplies it in black and white across India."],
    ],
  },
  "cloth-duct-tape": {
    about: [
      "Cloth duct tape combines a woven cloth with a polyethylene top layer. It is strong along its length, tears straight by hand and sticks to rough surfaces.",
      "Mesh is the thread count of the cloth, and a higher mesh usually means a stronger tape. Choose a higher mesh for pipe wrapping and heavy bundles, and a lower one for general repairs.",
    ],
    faqs: [
      ["What does mesh mean in duct tape?", "It is the number of threads in the cloth. A higher mesh generally gives higher strength. Our range is 27 to 70 mesh."],
      ["What is cloth duct tape used for?", "Pipe wrapping, heavy-duty packaging, repairs, bundling, and fixing cables at events."],
      ["Is duct tape right for sealing HVAC ducts?", "For long-term sealing of duct joints, aluminium foil or FSK tape is usually the better choice. Cloth tape suits wrapping, holding and repairs."],
      ["Which colours do you supply?", "Silver and other colours. Tell us the shade and width you need."],
    ],
  },
  "double-sided-pet-tape": {
    about: [
      "Double-sided PET tape has a thin polyester film in the middle with adhesive on both sides. The film keeps it stable, so it can be die-cut cleanly and does not stretch while you apply it. It is often called red polyester tape because of its red liner.",
      "It holds more firmly than tissue tape and suits smooth surfaces: metal, glass, many plastics and coated parts. For uneven surfaces, a foam tape fills the gap better.",
    ],
    faqs: [
      ["What is red polyester tape used for?", "Mounting gaskets, nameplates and labels, fixing components, and joining flex and banners."],
      ["What is the difference between PET tape and tissue tape?", "PET tape has a film carrier, so it is stronger, more stable and easier to die-cut. Tissue tape is thinner, softer and more economical for general bonding."],
      ["Which thickness is available?", "125 to 205 micron in our standard range, with a solvent acrylic adhesive."],
      ["Can it be cut to shape?", "Yes, the polyester film makes it suitable for die-cutting. Share the size or drawing with your enquiry."],
    ],
  },
  "double-sided-tissue-tape": {
    about: [
      "Double-sided tissue tape has a very thin tissue carrier with adhesive on both sides. It tears by hand, follows curves and is economical, so it is used in large volumes.",
      "The adhesive decides the job. Hot melt has a high first grip for paper, embroidery and general work. Solvent grades handle heat and long-term holding better, for example on nameplates and in foam lamination.",
    ],
    faqs: [
      ["Hot melt or solvent tissue tape: which should I choose?", "Choose hot melt for quick grip on paper, fabric and general jobs. Choose solvent for warmer conditions and longer holding."],
      ["Where is tissue tape used?", "Embroidery, nameplates, foam lamination, and paper and craft bonding."],
      ["Do you supply jumbo rolls for converters?", "Yes, we supply both cut rolls and jumbo rolls."],
      ["Which thickness is available?", "60 to 100 micron in our standard range."],
    ],
  },
  "pvc-insulation-tape": {
    about: [
      "PVC electrical tape insulates and protects wire joints. The film stretches and pulls back, so it wraps tightly around uneven shapes, and the colours help to identify phases and circuits.",
      "Wrap in half-overlapped layers with slight tension, and finish the last turn without stretching so that the end does not lift. Always switch off the supply first and follow your electrical safety rules.",
    ],
    faqs: [
      ["What voltage can this tape withstand?", "Our tape withstands up to 6500 V AC. This is a test value of the tape, not a permission to use it on high-voltage lines. Follow the rules for your installation."],
      ["What temperature is it made for?", "Up to 70°C."],
      ["Is it flame retardant?", "Yes, it is made from flame-retardant PVC."],
      ["Which colours are available?", "It comes in fade-resistant colours for phase marking and colour coding. Send us the list of colours you need."],
    ],
  },
  "kapton-tape": {
    about: [
      "Kapton tape is a thin, amber-coloured polyimide film tape. It stays stable in heat that would melt or shrink an ordinary plastic tape, and it insulates electrically.",
      "The silicone adhesive is what lets it come off without residue after a hot process. Tell us the temperature, how long the part stays hot and the width you need, and test the tape on your own part before regular use.",
    ],
    faqs: [
      ["What temperature can Kapton tape take?", "Our Kapton tape is rated 260°C. How long it stays hot also matters, so share your temperature and time with us."],
      ["Is Kapton tape the same as polyimide tape?", "Yes, in everyday use. Polyimide is the film material, and Kapton is the name most buyers know it by."],
      ["Can Kapton tape be used for soldering?", "Yes. It is used to mask the gold fingers of circuit boards during wave soldering, and it leaves no residue after removal."],
      ["How thick is Kapton tape?", "The polyimide film is 0.025 mm, and the total thickness with adhesive is 0.055 mm. The standard roll is 33 m long."],
    ],
  },
  "blue-holding-tape": {
    about: [
      "Blue holding tape keeps loose parts in place while a product is assembled, packed or moved. When the job is done, it peels off without leaving glue behind.",
      "The backing is a thin polyester film, which is strong for its thickness and does not stretch easily. Try the tape on your own surface first, and check that it comes off clean after the time you need.",
    ],
    faqs: [
      ["What is blue holding tape used for?", "It holds parts in place for a short time in electrical, electronic, automotive and home appliance work. It is also used to mask and protect surfaces during assembly and shipping."],
      ["Does it leave residue?", "It is made to come off without residue. Surfaces differ, so test it on your own part first."],
      ["How much heat can blue holding tape take?", "The typical values are 150°C for 15 minutes, and 80°C for up to 90 days."],
      ["Which sizes can I order?", "Jumbo rolls or cut rolls, in the size you need. Send us the width, length and quantity."],
    ],
  },
  "brown-masking-tape": {
    about: [
      "Brown masking tape is a paper tape for packing. It has a stronger job than ordinary masking tape: it stays on the carton, instead of being peeled off after painting.",
      "Use it on light to medium weight cartons, for splicing boards, or where you want to use less plastic tape. For heavy or export cartons, choose cross filament or water-activated kraft tape.",
    ],
    faqs: [
      ["What is brown masking tape used for?", "Sealing light to medium weight cartons, splicing in board manufacturing, and e-commerce packing in place of plastic tape."],
      ["Can I use it for painting?", "For painting, choose our standard masking tape or PVC fine line tape. The brown tape has a strong adhesive and is made for packing."],
      ["Which sizes are available?", "The standard widths are 48 mm and 72 mm, and the roll is 50 m long. Tell us if you need another size."],
      ["How thick is it?", "The total thickness is 0.130 mm, with adhesion to steel of at least 600 g/25 mm."],
    ],
  },
  "black-neoprene-foam-tape": {
    about: [
      "Black neoprene foam tape is a rubber foam tape with adhesive on it. It seals the joints of ducts, covers and panels, and cushions parts that touch each other.",
      "Measure the gap before you order. The foam should be a little thicker than the gap, so that it is pressed when the parts close. Apply it on a clean, dry surface, without stretching it.",
    ],
    faqs: [
      ["What is neoprene foam tape used for?", "HVAC duct sealing and insulation, gaskets, cushioning and gap filling."],
      ["What is the difference between neoprene and nitrile foam tape?", "Both are rubber foam tapes with the same peel strength in our reports. Our nitrile tape was also tested for short-time heat of 200 to 250°C."],
      ["Which size do you supply?", "Our tested size is 6 mm thick, 15 mm wide and 5 m long. Send us your size if you need another one."],
      ["Can I see a test report?", "Yes. Use the Test report button on this page to view it or download the PDF."],
    ],
  },
  "white-eva-foam-tape": {
    about: [
      "White EVA foam tape is the 6 mm foam in our EVA range. The thicker foam fills larger gaps and gives more cushioning than thin foam tape, and white is less visible on light-coloured parts.",
      "The foam should be slightly thicker than the gap, so that it is pressed when the parts close. If your gap is smaller, choose a thinner foam from our Gasket / EVA tape range.",
    ],
    faqs: [
      ["What is white EVA foam tape used for?", "Gasketing, sealing, cushioning and filling larger gaps."],
      ["Which widths can you supply?", "The width is cut to your requirement. Tell us the width and the quantity."],
      ["Do you have other thicknesses?", "Yes. Our Gasket / EVA tape range is 1 to 8 mm, in white and black."],
      ["How much heat can it take?", "It is suitable up to 50 to 60°C. For more heat, tell us the temperature and we will suggest another tape."],
    ],
  },
  "deer-foam-tape": {
    about: [
      "Deer foam tape is a thin white EVA foam tape with a yellow release liner. The foam follows uneven surfaces, so it holds and cushions small parts well.",
      "It is 2 mm thick. For larger gaps, choose a thicker foam such as our 6 mm white EVA foam tape. Test it on your own surface before regular use.",
    ],
    faqs: [
      ["What is deer foam tape used for?", "Fixing accessories in vehicles, securing parts in electronics and white goods, and mounting in interiors and signage."],
      ["How thick is deer foam tape?", "It is 2 mm thick, with a tolerance of ± 0.05 mm."],
      ["What temperature can it take?", "The typical range is 0 to 80°C."],
      ["Is it sticky on both sides?", "No. It is a single-sided tape with hot melt based adhesive, protected by the yellow liner."],
    ],
  },
  "silicone-sealant-789": {
    about: [
      "Glass Seal 789 is a neutral-cure silicone for weather sealing. Neutral cure means it does not release acetic acid while curing, so it is suited to metal frames, coated glass and other surfaces that an acidic silicone can affect.",
      "It is non-bleeding, which helps to keep facades clean around the joints. Use it for weather sealing between panels. Structural glazing joints that carry load need a silicone chosen and approved by the facade engineer.",
    ],
    faqs: [
      ["What is neutral-cure silicone?", "A silicone that cures without releasing acetic acid. It has little smell and is suited to metals, coated glass and many building materials."],
      ["Where can Glass Seal 789 be used?", "Weather sealing of facades and curtain walls, glazing, solar panel framing and expansion joints."],
      ["What does non-bleeding mean?", "The sealant is made not to release oils that stain the surface beside the joint. For natural stone, always test a small area first."],
      ["Does Selmex manufacture this sealant?", "Selmex imports and supplies it. We import silicone sealants under the Hacker and Glass Seal names."],
    ],
  },
  "nail-free-glue": {
    about: [
      "Superr Bond is a construction adhesive that holds panels, trims and fittings without nails or screws. There is no drilling, no visible fixing and no dust.",
      "It needs clean, dry and sound surfaces. Old paint or loose plaster will come away with the panel, however strong the glue is. Support heavy items until the adhesive has set.",
    ],
    faqs: [
      ["What can nail free glue stick?", "ACP sheets, wood, glass, tiles, metal, mouldings and flooring trims."],
      ["Is it safe for mirrors?", "Mirrors are one of its uses. Some mirror backings are sensitive, so test a small area on the back first."],
      ["How do I apply it?", "Clean and dry the surface, apply the adhesive in lines, press the parts together and support them until it has set."],
      ["Does it work on damp walls?", "No. Dry and repair the wall first, because moisture and loose plaster weaken the bond."],
    ],
  },
  "pu-foam": {
    about: [
      "PU foam expands after it leaves the can and fills gaps that sealant cannot. It fixes, insulates and reduces sound around door and window frames and where pipes pass through walls.",
      "It is a one-component foam, so it cures with moisture from the air. Lightly wetting the surface helps. Fill only part of the gap and leave room for the foam to expand, then trim it once hard. Cover it from sunlight, because uncovered PU foam breaks down outdoors.",
    ],
    faqs: [
      ["How much should I fill the gap?", "Fill it only partly, usually about half, because the foam expands as it cures. For deep gaps, work in layers."],
      ["What is PU foam used for?", "Fixing door and window frames, filling cavities, sealing pipe penetrations, and thermal and sound insulation."],
      ["What size is the can?", "750 ml, one-component and CFC free."],
      ["Can PU foam be painted?", "Yes, once it has hardened and been trimmed. Painting or covering it also protects it from sunlight."],
    ],
  },
  "stretch-film": {
    about: [
      "Stretch film, also called stretch wrap or pallet wrap, holds a load together by its own tension. It keeps cartons from shifting and protects them from dust and moisture.",
      "Hand film is wrapped by a person walking around the pallet. Machine film goes on a wrapping machine, which stretches it more evenly and uses less film per pallet. Start with a few tight turns at the base so that the load is locked to the pallet.",
    ],
    faqs: [
      ["What is the difference between manual and machine stretch film?", "Manual film is made for hand wrapping. Machine film is made for larger rolls and higher, even stretch on a wrapping machine."],
      ["Which thickness do you supply?", "23 micron in our standard range, on a 75 mm core."],
      ["Is stretch film the same as shrink film?", "No. Stretch film holds by tension and needs no heat. Shrink film is tightened around the product with heat."],
      ["How many turns does a pallet need?", "It depends on the weight and the route. Overlap each turn, add extra turns at the base and the top, and test a wrapped pallet before long journeys."],
    ],
  },
  "pof-shrink-film": {
    about: [
      "POF is polyolefin shrink film. It is clear, strong at the seal and has very little smell when heated, so it is widely used for retail and food packs.",
      "It is chosen instead of PVC shrink film when packs need a clearer finish and a softer, stronger wrap. Film size depends on the product, and thickness depends on its weight and sharp edges.",
    ],
    faqs: [
      ["What is POF shrink film used for?", "Retail product wrapping, food packaging, multipacks and bundling."],
      ["What is the difference between POF and PVC shrink film?", "POF is generally clearer and stronger, and seals with less smell. PVC film is stiffer and turns brittle more easily in the cold."],
      ["Can it be used for food?", "Our POF film is supplied for food contact. If your customer needs a certificate, mention it in your enquiry."],
      ["Which machines can run it?", "It runs on manual, semi-automatic and fully automatic shrink lines."],
    ],
  },
  "air-bubble-film": {
    about: [
      "Air bubble film, or bubble wrap, protects goods with small pockets of air that absorb knocks. It adds very little weight to a shipment. We have made packaging products since 1997, starting with air bubble bags.",
      "Wrap with the bubbles facing the product, use more than one layer for fragile items, and fill empty space so that nothing moves inside the box. Electronics need the anti-static grade.",
    ],
    faqs: [
      ["Which side of the bubble film faces the product?", "Usually the bubble side faces the product, so that the bubbles cushion it and the flat side takes the tape."],
      ["Do you make bubble pouches?", "Yes. We supply rolls, pouches and cut pieces. Share the size and quantity."],
      ["When do I need anti-static bubble film?", "When you pack circuit boards or other electronic parts that static electricity can damage."],
      ["Is bubble film recyclable?", "Yes, it is polyethylene and 100% recyclable where PE film is collected. Remove paper labels and tape first."],
    ],
  },
  "epe-foam": {
    about: [
      "EPE foam is a light, closed-cell polyethylene foam. It springs back after a knock, does not soak up water easily and does not scratch polished surfaces.",
      "Thin sheets go between glass, tiles and painted parts. Thicker sheets cushion furniture and appliances. Our family business has worked with EPE foam sheets since 1990.",
    ],
    faqs: [
      ["What is EPE foam used for?", "Protective packaging, furniture and appliance cushioning, and separating glass and tiles."],
      ["What is the difference between EPE foam and bubble film?", "EPE foam gives an even, scratch-free surface and can be cut into sheets and shapes. Bubble film is lighter and wraps easily around odd shapes."],
      ["Is anti-static EPE foam available?", "Yes. Ask for the anti-static grade if you pack electronics."],
      ["Can EPE foam be cut to size?", "It is supplied in sheets and rolls. Send the size, thickness and quantity you need."],
    ],
  },
  "pe-bags": {
    about: [
      "PE bags are clear polyethylene bags that keep dust, moisture and scratches away from the product. CPE bags are softer and frosted, and are often used for phones, electronics and accessories.",
      "Choose the thickness by weight and sharp edges. Light garments and parts can use thinner bags, while metal parts need more. Measure the packed product, then add space for filling and sealing.",
    ],
    faqs: [
      ["What is the difference between PE and CPE bags?", "LDPE bags are clear and economical. CPE bags are softer with a frosted look, and are chosen for electronics and premium products."],
      ["Which thickness is available?", "50 micron and above."],
      ["Can bags be printed with our brand?", "Yes, custom printing is available."],
      ["Which sizes do you make?", "All sizes to order. Send the width, length and thickness, or the size of the product."],
    ],
  },
};
