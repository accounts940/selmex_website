"use client";

import { useEffect } from "react";

/**
 * Smooth jumps for "#quote"-style links. Normal scrolling is left to the browser on purpose: it scrolls on its
 * own thread and stays smooth even when the page is busy. A scroll library (Lenis) was removed because it lagged.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const href = (e.target as Element).closest?.("a[href^='#'], a[href^='/#']")?.getAttribute("href");
      if (!href || (href.startsWith("/#") && window.location.pathname !== "/")) return;
      const el = document.getElementById(href.split("#")[1]);
      if (!el) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); // offset: scroll-margin-top in globals.css
    };
    // capture: runs before next/link, which would otherwise jump there instantly
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
