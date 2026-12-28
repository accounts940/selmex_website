"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { usePathname } from "next/navigation";
import { MessageSquareText } from "lucide-react";
import { track } from "@/lib/track";
import { leadSource } from "@/lib/leadSource";
import type { ChatPanelProps } from "@/components/chat/ChatPanel";

/** Opens the chat assistant. The chat itself is only downloaded when a visitor reaches for the button, so pages stay as fast as before. */
export default function ChatButton({ reports }: { reports: string[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [Panel, setPanel] = useState<ComponentType<ChatPanelProps> | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const loading = useRef(false);

  // the page comes first: the button is added once the page has opened and the browser is idle
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const add = () => {
      leadSource(); // remember where the visitor came from
      setReady(true);
    };
    const start = window.setTimeout(() => ("requestIdleCallback" in window ? window.requestIdleCallback(add, { timeout: 1500 }) : add()), 1300);
    return () => clearTimeout(start);
  }, []);

  const load = () => {
    if (loading.current) return;
    loading.current = true;
    import("@/components/chat/ChatPanel").then(
      (m) => setPanel(() => m.default),
      () => (loading.current = false), // connection lost: the next tap tries again
    );
  };

  if (!ready || pathname.startsWith("/catalogue")) return null; // printable pages

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label="Open the Selmex chat assistant"
        aria-expanded={open}
        aria-busy={open && !Panel}
        onPointerEnter={load}
        onPointerDown={load}
        onFocus={load}
        onClick={() => {
          load();
          setOpen(true);
          track("chat_opened", { page: pathname });
        }}
        style={{ "--ry": "12px", animation: "rv-now .5s ease-out backwards" } as React.CSSProperties}
        className="fixed bottom-[5.25rem] right-5 z-50 flex h-13 min-w-13 items-center justify-center gap-2.5 rounded-full border border-white/45 bg-navy text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] transition-[scale,background-color] hover:scale-105 hover:bg-navy-deep lg:px-5 print:hidden"
      >
        <MessageSquareText className="size-6" strokeWidth={1.8} />
        <span className="hidden text-sm font-semibold lg:block">Ask Selmex</span>
      </button>
      {Panel && (
        <Panel
          open={open}
          reports={reports}
          onClose={() => {
            setOpen(false);
            button.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </>
  );
}
