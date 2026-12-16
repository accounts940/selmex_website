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
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
