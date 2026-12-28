import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Categories from "@/components/home/Categories";
import CustomPrint from "@/components/home/CustomPrint";
import Quote from "@/components/home/Quote";
import { products } from "@/lib/content";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Packaging, Construction and HVAC Tapes",
  description:
    "The full Selmex range: BOPP, kraft, masking, acrylic foam, foil, double-sided and PVC tapes, sealants, PU foam and packaging films. Bulk and custom orders.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Tapes, sealants and packaging for every application."
        text="Packaging, construction, HVAC, double-sided and electrical tapes, sealants and adhesives, films and foams — in standard and custom specifications."
        image={img.collage}
        soft
      />
      <FeaturedProducts items={products} eyebrow="Product catalogue" title="The complete Selmex range." dense industryFilter />
      <Categories />
      <CustomPrint />
      <Quote />
    </>
  );
}
