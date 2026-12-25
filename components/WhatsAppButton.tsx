"use client";

import { waHref } from "@/lib/content";
import { track } from "@/lib/track";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppButton() {
  return (
    <a
      href={waHref("Hello Selmex, I'd like a quote for packaging tapes.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Selmex on WhatsApp"
      onClick={() => track("whatsapp_click", { place: "floating_button", page: window.location.pathname })}
      style={{ "--ry": "12px", animation: "rv-now .5s ease-out 1.2s backwards" } as React.CSSProperties}
      className="fixed bottom-5 right-5 z-50 grid size-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
