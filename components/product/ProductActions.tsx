"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, FileDown, FlaskConical, Link2 } from "lucide-react";
import { catalogueUrl, waHref } from "@/lib/content";
import { track } from "@/lib/track";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/** Quote / WhatsApp / catalogue / test report / share buttons on a product page */
export default function ProductActions({ name, slug, report = false }: { name: string; slug: string; report?: boolean }) {
  const [copied, setCopied] = useState(false);

  function quote() {
    // pre-select this product in the quote form below, then scroll to it
    window.dispatchEvent(new CustomEvent("selmex:product", { detail: name }));
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: `${name} | Selmex Industries`, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
      track("share_product", { product: slug });
    } catch {}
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
        {report && (
          <Link href={`/products/${slug}/test-report`} className="inline-flex items-center gap-2 text-navy transition-colors hover:text-red">
            <FlaskConical className="size-4" /> Test report
          </Link>
        )}
        <button onClick={share} className="inline-flex items-center gap-2 text-navy transition-colors hover:text-red">
          {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
          {copied ? "Link copied" : "Share product"}
        </button>
      </div>
    </div>
  );
}
