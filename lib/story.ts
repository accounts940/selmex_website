/**
 * "Our journey" on the About page, told in chapters.
 * Keep each line short. Oldest first.
 */
export type Milestone = { year: string; title: string; text: string };
export type Chapter = {
  id: string;
  no: string;
  era: string;
  title: string;
  intro: string;
  person?: { name: string; note: string; story: string };
  milestones: Milestone[];
  upcoming?: boolean;
};

/** the four big numbers under the heading */
export const highlights = [
  { big: "1967", small: "Where it all began" },
  { big: "3", small: "Generations of one family" },
  { big: "2016", small: "Our own tape plant" },
  { big: "2020", small: "Exports begin" },
];

export const chapters: Chapter[] = [
  {
    id: "journey-beginning",
    no: "01",
    era: "1967 – 1997",
    title: "Where it all began",
    intro: "One small trading office in the heart of old Delhi, and the first steps of a family business.",
    person: {
      name: "Prem Gupta",
      note: "Started the business · Grandfather of our MD",
      story: "Started out trading iron rods and sanitary pipes. The business he built went on to trade foam tapes and set up its first machine.",
    },
    milestones: [
      { year: "1967", title: "The first office", text: "Prem Gupta opens a small office in Sita Ram Bazar, trading iron rods and sanitary pipes." },
      { year: "1985", title: "A bigger base", text: "The business moves to Karol Bagh, where the office also becomes our warehouse." },
      { year: "1990", title: "Into foam and tape", text: "A new office in Paharganj, trading EPE foam tapes. Our first step into the products we are known for today." },
      { year: "1997", title: "Our first machine", text: "An air bubble bag machine in Karol Bagh. From trading, we start making." },
    ],
  },
  {
    id: "journey-factory",
    no: "02",
    era: "2004",
    title: "A factory of our own",
    intro: "The second generation builds a factory and takes manufacturing further.",
    person: {
      name: "Ravi Gupta",
      note: "Father of our MD",
      story: "Opened a new factory in Ghaziabad making galvanised earthing poles, taking the family business further into manufacturing.",
    },
    milestones: [
      { year: "2004", title: "Ghaziabad factory", text: "Ravi Gupta opens a factory in Navyug Market, Ghaziabad, making galvanised earthing poles." },
    ],
  },
  {
    id: "journey-next-generation",
    no: "03",
    era: "2010 – 2014",
    title: "A new generation",
    intro: "Nitish Gupta takes the lead and turns the family business towards adhesive tape.",
    person: {
      name: "Nitish Gupta",
      note: "Managing Director",
      story: "Took over in 2010 and turned the business towards adhesive tape: from trading and imports to our own plant, automatic lines and exports.",
    },
    milestones: [
      { year: "2010", title: "Nitish Gupta takes over", text: "The business starts trading and importing adhesive tape." },
      { year: "2011", title: "Converting tape", text: "We start converting adhesive tape into finished rolls." },
      { year: "2014", title: "Hacker imports", text: "We become importers of Hacker PU foam and silicone." },
    ],
  },
  {
    id: "journey-next-level",
    no: "04",
    era: "2016 – 2026",
    title: "The next level",
    intro: "Our own tape plant in Bahadurgarh, and every step since has added speed, automation and capacity.",
    milestones: [
      { year: "2016", title: "Our Bahadurgarh plant", text: "We open our factory in Bahadurgarh and start making BOPP and adhesive tape." },
      { year: "2018", title: "Built for speed", text: "Fully automatic cutting and packing machines, plus water-based coating for foam and tape." },
      { year: "2020", title: "Going global", text: "Exports begin, with automatic slitting and packing lines in the plant." },
      { year: "2023", title: "Selmex Industries Pvt. Ltd.", text: "The business is incorporated as a private limited company." },
      { year: "2024", title: "More space", text: "The plant grows to 7,000\u00a0sq\u00a0ft for more output and capacity." },
      { year: "2026", title: "Faster coating", text: "A new high-speed hot melt coating machine joins the line." },
    ],
  },
  {
    id: "journey-next",
    no: "05",
    era: "Coming next",
    title: "What's next",
    intro: "The journey continues.",
    upcoming: true,
    milestones: [
      { year: "Next", title: "A new 25,000\u00a0sq\u00a0ft factory", text: "Bigger, with more advanced and automatic machines." },
    ],
  },
];
