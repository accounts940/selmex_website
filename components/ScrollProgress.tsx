/** Thin red→blue reading-progress bar at the very top of the page (driven by CSS, see .scroll-progress). */
export default function ScrollProgress() {
  return <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-red via-red to-blue" />;
}
