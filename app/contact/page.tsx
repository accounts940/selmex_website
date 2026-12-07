import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Quote from "@/components/home/Quote";
import { img } from "@/lib/images";

export const metadata: Metadata = { title: "Contact" };

// TODO: add Google Maps embeds for Karol Bagh office and Bahadurgarh plant
export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with our sales team."
        text="Reach our corporate office in Karol Bagh, New Delhi or our manufacturing plant in Bahadurgarh, Haryana. Domestic and international enquiries welcome."
        image={img.port}
      />
      <Quote />
    </>
  );
}
