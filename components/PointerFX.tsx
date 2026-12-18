"use client";

import { useEffect, useRef } from "react";

const TILT = 6; // degrees
const FLAT = "perspective(1000px) rotateX(0deg) rotateY(0deg)";

/**
 * Mouse movement effects for the whole site: a soft light that follows the mouse, cards (.tilt-card) that lean
 * towards it and a highlight that slides over the glass. Clicks and taps have no effect of their own on purpose.
 * This code only sets the target; CSS transitions do the moving on the graphics chip, so it glides even when the
 * page is busy.
 */
export default function PointerFX() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const light = glow.current;
    if (!light || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // the hovered element and its place on the page, measured once when the mouse arrives
    let card: HTMLElement | null = null;
    let cardLight: HTMLElement | null = null;
    let cardBox = { x: 0, y: 0, w: 1, h: 1 };
    let glass: HTMLElement | null = null;
    let glassBox = { x: 0, y: 0, w: 1, h: 1 };
    const measure = (el: HTMLElement, e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + e.pageX - e.clientX, y: r.top + e.pageY - e.clientY, w: r.width, h: r.height };
    };

    const tilt = (next: HTMLElement | null, e?: PointerEvent) => {
      if (next !== card) {
        if (card) card.style.transform = FLAT;
        card = next;
        cardLight = next?.querySelector<HTMLElement>(":scope > .tilt-light") ?? null;
        if (next && e) cardBox = measure(next, e);
      }
      if (!card || !e) return;
      const x = e.pageX - cardBox.x;
      const y = e.pageY - cardBox.y;
      card.style.transform = `perspective(1000px) rotateX(${((0.5 - y / cardBox.h) * 2 * TILT).toFixed(2)}deg) rotateY(${((x / cardBox.w - 0.5) * 2 * TILT).toFixed(2)}deg)`;
      if (cardLight) cardLight.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const follow = (e: PointerEvent) => {
      light.style.opacity = "1";
      light.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const t = e.target as Element;
      tilt(t.closest<HTMLElement>(".tilt-card"), e);
      const next = t.closest<HTMLElement>(".glass-dark, .glass-light, .glass-navy");
      if (next !== glass) {
        glass?.style.removeProperty("--gx");
        glass = next;
        if (next) glassBox = measure(next, e);
      }
      if (glass) {
        glass.style.setProperty("--gx", `${e.pageX - glassBox.x}px`);
        glass.style.setProperty("--gy", `${e.pageY - glassBox.y}px`);
      }
    };
    // a new target about 30 times a second is enough: the transitions fill in every frame between
    let latest: PointerEvent | null = null;
    let timer = 0;
    let lastRun = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      latest = e;
      if (timer) return;
      timer = window.setTimeout(() => {
        timer = 0;
        lastRun = performance.now();
        if (latest) follow(latest);
      }, Math.max(0, 32 - (performance.now() - lastRun)));
    };
    const onLeave = () => {
      clearTimeout(timer);
      timer = 0;
      light.style.opacity = "0";
      tilt(null);
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={glow} aria-hidden className="pointer-light" />;
}
