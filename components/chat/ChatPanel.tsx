"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageSquareText, SendHorizontal, X } from "lucide-react";
import { act, answer, isQuestion, productIn, welcome, type Chip, type ChatLink, type Reply } from "@/lib/chat";
import { featuredProducts, productBySlug } from "@/lib/content";
import { reducedMotion } from "@/lib/motion";
import { track } from "@/lib/track";
import ChatEnquiry from "@/components/chat/ChatEnquiry";

export type ChatPanelProps = { open: boolean; onClose: () => void; reports: string[] };

type Message = { id: number; from: "visitor" | "assistant"; reply: Reply; form?: { product: string; message: string } };
/** the enquiry asks two short questions before the contact details */
type Enquiry = { step: "product" | "need"; product?: string; message: string };

const NOT_SURE = "Not sure / multiple products";
const phone = () => window.matchMedia("(max-width: 639px)").matches;

export default function ChatPanel({ open, onClose, reports }: ChatPanelProps) {
  const pathname = usePathname();
  const onProduct = pathname.match(/^\/products\/([\w-]+)/)?.[1];
  const product = useRef<string | undefined>(undefined); // what the talk is about
  const pending = useRef<string | undefined>(undefined);
  const enquiry = useRef<Enquiry | null>(null);
  const nextId = useRef(1);
  const timer = useRef(0);

  const ctx = () => ({ product: product.current, pending: pending.current, reports });
  const [messages, setMessages] = useState<Message[]>(() => [{ id: 0, from: "assistant", reply: welcome({ product: onProduct, reports }) }]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");

  const box = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  // opening another product page changes what "it" means; a chat that has not started greets with that product
  useEffect(() => {
    product.current = onProduct ?? product.current;
    pending.current = undefined;
    setMessages((m) => (m.length === 1 ? [{ ...m[0], reply: welcome({ product: onProduct, reports }) }] : m));
  }, [onProduct, reports]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // computers: ready to type. Phones: no keyboard until the visitor taps the box.
  useEffect(() => {
    if (!open) return;
    if (phone()) box.current?.focus({ preventScroll: true });
    else input.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // phones: the window fills the space above the keyboard
  useEffect(() => {
    const view = window.visualViewport;
    const el = box.current;
    if (!open || !view || !el) return;
    const fit = () => {
      el.style.height = phone() ? `${view.height}px` : "";
      el.style.top = phone() ? `${view.offsetTop}px` : "";
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
    };
  }, [open]);

  // keep the last question and the start of its answer in view
  useLayoutEffect(() => {
    const el = log.current;
    if (!el || (messages.length === 1 && !typing)) return;
    const asked = [...el.querySelectorAll<HTMLElement>("[data-visitor]")].pop();
    const last = messages[messages.length - 1];
    const top = last.from === "assistant" && asked ? Math.min(asked.offsetTop - 16, el.scrollHeight) : el.scrollHeight;
    el.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [messages, typing]);

  const add = (m: Omit<Message, "id">) => setMessages((list) => [...list, { ...m, id: nextId.current++ }]);

  /** show the answer after a very short pause, so the eye can follow */
  const say = (reply: Reply, form?: Message["form"]) => {
    clearTimeout(timer.current);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      add({ from: "assistant", reply, form });
    }, 320);
  };

  const askNeed = (e: Enquiry) => {
    enquiry.current = { ...e, step: "need" };
    say({ text: [`${e.product ? `${productBySlug(e.product)!.name}, noted. ` : ""}What size and quantity do you need? For example: 48 mm × 65 m, 500 rolls a month.`], chips: [{ label: "Not sure yet", act: "enquiry:skip" }, { label: "Cancel", act: "enquiry:cancel" }] });
  };
  const askDetails = (e: Enquiry) => {
    enquiry.current = null;
    say({ text: ["Thank you. Please add your contact details, and our sales team will reply with a quotation."] }, { product: e.product ? productBySlug(e.product)!.name : NOT_SURE, message: e.message });
  };

  const startEnquiry = (q: NonNullable<Reply["quote"]>) => {
    const e: Enquiry = { step: "product", product: q.product, message: q.message ?? "" };
    track("chat_enquiry_started", { product: q.product ?? "", page: pathname });
    if (/^Question: /.test(e.message)) return askDetails(e);
    if (e.product && /\d/.test(e.message)) return askDetails(e);
    if (e.product) return askNeed(e);
    enquiry.current = e;
    say({
      text: ["Which product do you need? Type its name or pick one."],
      chips: [...featuredProducts.map((p): Chip => ({ label: p.name, act: `enquiry:${p.slug}` })), { label: "Not sure", act: "enquiry:unsure" }, { label: "Cancel", act: "enquiry:cancel" }],
    });
  };

  const show = (reply: Reply) => {
    if (reply.product) product.current = reply.product;
    pending.current = reply.pending;
    if (reply.quote) startEnquiry(reply.quote);
    else say(reply);
  };

  const join = (a: string, b: string) => [a.trim(), b.trim()].filter(Boolean).join("\n");

  function send(raw: string) {
    const q = raw.trim().slice(0, 500);
    if (!q) return;
    setText("");
    add({ from: "visitor", reply: { text: [q] } });
    const e = enquiry.current;
    if (e && /^(cancel|stop|no|exit)\b/i.test(q)) return enquiryStep("cancel");
    if (e && !isQuestion(q)) {
      if (e.step === "need") return askDetails({ ...e, message: join(e.message, q) });
      const slug = productIn(q);
      const next = { ...e, product: slug, message: join(e.message, q) };
      return slug && !/\d/.test(q) ? askNeed({ ...next, message: e.message }) : /\d/.test(q) ? askDetails(next) : askNeed(next);
    }
    enquiry.current = null; // a question in between: answer it first
    show(answer(q, ctx()));
  }

  function enquiryStep(step: string) {
    const e = enquiry.current;
    if (!e || step === "cancel") {
      enquiry.current = null;
      return say({ text: ["No problem. Ask me anything about our products."], chips: [{ label: "See all products", act: "categories" }, { label: "Get a quote", act: "quote:" }] });
    }
    if (step === "skip") return askDetails(e);
    askNeed({ ...e, product: step === "unsure" ? undefined : step });
  }

  function press(c: Chip) {
    add({ from: "visitor", reply: { text: [c.label] } });
    if (c.act?.startsWith("enquiry:")) return enquiryStep(c.act.slice(8));
    enquiry.current = null;
    show(c.act ? act(c.act, ctx()) : answer(c.ask ?? c.label, ctx()));
  }

  const sent = useCallback((name: string) => {
    add({ from: "assistant", reply: { text: [`Thank you, ${name}. Your enquiry has been sent to our sales team. We typically respond within one business day.`], chips: [{ label: "Ask another question", act: "categories" }] } });
  }, []);

  const lastId = messages[messages.length - 1].id;

  return (
    <div
      ref={box}
      role="dialog"
      aria-label="Selmex chat assistant"
      tabIndex={-1}
      data-open={open ? "" : undefined}
      inert={!open}
      className="chat-panel fixed inset-x-0 top-0 z-[70] flex h-dvh flex-col overflow-hidden bg-white outline-none sm:inset-x-auto sm:bottom-5 sm:right-5 sm:top-auto sm:h-[min(640px,calc(100dvh-2.5rem))] sm:w-[400px] sm:rounded-xl sm:border sm:border-line sm:shadow-[0_30px_70px_-24px_rgba(16,18,74,0.5)] print:hidden"
    >
      <div className="flex shrink-0 touch-none items-center gap-3 border-b-2 border-red bg-gradient-to-br from-navy to-navy-ink px-4 py-3.5 text-white">
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10">
          <MessageSquareText className="size-5" strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[1.05rem] font-semibold leading-tight">Selmex Assistant</p>
          <p className="mt-0.5 text-[0.8rem] text-white/75">Automated answers from our website</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat" className="grid size-11 shrink-0 place-items-center rounded-md text-white/85 transition-colors hover:bg-white/10 hover:text-white">
          <X className="size-5" />
        </button>
      </div>

      <div ref={log} role="log" aria-live="polite" className="relative flex-1 space-y-4 overflow-y-auto overscroll-contain bg-surface px-4 py-5 [scrollbar-color:#c3c8d8_transparent] [scrollbar-width:thin]">
        {messages.map((m) =>
          m.from === "visitor" ? (
            <p key={m.id} data-visitor className="chat-in ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-lg rounded-br-sm bg-navy px-3.5 py-2.5 text-[0.93rem] leading-relaxed text-white">
              {m.reply.text[0]}
            </p>
          ) : (
            <div key={m.id} className="chat-in">
              <Answer reply={m.reply} onLink={() => phone() && onClose()} />
              {m.form && <ChatEnquiry {...m.form} onSent={sent} onLink={() => phone() && onClose()} />}
              {m.id === lastId && !typing && m.reply.chips && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.reply.chips.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => press(c)}
                      className={`min-h-10 rounded-md border px-3.5 py-2 text-left text-[0.86rem] font-medium leading-snug transition-colors ${
                        c.act?.startsWith("quote:") ? "border-red bg-red text-white hover:bg-red-deep" : "border-navy/25 bg-white text-navy hover:border-navy hover:bg-blue-soft"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ),
        )}
        {typing && (
          <div role="status" aria-label="Finding the answer" className="flex w-fit gap-1.5 rounded-lg rounded-bl-sm border border-line bg-white px-4 py-3.5">
            {[0, 0.15, 0.3].map((d) => (
              <span key={d} className="chat-dot size-1.5 rounded-full bg-navy" style={{ animationDelay: `${d}s` }} />
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(text);
        }}
        className="shrink-0 border-t border-line bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={input}
            rows={1}
            value={text}
            maxLength={500}
            enterKeyHint="send"
            aria-label="Type your question"
            placeholder="Type your question"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(text);
              }
            }}
            className="field-sizing-content max-h-28 min-h-11 flex-1 resize-none rounded-md border border-line bg-white px-3.5 py-2.5 text-base leading-snug text-ink outline-none transition placeholder:text-muted/70 focus:border-navy focus:ring-2 focus:ring-navy/10 sm:text-[0.95rem]"
          />
          <button type="submit" aria-label="Send" disabled={!text.trim()} className="grid size-11 shrink-0 place-items-center rounded-md bg-red text-white transition-colors hover:bg-red-deep disabled:bg-line disabled:text-muted">
            <SendHorizontal className="size-5" />
          </button>
        </div>
        <p className="mt-2 text-center text-[0.72rem] text-muted">Please confirm important details with our sales team.</p>
      </form>
    </div>
  );
}

function Answer({ reply: r, onLink }: { reply: Reply; onLink: () => void }) {
  if (!r.text.length && !r.title && !r.rows && !r.list) return null;
  return (
    <div className="w-fit max-w-[94%] break-words rounded-lg rounded-bl-sm border border-line bg-white px-4 py-3 text-[0.93rem] leading-relaxed text-ink/90">
      {r.about && <p className="text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-red">{r.about}</p>}
      {r.title && <p className="font-display text-[1.02rem] font-semibold leading-snug text-navy-ink">{r.title}</p>}
      {r.text.map((t, i) => (
        <p key={i} className={i || r.title ? "mt-1.5" : ""}>{t}</p>
      ))}
      {r.list && (
        <ul className="mt-2 space-y-1.5">
          {r.list.map((x) => (
            <li key={x} className="relative pl-4 before:absolute before:left-0 before:top-[0.62em] before:size-1.5 before:rounded-full before:bg-red">{x}</li>
          ))}
        </ul>
      )}
      {!!r.rows?.length && (
        <dl className="mt-2.5 divide-y divide-line border-t border-line text-[0.88rem]">
          {r.rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[38%_1fr] gap-3 py-2">
              <dt className="font-medium text-muted">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {!!r.links?.length && (
        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1">
          {r.links.map((l) => (
            <AnswerLink key={l.href} link={l} onLink={onLink} />
          ))}
        </div>
      )}
    </div>
  );
}

function AnswerLink({ link: { label, href }, onLink }: { link: ChatLink; onLink: () => void }) {
  const cls = "inline-flex items-center gap-1 py-1 text-[0.88rem] font-semibold text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:text-red";
  if (href.startsWith("/") && !href.endsWith(".pdf")) return <Link href={href} onClick={onLink} className={cls}>{label}</Link>;
  const place = { place: "chat", page: typeof window === "undefined" ? "" : window.location.pathname };
  const onClick = () => {
    if (href.startsWith("https://wa.me")) track("whatsapp_click", place);
    else if (href.startsWith("tel:")) track("phone_click", place);
    else if (href.startsWith("mailto:")) track("email_click", place);
    else if (href.endsWith(".pdf")) track("catalogue_download", place);
    else track("directions_click", place);
  };
  const newTab = /^https|\.pdf$/.test(href);
  return (
    <a href={href} onClick={onClick} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {label}
      {newTab && <ArrowUpRight className="size-3.5" />}
    </a>
  );
}
