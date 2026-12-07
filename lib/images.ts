/**
 * TEMPORARY stock photos (Unsplash, free licence) used until Selmex's own
 * product & factory photos are supplied. Replace each with a local file in
 * /public/images, e.g.  hero: "/images/hero.jpg"
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const img = {
  hero: u("1553413077-190dd305871c"), // warehouse aisle
  facility: u("1769355104335-acef3aa4c9b6"), // packaging supplies
  factory: u("1717386255773-1e3037c81788"), // production line
  printed: u("1617909517054-64d4958be1c9"), // printed tape on carton
  port: u("1578575437130-527eed3abbec"), // container port
  products: {
    "brown-bopp-tape": u("1577705998148-6da4f3963bc8"),
    "transparent-bopp-tape": u("1760376208573-49ee415fc66c"),
    "printed-bopp-tape": u("1789309917168-9f55a7552a66"),
    "double-sided-tape": u("1580567379258-3795e5c3cfef"),
    "masking-tape": u("1511285547760-79b561563b35"),
    "coloured-bopp-tape": u("1766040923580-16ad32fae8b4"),
  } as Record<string, string>,
};
