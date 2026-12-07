import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Selmex Industries | BOPP Tape & Packaging Solutions Manufacturer, India",
    template: "%s | Selmex Industries",
  },
  description:
    "Selmex Industries Pvt. Ltd. manufactures BOPP packaging tapes, custom printed tapes, special tapes and industrial packaging solutions in Bahadurgarh, Haryana. Supplying businesses, traders and exporters across India and worldwide.",
  keywords: [
    "BOPP tape manufacturer",
    "packaging tape India",
    "printed BOPP tape",
    "special tapes",
    "industrial adhesive tape",
    "Selmex",
    "Delhi",
    "Bahadurgarh",
  ],
  icons: { icon: "/selmex-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
