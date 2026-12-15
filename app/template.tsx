"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Runs on every page change (Next.js re-mounts templates on navigation):
 * a brand curtain sweeps up and the new page fades in underneath it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  // the printable catalogue is turned into a PDF: no overlay there
  if (reduce || pathname.startsWith("/catalogue")) return <>{children}</>;

  return (
    <>
      {/* curtain: red edge + navy panel with the logo, lifting away */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[70] bg-red"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.75, ease, delay: 0.12 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[71] grid place-items-center bg-gradient-to-br from-navy-ink via-navy-deep to-navy"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.7, ease }}
      >
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="rounded-2xl bg-white px-6 py-4 shadow-2xl"
        >
          <Image src="/selmex-logo.png" alt="" width={1266} height={482} priority className="h-12 w-auto" />
        </motion.div>
      </motion.div>

      {/* page content settles in */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      >
        {children}
      </motion.div>
    </>
  );
}
