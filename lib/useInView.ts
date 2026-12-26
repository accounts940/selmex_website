import { useEffect, useState, type RefObject } from "react";

/** True while the element is on screen (amount: how much of it must show). With `once` it stays true. */
export default function useInView(ref: RefObject<Element | null>, { amount = 0, once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const on = entries[entries.length - 1].isIntersecting;
        setInView(on);
        if (on && once) io.disconnect();
      },
      { threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, once]);
  return inView;
}
