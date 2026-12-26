/*
 * Small helpers for movement that CSS alone cannot do. They use the browser's own animation engine (Web Animations),
 * so no animation library has to be downloaded.
 */

/** the site's easing */
export const EASE = "cubic-bezier(.22,1,.36,1)";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Position (0 → 1) of a spring t seconds after it is let go. */
export function spring(t: number, stiffness: number, damping: number) {
  const w = Math.sqrt(stiffness);
  const z = damping / (2 * w);
  if (z < 1) {
    const d = w * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t));
  }
  const s = w * Math.sqrt(z * z - 1) || 1e-4;
  const a = -z * w + s;
  const b = -z * w - s;
  return 1 - (b * Math.exp(a * t) - a * Math.exp(b * t)) / (b - a);
}
