import { ogCard, ogSize } from "@/lib/og";

export const alt = "Selmex Industries — Packaging & Bonding Solutions";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Packaging & Bonding Solutions",
    title: "Selmex Industries Pvt. Ltd.",
    sub: "Packaging, construction & HVAC tapes, sealants, films and foams — bulk, custom & export.",
    image: "bopp-packaging-tape",
  });
}
