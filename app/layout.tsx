import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import PointerFX from "@/components/PointerFX";
import RevealObserver from "@/components/RevealObserver";
import LaterSections from "@/components/LaterSections";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatButton from "@/components/chat/ChatButton";
import SiteAnalytics from "@/components/SiteAnalytics";
import JsonLd from "@/components/JsonLd";
import { company, siteUrl, telHref } from "@/lib/content";
import { leaders, team } from "@/lib/team";
import { productsWithReport } from "@/lib/testReports";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

const description =
  "Tape manufacturer in Bahadurgarh, Delhi NCR, established 1967. BOPP, kraft, masking, foam, foil and double-sided tapes. Custom printed, bulk and export orders.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Selmex Industries | Packaging & Industrial Tape Manufacturer, India",
    template: "%s | Selmex Industries",
  },
  description,
  applicationName: "Selmex Industries",
  keywords: [
    "BOPP tape manufacturer",
    "packaging tape manufacturer India",
    "printed BOPP tape",
    "kraft paper tape",
    "masking tape manufacturer",
    "acrylic foam tape",
    "aluminium foil tape",
    "double sided tape",
    "industrial adhesive tape",
    "tape manufacturer Delhi",
    "tape manufacturer Bahadurgarh",
    "Selmex",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Selmex Industries",
    locale: "en_IN",
    url: "/",
    title: "Selmex Industries | Packaging & Bonding Solutions",
    description,
  },
  twitter: { card: "summary_large_image", title: "Selmex Industries | Packaging & Bonding Solutions", description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  // square icons come from app/favicon.ico, app/icon.png and app/apple-icon.png (Google needs a square icon)
  // paste the code from Google Search Console → Settings → Ownership verification (HTML tag)
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: "#2e3192" };

const orgSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Selmex Industries Pvt. Ltd.",
    legalName: company.name,
    url: siteUrl,
    logo: `${siteUrl}/selmex-logo.png`,
    foundingDate: String(company.established),
    slogan: company.tagline,
    sameAs: ["https://www.indiamart.com/selmexindustries/", ...company.offices.map((o) => o.mapLink)],
    email: company.email,
    telephone: telHref(company.phone).slice(4), // international format
    // owner, directors and sales team, so search engines know who runs the company
    ...(leaders.length + team.length
      ? { employee: [...leaders, ...team].map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.roles.join(", ") })) }
      : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: telHref(company.phone).slice(4), // international format
        email: company.email,
        areaServed: ["IN", "Worldwide"],
        availableLanguage: ["en", "hi"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "T-2312, Faiz Road, Karol Bagh",
      addressLocality: "New Delhi",
      postalCode: "110005",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    location: company.offices.map((o) => ({
      "@type": "Place",
      name: `Selmex ${o.label} — ${o.city}`,
      address: o.address,
      geo: { "@type": "GeoCoordinates", latitude: o.geo.lat, longitude: o.geo.lng },
      hasMap: o.mapLink,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Selmex Industries",
    url: siteUrl,
    publisher: { "@id": `${siteUrl}/#organization` },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <JsonLd data={orgSchema} />
        <a href="#main" className="sr-only z-[80] rounded-md bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <PointerFX />
        <RevealObserver />
        <LaterSections />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ChatButton reports={productsWithReport} />
        <SiteAnalytics />
      </body>
    </html>
  );
}
