"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Background layer that drifts slower than the page while the top of the page scrolls away. */
export default function ParallaxLayer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const scale = useTransform(scrollY, [0, 700], [1.04, 1.12]);
  return (
    <motion.div aria-hidden className={`absolute inset-0 will-change-transform ${className}`} style={reduce ? undefined : { y, scale }}>
      {children}
    </motion.div>
  );
}
