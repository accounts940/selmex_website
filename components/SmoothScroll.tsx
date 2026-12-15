"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // lerp-based: follows wheel/trackpad input closely and glides to a stop; touch keeps native momentum
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true, syncTouch: false });
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    // smooth anchor links (#quote etc.)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#'], a[href^='/#']") as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href")!.replace(/^\//, "");
      if (a.getAttribute("href")!.startsWith("/#") && window.location.pathname !== "/") return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4) });
      }
    };
    document.addEventListener("click", onClick);

    // programmatic smooth scroll (e.g. product showcase thumbnails); preventDefault tells the caller it was handled
    const onScrollTo = (e: Event) => {
      e.preventDefault();
      lenis.scrollTo((e as CustomEvent<number>).detail, { duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
    };
    window.addEventListener("selmex:scrollto", onScrollTo);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", onClick);
      window.removeEventListener("selmex:scrollto", onScrollTo);
      lenis.destroy();
    };
  }, []);
  return null;
}
