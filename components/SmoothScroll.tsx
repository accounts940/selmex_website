"use client";

import { useEffect } from "react";

/**
 * Smooth jumps for "#quote"-style links. Normal scrolling is left to the browser on purpose: it scrolls on its
 * own thread and stays smooth even when the page is busy. A scroll library (Lenis) was removed because it lagged.
 */
export default function SmoothScroll() {
  useEffect(() => {
    let stop = () => {};

    // the section you jump to settles in as it arrives: a short fade and rise of its content
    const arrive = (el: HTMLElement) => {
      stop();
      const box = el.getBoundingClientRect();
      if (Math.abs(box.top - parseFloat(getComputedStyle(el).scrollMarginTop)) < 40) return; // already there
      const onScreen = box.top < window.innerHeight && box.bottom > 0;
      const parts = ([...el.children] as HTMLElement[]).filter((c) => getComputedStyle(c).position !== "absolute");
      const anims = parts.map((c, i) => {
        const a = c.animate([{ opacity: onScreen ? 0.35 : 0, transform: "translate3d(0, 28px, 0)" }, { opacity: 1, transform: "none" }], {
          duration: 700,
          delay: Math.min(i, 4) * 80,
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "backwards",
        });
        a.pause();
        return a;
      });
      const play = () => {
        io.disconnect();
        clearTimeout(late);
        anims.forEach((a) => a.play());
      };
      const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && play(), { rootMargin: "0px 0px -35% 0px" });
      io.observe(el);
      const late = window.setTimeout(play, 1200); // never leave content hidden, e.g. if the visitor scrolls away
      stop = () => {
        io.disconnect();
        clearTimeout(late);
        anims.forEach((a) => a.cancel());
      };
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!a || a.target === "_blank" || a.origin !== window.location.origin || a.pathname !== window.location.pathname) return;
      const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      // e.g. ?category=…#products: tell the page about the new filter without a jump
      if (a.search && a.search !== window.location.search) window.history.pushState(null, "", a.pathname + a.search);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stop();
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); // offset: scroll-margin-top in globals.css
      if (!reduce) arrive(el);
    };
    // capture: runs before next/link, which would otherwise jump there instantly
    window.addEventListener("click", onClick, true);
    return () => {
      stop();
      window.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
