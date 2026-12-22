import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Quote from "@/components/home/Quote";
import ContactMaps from "@/components/ContactMaps";
import { SalesTeam } from "@/components/Team";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact Us — Karol Bagh Office & Bahadurgarh Plant",
  description:
    "Contact Selmex Industries for bulk tape, sealant and packaging quotes. Corporate office in Karol Bagh, New Delhi; manufacturing plant in Bahadurgarh, Haryana. Call, WhatsApp or send an enquiry.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with our sales team."
        text="Reach our corporate office in Karol Bagh, New Delhi or our manufacturing plant in Bahadurgarh, Haryana. Domestic and international enquiries welcome."
        image={img.port}
      />
      <SalesTeam />
      <ContactMaps />
      <Quote />
    </>
  );
}
