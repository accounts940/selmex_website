import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

/*
 * Fade-in effects for the whole site. These are plain elements: the movement is in globals.css (.rv…) and
 * RevealObserver starts it when an element scrolls into view, once. No animation library, so pages with many
 * sections still open quickly.
 */

/** the site's easing, for the few components that still animate with framer-motion */
export const ease = [0.22, 1, 0.36, 1] as const;

const vars = (v: Record<string, string>, style?: CSSProperties) => ({ ...v, ...style }) as CSSProperties;

type Props = ComponentPropsWithoutRef<"div"> & {
  delay?: number;
  y?: number;
  x?: number;
  /** play as soon as the page opens (top of the page), without waiting for any script */
  now?: boolean;
};

/** Fade + lift into view, once. Animates only opacity and transform, so it stays smooth while scrolling. */
export default function Reveal({ delay = 0, y = 24, x = 0, now = false, className = "", style, children, ...rest }: Props) {
  return (
    <div
      {...rest}
      data-rv={now ? undefined : "60"}
      className={`${now ? "rv-now" : "rv"} ${className}`}
      style={vars({ "--rx": `${x}px`, "--ry": `${y}px`, "--rd": `${delay}s` }, style)}
    >
      {children}
    </div>
  );
}

/** Image wipe-in: the frame opens upward while the photo settles from a slight zoom. */
export function RevealImage({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div data-rv="80" className={`rv-image relative overflow-hidden ${className}`} style={vars({ "--rd": `${delay}s` })}>
      <div className="rv-zoom absolute inset-0">{children}</div>
    </div>
  );
}

/** Small section label. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      data-rv="0"
      className={`rv inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] ${
        dark ? "text-white/75" : "text-red"
      }`}
      style={vars({ "--rx": "-12px", "--ry": "0px" })}
    >
      <span className={`h-[2px] w-8 rounded-full ${dark ? "bg-red" : "bg-gradient-to-r from-red to-blue"}`} />
      {children}
    </span>
  );
}

/** Section heading with word-by-word masked reveal. */
export function H2({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  const cls = `mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[2.6rem] text-balance ${
    dark ? "text-white" : "text-ink"
  } ${className}`;
  if (typeof children !== "string") return <h2 className={cls}>{children}</h2>;
  const words = children.split(" ");
  return (
    <h2 data-rv="60" className={cls}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span className="rv-word inline-block" style={vars({ "--rd": `${(i * 0.045).toFixed(3)}s` })}>
            {w}
          </span>
          {/* a non-breaking space: a normal one would disappear at the end of an inline-block */}
          {i < words.length - 1 && "\u00a0"}
        </span>
      ))}
    </h2>
  );
}
