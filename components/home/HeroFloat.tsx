"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { reducedMotion } from "@/lib/motion";

/** Gentle mouse parallax: the panel floats a few pixels away from the mouse on a soft spring, then rests. */
export default function HeroFloat({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("section");
    if (!el || !area || reducedMotion()) return;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const speed = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      // small fixed steps keep the spring the same on slow and fast screens
      for (let t = dt; t > 0; t -= 0.004) {
        const h = Math.min(t, 0.004);
        for (const k of ["x", "y"] as const) {
          speed[k] += (60 * (target[k] - pos[k]) - 18 * speed[k]) * h;
          pos[k] += speed[k] * h;
        }
      }
      const rest = (["x", "y"] as const).every((k) => Math.abs(target[k] - pos[k]) < 0.01 && Math.abs(speed[k]) < 0.05);
      if (rest) Object.assign(pos, target);
      el.style.transform = `translate(${pos.x.toFixed(3)}px, ${pos.y.toFixed(3)}px)`;
      frame = rest ? 0 : requestAnimationFrame(step);
    };
    const onMove = (e: MouseEvent) => {
      if (!el.offsetWidth) return; // hidden on phones and tablets
      target.x = 18 - (e.clientX / window.innerWidth) * 36;
      target.y = 18 - (e.clientY / window.innerHeight) * 36;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    area.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("mousemove", onMove);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
