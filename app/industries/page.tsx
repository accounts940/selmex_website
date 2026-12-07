import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Industries from "@/components/home/Industries";
import Quote from "@/components/home/Quote";
import { img } from "@/lib/images";

export const metadata: Metadata = { title: "Industries" };

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for packing lines, warehouses and exporters."
        text="From e-commerce fulfilment to pharma, FMCG, automotive and wholesale trade — Selmex tapes keep goods sealed, branded and secure."
        image={img.hero}
      />
      <Industries />
      <Quote />
    </>
  );
}
