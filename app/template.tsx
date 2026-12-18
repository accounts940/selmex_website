"use client";

import { usePathname } from "next/navigation";

/** Every page change: the new page settles in softly (see .page-enter). The key replays it between products too. */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // no fade on the printable catalogue: the PDF printer would capture it half-faded
  if (pathname.startsWith("/catalogue")) return <>{children}</>;
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
