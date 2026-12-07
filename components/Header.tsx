"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import { company, nav } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* utility bar */}
      <div
        className={`overflow-hidden bg-gradient-to-r from-navy-ink via-navy-deep to-navy text-white/80 transition-[max-height] duration-300 ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-5 text-xs sm:px-8">
          <span className="hidden sm:block">Corporate Office: Karol Bagh, New Delhi &nbsp;·&nbsp; Plant: Bahadurgarh, Haryana</span>
          <div className="flex items-center gap-6">
            <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
              <Phone className="size-3.5" /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-3.5" /> {company.email}
            </a>
          </div>
        </div>
      </div>

      {/* main bar */}
      <div
        className={`border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ${
          scrolled
            ? "border-white/60 bg-white/75 shadow-[0_10px_30px_-18px_rgba(25,28,104,0.35)]"
            : "border-white/40 bg-white/85"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Selmex Industries home" className="flex items-center gap-3">
            <Image src="/selmex-logo.png" alt="Selmex" width={1266} height={482} priority className="h-10 w-auto" />
            <span className="hidden border-l border-line pl-3 leading-tight lg:block">
              <span className="block font-display text-sm font-semibold text-navy">Selmex Industries</span>
              <span className="block text-[0.68rem] text-muted">Private Limited</span>
            </span>
          </Link>

          <nav className="hidden h-full items-center gap-8 md:flex">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex h-full items-center text-sm font-medium transition-colors ${
                    active ? "text-navy" : "text-muted hover:text-navy"
                  }`}
                >
                  {item.label}
                  {active && <motion.span layoutId="nav-line" className="absolute inset-x-0 bottom-0 h-[2px] bg-red" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#quote"
              className="btn-shine hidden rounded-md bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(225,35,43,0.8)] transition-colors hover:bg-red-deep sm:inline-flex"
            >
              Request a Quote
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-md border border-line text-navy md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-line bg-white md:hidden"
            >
              <div className="px-5 py-3">
                {nav.map((item) => (
                  <Link key={item.href} href={item.href} className="block border-b border-line py-3.5 font-medium text-navy last:border-0">
                    {item.label}
                  </Link>
                ))}
                <Link href="/#quote" className="mt-3 block rounded-md bg-red px-4 py-3 text-center font-semibold text-white">
                  Request a Quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
