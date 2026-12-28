/** Lets a component replay the fade-in of an element that is shown again (RevealObserver.tsx fills this in). */
export const reveal: { watch: (el: Element) => void } = { watch: (el) => el.setAttribute("data-in", "") };
