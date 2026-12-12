"use client";

import { motion } from "framer-motion";
import { waHref } from "@/lib/content";
import { track } from "@/lib/track";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={waHref("Hello Selmex, I'd like a quote for packaging tapes.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Selmex on WhatsApp"
      onClick={() => track("whatsapp_click", { place: "floating_button", page: window.location.pathname })}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="fixed bottom-5 right-5 z-50 grid size-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="size-7" />
    </motion.a>
  );
}
