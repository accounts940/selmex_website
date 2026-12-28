"use client";

import { useEffect } from "react";
import { reveal } from "@/lib/reveal";

/**
 * Starts the fade-in effects (see Reveal.tsx): marks each [data-rv] element with data-in the first time it scrolls
 * into view. One small watcher for the whole site; it also picks up elements added later (new page, product filter).
 */
export default function RevealObserver() {
  useEffect(() => {
    const watchers = new Map<string, IntersectionObserver>();
    const watch = (el: Element) => {
      const margin = el.getAttribute("data-rv") || "0"; // how far (px) inside the screen it must be
      let io = watchers.get(margin);
      if (!io) {
        io = new IntersectionObserver(
          (entries, self) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              e.target.setAttribute("data-in", "");
              self.unobserve(e.target);
            }
          },
          { rootMargin: `-${margin}px` },
        );
        watchers.set(margin, io);
      }
      io.observe(el);
    };
    const still = reveal.watch;
    reveal.watch = watch;
    const scan = (root: ParentNode) => root.querySelectorAll("[data-rv]:not([data-in])").forEach(watch);
    scan(document);
    const added = new MutationObserver((list) => {
      for (const m of list)
        for (const n of m.addedNodes) {
          if (!(n instanceof Element)) continue;
          if (n.matches("[data-rv]:not([data-in])")) watch(n);
          if (n.firstElementChild) scan(n);
        }
    });
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      reveal.watch = still;
      added.disconnect();
      watchers.forEach((io) => io.disconnect());
    };
  }, []);
  return null;
}
