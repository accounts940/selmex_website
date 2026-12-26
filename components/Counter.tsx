"use client";

import { useEffect, useRef } from "react";
import useInView from "@/lib/useInView";
import { reducedMotion } from "@/lib/motion";

/** cubic-bezier(.16, 1, .3, 1): quick start, long soft landing */
function ease(x: number) {
  const curve = (a: number, b: number, t: number) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) / 2;
    if (curve(0.16, 0.3, mid) < x) lo = mid;
    else hi = mid;
  }
  return curve(1, 1, (lo + hi) / 2);
}

/** Counts up when scrolled into view. `plain` = no thousands separator (for years like 1967). */
export default function Counter({ value, plain = false }: { value: number; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const from = plain ? Math.max(0, value - 60) : 0;
  const show = (v: number) => (plain ? String(v) : v.toLocaleString("en-IN"));
  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    let frame = 0;
    let start = 0;
    let shown = NaN;
    const still = reducedMotion();
    // writes the number straight into the page, and only when it changes
    const step = (now: number) => {
      start ||= now;
      const t = still ? 1 : Math.min(1, (now - start) / 1800);
      const v = t === 1 ? value : Math.round(from + (value - from) * ease(t));
      if (v !== shown) el.textContent = show((shown = v));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, from]);
  return <span ref={ref}>{show(from)}</span>;
}
