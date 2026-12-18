/** Background layer that drifts slower than the page while the top of the page scrolls away (CSS, see .parallax-bg). */
export default function ParallaxLayer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden className={`parallax-bg absolute inset-0 ${className}`}>
      {children}
    </div>
  );
}
