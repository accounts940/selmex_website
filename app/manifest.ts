import type { MetadataRoute } from "next";
import { company } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Selmex Industries Pvt. Ltd.",
    short_name: company.short,
    description: "Packaging & bonding solutions — tapes, sealants, films and foams.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2e3192",
    icons: [{ src: "/selmex-logo.png", sizes: "any", type: "image/png" }],
  };
}
