"use client";

import { useEffect } from "react";

/**
 * Lets the top of a page appear first. While a page opens, sections marked .later (below the screen) keep their place
 * but are not laid out yet (see globals.css). A moment later this prepares them one by one while the browser is idle,
 * before the visitor scrolls to them; after that everything is normal, so scrolling is not affected.
 */
export default function LaterSections() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute("data-ready")) return;
    const list = [...document.querySelectorAll<HTMLElement>(".later")];
    const finish = () => {
      root.setAttribute("data-ready", "");
      list.forEach((el) => el.style.removeProperty("content-visibility"));
    };
    // opened at a section (…/#quote) or in the middle of the page: prepare everything now so the place is exact
    if (window.location.hash || window.scrollY > 0) {
      finish();
      if (window.location.hash) document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
      return;
    }
    const idle = (fn: () => void) => ("requestIdleCallback" in window ? window.requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 60));
    let i = 0;
    let stopped = false;
    const next = () => {
      if (stopped) return;
      if (i >= list.length) return finish();
      list[i++].style.setProperty("content-visibility", "visible");
      idle(next);
    };
    const start = window.setTimeout(() => idle(next), 600); // after the heading has settled in
    return () => {
      stopped = true;
      clearTimeout(start);
    };
  }, []);
  return null;
}
