"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { stagger, useAnimate } from "framer-motion";

/** in-out curve: starts gently, glides, lands softly */
const glide = [0.65, 0, 0.35, 1] as const;
const COVER = 0.55;
const REVEAL = 0.7;

/**
 * Page change as three Selmex tapes: they roll across the screen (navy, printed white, red),
 * the new page loads underneath, then they peel away to the other side.
 * Internal link clicks are intercepted so the cover plays before navigation.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const state = useRef<"idle" | "covering" | "covered">("idle");
  const pending = useRef<string | null>(null);

  const reveal = useCallback(async () => {
    pending.current = null;
    // wait until the cover has fully landed
    while (state.current === "covering") await new Promise((r) => setTimeout(r, 30));
    if (state.current !== "covered") return;
    state.current = "covering"; // lock while peeling
    await new Promise((r) => setTimeout(r, 80));
    await animate(".tape", { x: "115%" }, { duration: REVEAL, ease: glide, delay: stagger(0.07, { from: "last" }) });
    const el = scope.current;
    el.style.visibility = "hidden";
    el.style.pointerEvents = "none";
    animate(".tape", { x: "-115%" }, { duration: 0 });
    state.current = "idle";
  }, [animate, scope]);

  // intercept internal navigation
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (/\.(pdf|png|jpe?g|webp|xml|txt)$/i.test(url.pathname)) return;
      if (url.pathname === location.pathname) return; // same page (#quote etc.) — smooth scroll handles it
      if (url.pathname.startsWith("/catalogue")) return;

      e.preventDefault();
      if (state.current !== "idle") return;
      state.current = "covering";
      const href = url.pathname + url.search + url.hash;
      pending.current = url.pathname;
      router.prefetch(href);

      const el = scope.current;
      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";
      await animate(".tape", { x: ["-115%", "0%"] }, { duration: COVER, ease: glide, delay: stagger(0.07) });
      state.current = "covered";
      router.push(href);
      // safety: never leave the cover up if a navigation stalls
      setTimeout(() => {
        if (pending.current === url.pathname) reveal();
      }, 8000);
    };

    document.addEventListener("click", onClick, true); // capture: runs before Next's Link handler
    return () => document.removeEventListener("click", onClick, true);
  }, [animate, router, scope, reveal]);


  // new page is in — peel the tapes off
  useEffect(() => {
    if (pending.current && pathname === pending.current) reveal();
  }, [pathname, reveal]);

  return (
    <div
      ref={scope}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
      style={{ visibility: "hidden" }}
    >
      {/* tilted stack of three tapes, oversized so the corners stay covered */}
      <div className="absolute left-1/2 top-1/2 flex w-[170vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[9deg] flex-col">
        <Tape className="bg-gradient-to-b from-[#232789] via-navy-deep to-navy-ink" />
        <Tape className="bg-[#f4f5f9]" printed />
        <Tape className="bg-gradient-to-b from-[#ef3a41] via-red to-red-deep" />
      </div>

    </div>
  );
}

function Tape({ className, printed = false }: { className: string; printed?: boolean }) {
  return (
    <div className={`tape relative h-[46vmax] w-full ${className}`} style={{ transform: "translateX(-115%)" }}>
      {/* glossy film highlight */}
      <div className="absolute inset-x-0 top-0 h-[18%] bg-gradient-to-b from-white/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-black/15 to-transparent" />
      {/* printed logo, like Selmex branded tape */}
      {printed && (
        <div
          className="absolute inset-0 opacity-90"
          style={{ backgroundImage: "url(/selmex-logo.png)", backgroundRepeat: "repeat-x", backgroundSize: "auto 16%", backgroundPosition: "0 50%" }}
        />
      )}
      {/* leading edge: the roll, shaded like a cylinder */}
      <div className="absolute inset-y-0 right-0 w-[7vmax] translate-x-full rounded-r-[3vmax] bg-[linear-gradient(90deg,rgba(0,0,0,0.25),rgba(255,255,255,0.35)_45%,rgba(0,0,0,0.35))] mix-blend-multiply" />
    </div>
  );
}
