"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number; x?: number };

/** Fade + lift into view, once. Animates only opacity and transform, so it stays smooth while scrolling. */
export default function Reveal({ delay = 0, y = 24, x = 0, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, transform: `translate(${x}px, ${y}px)` }}
      whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Image wipe-in: the frame opens upward while the photo settles from a slight zoom. */
export function RevealImage({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ clipPath: "inset(18% 0% 0% 0%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease, delay }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ transform: "scale(1.15)" }}
        whileInView={{ transform: "scale(1)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease, delay }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Small section label. */
export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease }}
      className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] ${
        dark ? "text-white/75" : "text-red"
      }`}
    >
      <span className={`h-[2px] w-8 rounded-full ${dark ? "bg-red" : "bg-gradient-to-r from-red to-blue"}`} />
      {children}
    </motion.span>
  );
}

/** Section heading with word-by-word masked reveal. */
export function H2({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  const cls = `mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[2.6rem] text-balance ${
    dark ? "text-white" : "text-ink"
  } ${className}`;
  if (typeof children !== "string") return <h2 className={cls}>{children}</h2>;
  const words = children.split(" ");
  return (
    <motion.h2
      className={cls}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.045 }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { transform: "translateY(105%)" }, show: { transform: "translateY(0%)" } }}
            transition={{ duration: 0.8, ease }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.h2>
  );
}
