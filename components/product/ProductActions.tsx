"use client";

import Link from "next/link";
import { ArrowRight, Download, FileDown, FlaskConical } from "lucide-react";
import { catalogueUrl, waHref } from "@/lib/content";
import { track } from "@/lib/track";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/** Quote / WhatsApp / catalogue / test report buttons on a product page */
export default function ProductActions({ name, slug, reportPdf, sheet }: { name: string; slug: string; reportPdf?: string; /** data sheet instead of a test report */ sheet?: boolean }) {
  function quote() {
    // pre-select this product in the quote form below, then scroll to it
    window.dispatchEvent(new CustomEvent("selmex:product", { detail: name }));
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="mt-9">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={quote}
          className="btn-shine group inline-flex items-center gap-2 rounded-md bg-red px-6 py-3.5 font-semibold text-white shadow-[0_8px_20px_-10px_rgba(225,35,43,0.8)] transition-colors hover:bg-red-deep"
        >
          Request bulk quote
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
        <a
          href={waHref(`Hello Selmex, I'd like a price for ${name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { product: slug, place: "product_page" })}
          className="inline-flex items-center gap-2 rounded-md border border-[#25D366]/40 bg-white px-6 py-3.5 font-semibold text-[#128C4B] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/5"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
        <a
          href={catalogueUrl}
          download
          className="inline-flex items-center gap-2 text-navy transition-colors hover:text-red"
        >
          <FileDown className="size-4" /> Download catalogue (PDF)
        </a>
        {reportPdf && (
          <span className="inline-flex items-center gap-3">
            <Link href={`/products/${slug}/test-report`} className="inline-flex items-center gap-2 text-navy transition-colors hover:text-red">
              <FlaskConical className="size-4" /> {sheet ? "Data sheet" : "Test report"}
            </Link>
            <a
              href={reportPdf}
              download
              aria-label={`Download ${name} ${sheet ? "data sheet" : "test report"} (PDF)`}
              className="inline-flex items-center gap-1.5 border-l border-navy/20 pl-3 text-navy transition-colors hover:text-red"
            >
              <Download className="size-4" /> PDF
            </a>
          </span>
        )}
      </div>
    </div>
  );
}
