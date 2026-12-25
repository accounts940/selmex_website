"use client";

import { useEffect, useRef, useState } from "react";

/** Chapter buttons for "Our journey": stay on screen while you read, show the chapter you are in, and glide to a chapter when tapped. */
export default function JourneyNav({ chapters }: { chapters: { id: string; no: string; title: string }[] }) {
  const [active, setActive] = useState(chapters[0].id);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id || chapters[0].id);
          // scrolled back above the first chapter
          else if (e.target.id === chapters[0].id && e.boundingClientRect.top > window.innerHeight * 0.35) setActive(chapters[0].id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    // the heading and numbers above the chapters count as the start
    const start = document.querySelector("[data-journey-start]");
    if (start) io.observe(start);
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the chapters never change
  }, []);

  // phones: keep the current chapter button in view
  useEffect(() => {
    const ul = list.current;
    const a = ul?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (ul && a && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Journey chapters" className="sticky top-[72px] z-20 -mx-5 bg-white/95 px-5 py-3 sm:-mx-8 sm:px-8">
      <ul ref={list} className="flex gap-2 overflow-x-auto [scrollbar-width:none] lg:justify-center [&::-webkit-scrollbar]:hidden">
        {chapters.map((c) => {
          const on = c.id === active;
          return (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                aria-current={on ? "step" : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ring-1 transition-colors duration-300 ${
                  on ? "bg-navy text-white ring-navy" : "bg-white text-ink ring-black/[0.07] hover:text-red hover:ring-red/30"
                }`}
              >
                <span className={`font-display font-semibold ${on ? "text-[#ff8a8f]" : "text-red"}`}>{c.no}</span>
                {c.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
