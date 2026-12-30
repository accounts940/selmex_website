/**
 * Industry-wise product lists — from "Selmex_Industry_Wise_Tape_List.xlsx".
 * Each item can point at a website product (`slug`) so it shows that product's photo.
 * Items without a slug are shown as "available on request".
 * Construction and HVAC are built from the website catalogue (not in the sheet).
 */
import { products } from "@/lib/content";

export type SectorItem = { name: string; slug?: string };
export type Sector = { slug: string; name: string; icon: string; intro: string; items: SectorItem[] };

// sheet product name → website product slug
const MAP: Record<string, string> = {
  "Transparent BOPP Tape": "bopp-packaging-tape",
  "Brown BOPP Tape": "bopp-packaging-tape",
  "Printed BOPP Tape": "bopp-packaging-tape",
  "Customized Printed BOPP Tape": "bopp-packaging-tape",
  "Hot Melt BOPP Tape": "bopp-packaging-tape",
  "Low Noise BOPP Tape": "bopp-packaging-tape",
  "Machine BOPP Tape": "bopp-packaging-tape",
  "Cross Filament Tape": "cross-filament-tape",
  "Self-Adhesive Kraft Paper Tape": "kraft-paper-tape",
  "Water-Activated Reinforced Kraft Tape": "water-activated-kraft-tape",
  "Aluminium Foil Tape": "aluminium-foil-tape",
  "PVC Electrical Insulation Tape": "pvc-insulation-tape",
  "PVC Electrical Tape": "pvc-insulation-tape",
  "Double-Sided PET Tape": "double-sided-pet-tape",
  "Double-Sided Tissue Tape": "double-sided-tissue-tape",
  "Double-Sided EVA Foam Tape": "gasket-eva-tape",
  "Gasket / EVA Foam Tape": "gasket-eva-tape",
  "Foam Gasket Tape": "gasket-eva-tape",
  "Acrylic Foam Tape": "acrylic-foam-tape",
  "Double-Sided Acrylic Foam Tape": "acrylic-foam-tape",
  "Acrylic Foam Bonding Tape": "acrylic-foam-tape",
  "Surface Protection Tape": "protection-tape",
  "PE Surface Protection Tape": "protection-tape",
  "PE Protective Film / Tape": "protection-tape",
  "Cloth Duct Tape": "cloth-duct-tape",
  "Duct Tape": "cloth-duct-tape",
  "Kapton / Polyimide Tape": "kapton-tape",
  "Kapton / Special Tape": "kapton-tape",
  "PVC Fine Line Tape": "pvc-fine-line-tape",
  "Fine Line Masking Tape": "pvc-fine-line-tape",
  "Masking Tape": "masking-tape",
  "Crepe Masking Tape": "masking-tape",
  "Paper Masking Tape": "masking-tape",
  "Automotive Masking Tape": "masking-tape",
};

const list = (names: string[]): SectorItem[] => names.map((name) => ({ name, slug: MAP[name] }));
const fromCatalogue = (slugs: string[]): SectorItem[] => slugs.map((slug) => ({ name: products.find((p) => p.slug === slug)!.name, slug }));

