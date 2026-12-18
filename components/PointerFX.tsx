"use client";

import { useEffect, useRef } from "react";

const TILT = 6; // degrees
const FLAT = "perspective(1000px) rotateX(0deg) rotateY(0deg)";

/**
 * Movement and tap effects for the whole site: a soft light that follows the mouse, cards (.tilt-card) that lean
 * towards it, a highlight that slides over the glass, and a ring plus a springy press wherever you click or tap.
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

    const tap = (cx: number, cy: number, t: Element) => {
      const ring = document.createElement("span");
      ring.className = "tap-ring";
      ring.style.left = `${cx}px`;
      ring.style.top = `${cy}px`;
      document.body.appendChild(ring);
      ring.animate(
        [{ transform: "scale(.15)", opacity: 1 }, { opacity: 0.75, offset: 0.4 }, { transform: "scale(1)", opacity: 0 }],
        { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" },
      ).onfinish = () => ring.remove();

      const tapped = t.closest<HTMLElement>(".tilt-card");
      const el = t.closest<HTMLElement>("button") ?? tapped ?? t.closest<HTMLElement>("a");
      const dip = el && el === tapped ? 0.975 : 0.95;
      el?.animate([{ scale: 1 }, { scale: dip, offset: 0.28 }, { scale: 1.015, offset: 0.65 }, { scale: 1 }], { duration: 480, easing: "ease-out" });
    };

    // mouse: at once. Touch: when the finger lifts without having scrolled
    let back = 0;
    let down: { x: number; y: number } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (e.pointerType === "mouse") tap(e.clientX, e.clientY, e.target as Element);
      else down = { x: e.clientX, y: e.clientY };
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      const still = Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12;
      down = null;
      if (!still) return;
      const t = e.target as Element;
      tap(e.clientX, e.clientY, t);
      tilt(t.closest<HTMLElement>(".tilt-card"), e);
      clearTimeout(back);
      back = window.setTimeout(() => tilt(null), 260);
    };
    const onCancel = () => (down = null);

    const root = document.documentElement;
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onCancel, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      clearTimeout(back);
      clearTimeout(timer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={glow} aria-hidden className="pointer-light" />;
}
