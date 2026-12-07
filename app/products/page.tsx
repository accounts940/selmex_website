import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Categories from "@/components/home/Categories";
import CustomPrint from "@/components/home/CustomPrint";
import Quote from "@/components/home/Quote";
import { img } from "@/lib/images";

export const metadata: Metadata = { title: "Products" };

// TODO: build full catalogue (per-category pages with real photos & specs) once images arrive
export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Tapes and packaging for every application."
        text="BOPP packaging tapes, custom printed tapes, special tapes, industrial adhesives and packaging consumables — in standard and custom specifications."
        image={img.products["coloured-bopp-tape"]}
      />
      <Categories />
      <FeaturedProducts />
      <CustomPrint />
      <Quote />
    </>
  );
}