export const sectors: Sector[] = [
  {
    slug: "ecommerce-logistics",
    name: "E-commerce & Logistics",
    icon: "Truck",
    intro: "Carton sealing, branded and tamper-evident tapes for fulfilment centres, couriers and warehouses.",
    items: list([
      "Transparent BOPP Tape", "Cross Filament Tape", "Brown BOPP Tape", "Self-Adhesive Kraft Paper Tape", "Printed BOPP Tape",
      "Water-Activated Reinforced Kraft Tape", "Hot Melt BOPP Tape", "Tamper-Evident Security Tape", "Low Noise BOPP Tape", "Machine BOPP Tape",
    ]),
  },
  {
    slug: "fmcg-food",
    name: "FMCG & Food",
    icon: "ShoppingBasket",
    intro: "Reliable sealing for high-speed packing lines, cold chain and branded secondary packaging.",
    items: list([
      "Transparent BOPP Tape", "Cross Filament Tape", "Brown BOPP Tape", "Self-Adhesive Kraft Paper Tape", "Customized Printed BOPP Tape",
      "Water-Activated Reinforced Kraft Tape", "Hot Melt BOPP Tape", "Tamper-Evident Security Tape", "Machine BOPP Tape", "Aluminium Foil Tape",
      "Low Noise BOPP Tape",
    ]),
  },
  {
    slug: "pharmaceuticals",
    name: "Pharmaceuticals",
    icon: "Pill",
    intro: "Clean, secure and traceable tapes for pharma packing, cleanrooms and sterilisation.",
    items: list([
      "Cleanroom Polyester (PET) Tape", "Tamper-Evident Security Tape", "Kapton / Special Tape", "Hot Melt BOPP Tape", "Aluminium Foil Tape",
      "Autoclave Indicator Tape", "Medical Double-Sided Tape",
    ]),
  },
  {
    slug: "electronics-appliances",
    name: "Electronics & Appliances",
    icon: "Cpu",
    intro: "Insulation, bonding, shielding and protection tapes for electronics and white-goods assembly.",
    items: list([
      "Kapton / Polyimide Tape", "PVC Electrical Insulation Tape", "PET Polyester Tape", "Glass Cloth Tape", "Double-Sided PET Tape",
      "Thermal Conductive Tape", "Double-Sided Tissue Tape", "Double-Sided EVA Foam Tape", "Acrylic Foam Tape", "Surface Protection Tape",
      "Copper Foil Tape", "PE Foam Tape", "Aluminium Foil Tape", "Cloth / Fleece Harness Tape",
    ]),
  },
  {
    slug: "automotive",
    name: "Automotive",
    icon: "Car",
    intro: "Trim bonding, wire harnessing, paint masking and surface protection for vehicles and components.",
    items: list([
      "Acrylic Foam Tape", "Fleece Harness Tape", "Double-Sided PET Tape", "Aluminium Foil Tape", "Double-Sided Tissue Tape",
      "Kapton / Polyimide Tape", "Double-Sided EVA Foam Tape", "PE Surface Protection Tape", "Automotive Masking Tape", "Fine Line Masking Tape",
      "High-Temperature Masking Tape", "Foam Gasket Tape", "PVC Electrical Tape", "Cross Filament Tape", "Automotive Cloth Tape",
      "PTFE Adhesive Tape",
    ]),
  },
  {
    slug: "textiles-garments",
    name: "Textiles & Garments",
    icon: "Shirt",
    intro: "Seam sealing, splicing, embroidery and finishing tapes for mills and garment units.",
    items: list([
      "Seam Sealing Tape", "Crepe Masking Tape", "Double-Sided Tissue Tape", "Splicing Tape", "Double-Sided PET Tape", "Paper Masking Tape",
      "Fabric / Cloth Adhesive Tape", "PE Surface Protection Tape", "Duct Tape", "Transfer Adhesive Tape",
    ]),
  },
  {
    slug: "furniture-hardware",
    name: "Furniture & Hardware",
    icon: "Sofa",
    intro: "Mounting, edge protection, gasketing and transit packing for furniture, fittings and hardware.",
    items: list([
      "Double-Sided Acrylic Foam Tape", "Surface Protection Tape", "Double-Sided EVA Foam Tape", "Cloth Duct Tape", "Double-Sided PE Foam Tape",
      "PVC Electrical Tape", "Double-Sided Tissue Tape", "Cross Filament Tape", "Double-Sided PET Tape", "Transfer Adhesive Tape",
      "PVC Fine Line Tape", "Gasket / EVA Foam Tape", "Masking Tape", "PE Protective Film / Tape", "Aluminium Foil Tape",
      "Acrylic Foam Bonding Tape",
    ]),
  },
  {
    slug: "construction-facades",
    name: "Construction & Facades",
    icon: "Building2",
    intro: "Masking, glazing, spacer and protection tapes with sealants and adhesives for building sites.",
    items: fromCatalogue([
      "masking-tape", "brown-masking-tape", "pvc-fine-line-tape", "floor-marking-tape",
      "protection-tape", "drywall-tape", "acrylic-foam-tape", "spacer-tape",
      "silicone-sealant-789", "nail-free-glue", "pu-foam",
    ]),
  },
  {
    slug: "hvac-insulation",
    name: "HVAC & Insulation",
    icon: "Wind",
    intro: "Foil, FSK, foam and duct tapes for vapour-tight insulation and ductwork.",
    items: fromCatalogue([
      "aluminium-foil-tape", "foil-scrim-kraft-tape", "cloth-duct-tape", "nitrile-foam-tape",
      "black-neoprene-foam-tape", "gasket-eva-tape", "white-eva-foam-tape", "deer-foam-tape",
    ]),
  },
];

export const sectorBySlug = (slug: string) => sectors.find((s) => s.slug === slug);

/** industries a website product is listed under */
export const sectorsForProduct = (slug: string) => sectors.filter((s) => s.items.some((i) => i.slug === slug));
