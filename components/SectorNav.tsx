"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/Icon";

/** Sticky glass bar of sectors; highlights the one in view. */
export default function SectorNav({ items }: { items: { slug: string; name: string; icon: string }[] }) {
  const [active, setActive] = useState(items[0]?.slug);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (v) setActive(v.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  // keep the active pill visible on small screens
  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <div className="sticky top-[4.5rem] z-30 -mx-5 px-5 py-3 sm:-mx-8 sm:px-8 lg:top-[5.25rem]">
      <div
        ref={bar}
        className="glass-light flex gap-1 overflow-x-auto rounded-xl p-1.5 shadow-[0_12px_30px_-18px_rgba(25,28,104,0.45)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((s) => (
          <a
            key={s.slug}
            data-slug={s.slug}
            href={`#${s.slug}`}
            className={`relative flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              active === s.slug ? "text-white" : "text-navy hover:text-red"
            }`}
          >
            {active === s.slug && (
              <motion.span
                layoutId="sector-pill"
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-navy to-navy-deep shadow-md"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <Icon name={s.icon} className="relative size-4" strokeWidth={1.8} />
            <span className="relative whitespace-nowrap">{s.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
