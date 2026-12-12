"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { AnimatePresence, motion } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { track } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID; // e.g. G-XXXXXXXXXX (optional)
const KEY = "selmex:cookie-consent";

/**
 * Vercel Analytics + Speed Insights: cookieless, always on (only reports once deployed on Vercel).
 * Google Analytics 4: optional — loads only if NEXT_PUBLIC_GA_ID is set AND the visitor accepts cookies.
 * Also tracks clicks on phone / email / map links anywhere on the site.
 */
export default function SiteAnalytics() {
  const [consent, setConsent] = useState<"yes" | "no" | null>("no");

  useEffect(() => {
    if (!GA_ID) return;
    const saved = localStorage.getItem(KEY);
    setConsent(saved === "yes" || saved === "no" ? saved : null);
  }, []);

  // site-wide click tracking for contact links
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      const page = window.location.pathname;
      if (href.startsWith("tel:")) track("phone_click", { page });
      else if (href.startsWith("mailto:")) track("email_click", { page });
      else if (href.endsWith(".pdf")) track("catalogue_download", { page });
      else if (href.includes("maps.app.goo.gl") || href.includes("google.com/maps")) track("directions_click", { page });
    };
    document.addEventListener("click", on, { capture: true });
    return () => document.removeEventListener("click", on, { capture: true });
  }, []);

  function choose(v: "yes" | "no") {
    localStorage.setItem(KEY, v);
    setConsent(v);
  }

  return (
    <>
      {/* these scripts only exist on Vercel hosting (Vercel sets NEXT_PUBLIC_VERCEL_ENV automatically) */}
      {process.env.NEXT_PUBLIC_VERCEL_ENV && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}

      {GA_ID && consent === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}

      <AnimatePresence>
        {GA_ID && consent === null && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-light fixed bottom-5 left-5 right-24 z-50 max-w-md rounded-2xl p-5 shadow-[0_20px_50px_-20px_rgba(25,28,104,0.5)] sm:right-auto"
            role="dialog"
            aria-label="Cookie preferences"
          >
            <p className="text-sm leading-relaxed text-ink">
              We use cookies to understand how visitors use our website. See our{" "}
              <Link href="/privacy" className="font-semibold text-navy underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => choose("yes")} className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-red">
                Accept
              </button>
              <button onClick={() => choose("no")} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-navy/30">
                Decline
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
