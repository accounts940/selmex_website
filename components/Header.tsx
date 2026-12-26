"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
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

  // the red line under the current page slides over from the page you came from
  const line = useRef<HTMLSpanElement>(null);
  const last = useRef<{ left: number; width: number } | null>(null);
  useEffect(() => {
    const box = line.current?.getBoundingClientRect();
    const from = last.current;
    last.current = box && box.width ? { left: box.left, width: box.width } : null;
    if (!from || !box?.width || (from.left === box.left && from.width === box.width)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    line.current?.animate(
      [{ transform: `translateX(${from.left - box.left}px) scaleX(${from.width / box.width})` }, { transform: "none" }],
      { duration: 450, easing: "cubic-bezier(.4,0,.1,1)" },
    );
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* main bar */}
      <div
        className={`border-b backdrop-blur-[14px] backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-white/60 bg-white/75 shadow-[0_10px_30px_-18px_rgba(25,28,104,0.35)]"
            : "border-white/40 bg-white/85"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 sm:px-8 ${
            scrolled ? "h-[72px]" : "h-[72px] sm:h-[88px]"
          }`}
        >
          <Link href="/" aria-label="Selmex Industries home" className={`group flex origin-left items-center gap-3.5 transition-transform duration-300 ease-out ${scrolled ? "sm:scale-[0.84]" : ""}`}>
            <Image
              src="/selmex-logo.png"
              alt="Selmex"
              width={147}
              height={56}
              priority
              className="aspect-[1266/482] h-11 w-auto sm:h-14"
            />
            <span className="hidden border-l-2 border-red/70 pl-3.5 leading-none sm:block md:hidden lg:block">
              <span
                className="block whitespace-nowrap font-display text-lg font-bold tracking-[-0.01em] text-navy xl:text-xl"
              >
                Selmex Industries Pvt. Ltd.
              </span>
              <span className="mt-1.5 block whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-red xl:text-[0.7rem] xl:tracking-[0.14em]">
                {company.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden h-full items-center gap-6 md:flex xl:gap-8">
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
                  {active && <span ref={line} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-red" />}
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
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <div
          className={`absolute inset-x-0 top-full border-t border-line bg-white shadow-[0_30px_40px_-24px_rgba(25,28,104,0.35)] transition-[opacity,transform,visibility] duration-[280ms] ease-[cubic-bezier(.22,1,.36,1)] md:hidden ${
            open ? "visible opacity-100 [transform:translateY(0px)]" : "invisible opacity-0 [transform:translateY(-10px)]"
          }`}
        >
              <div className="px-5 py-3">
                {nav.map((item) => (
                  <Link key={item.href} href={item.href} prefetch={open ? null : false} className="block border-b border-line py-3.5 font-medium text-navy last:border-0">
                    {item.label}
                  </Link>
                ))}
                <Link href="/#quote" prefetch={open ? null : false} className="mt-3 block rounded-md bg-red px-4 py-3 text-center font-semibold text-white">
                  Request a Quote
                </Link>
              </div>
        </div>
      </div>
    </header>
  );
}
