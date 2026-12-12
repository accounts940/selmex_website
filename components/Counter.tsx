"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

/** Counts up when scrolled into view. `plain` = no thousands separator (for years like 1967). */
export default function Counter({ value, plain = false }: { value: number; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const from = plain ? Math.max(0, value - 60) : 0;
  const [n, setN] = useState(from);
  useEffect(() => {
    if (!inView) return;
    const c = animate(from, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, from]);
  return <span ref={ref}>{plain ? String(n) : n.toLocaleString("en-IN")}</span>;
}
