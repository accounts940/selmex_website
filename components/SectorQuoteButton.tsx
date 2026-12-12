"use client";

import { ArrowRight } from "lucide-react";

/** Scrolls to the enquiry form and pre-selects this industry in it. */
export default function SectorQuoteButton({ industry }: { industry: string }) {
  return (
    <a
      href="#quote"
      onClick={() => window.dispatchEvent(new CustomEvent("selmex:industry", { detail: industry }))}
      className="btn-shine group inline-flex items-center gap-2 rounded-md bg-red px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(225,35,43,0.7)] transition-colors hover:bg-red-deep"
    >
      Request a quote
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}
