"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { reducedMotion, spring } from "@/lib/motion";

type Box = { x: number; y: number; w: number; h: number };
/** where the pill was last: its button, the place it was coming from (seen from that button) and when it set off */
export type PillTrack = { tab: HTMLElement; from: Box | null; start: number } | null;

const TIME = 0.48; // seconds until the spring has settled
const STEPS = 24;
const at = (t: number) => (t >= TIME ? 1 : spring(t, 380, 32));
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Navy pill behind the chosen button. It glides over from the button that was chosen before. */
export default function GlidePill({ track }: { track: RefObject<PillTrack> }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const tab = el?.parentElement;
    const last = track.current;
    if (!el || !tab || last?.tab === tab) return;
    track.current = { tab, from: null, start: 0 };
    if (!last || reducedMotion()) return;
    const to = tab.getBoundingClientRect();
    const old = last.tab.getBoundingClientRect();
    if (!to.width || !old.width) return;
    // still gliding: carry on from where it is now
    const p = last.from ? at((performance.now() - last.start) / 1000) : 1;
    const f = last.from ?? { x: 0, y: 0, w: old.width, h: old.height };
    const from: Box = {
      x: old.left + mix(f.x, 0, p) - to.left,
      y: old.top + mix(f.y, 0, p) - to.top,
      w: mix(f.w, old.width, p),
      h: mix(f.h, old.height, p),
    };
    track.current = { tab, from, start: performance.now() };
    const frames = Array.from({ length: STEPS + 1 }, (_, i) => {
      const s = i === STEPS ? 1 : at((i / STEPS) * TIME);
      const sx = mix(from.w, to.width, s) / to.width;
      const sy = mix(from.h, to.height, s) / to.height;
      return {
        transform: `translate(${mix(from.x, 0, s)}px, ${mix(from.y, 0, s)}px) scale(${sx}, ${sy})`,
        borderRadius: `${8 / sx}px / ${8 / sy}px`, // keeps the corners round while it stretches
      };
    });
    el.animate(frames, { duration: TIME * 1000 });
  });
  return <span ref={ref} className="absolute inset-0 origin-top-left rounded-lg bg-gradient-to-r from-navy to-navy-deep shadow-md" />;
}
