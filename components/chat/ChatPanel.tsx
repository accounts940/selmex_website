"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageSquareText, SendHorizontal, X } from "lucide-react";
import { act, answer, welcome, type Chip, type ChatLink, type Reply } from "@/lib/chat";
import { addTyped, addWord, askProduct, BACK, begin, CANCEL, complete, formText, maybeName, personIn, personOf, type Details } from "@/lib/chatEnquiry";
import { products } from "@/lib/content";
import { reducedMotion } from "@/lib/motion";
import { track } from "@/lib/track";
import ChatReview from "@/components/chat/ChatReview";

export type ChatPanelProps = { open: boolean; onClose: () => void; reports: string[] };

/** `form`: the enquiry form under this message; there is only one unsent form at a time */
type Message = { id: number; from: "visitor" | "assistant"; reply: Reply; form?: Details; sent?: boolean; done?: boolean };
/** the enquiry: asking for the product, or the form is open */
type Step = "product" | "form";
const HINT = { chat: "Type your question", product: "Type the product name", form: "Type your details or a question" };

/** a question in the middle of the enquiry, not an answer to it ("Will Smith" is a name) */
const asksBack = (t: string) => /\?\s*$/.test(t) || /^\s*(what|which|how|why|when|where|who|do you|can you|can i|are you|is it|is there|kya|kaise)\b/i.test(t);
const greets = (t: string) => /^\s*(hi+|hello+|hey+|namaste|namaskar|good (morning|afternoon|evening))( there| sir| ji)?[\s!.,]*$/i.test(t);
/** a form that was not sent is taken away when a newer one comes or the enquiry is stopped */
const closed = (m: Message): Message => (m.form && !m.sent ? { ...m, form: undefined } : m);
const phone = () => window.matchMedia("(max-width: 639px)").matches;

export default function ChatPanel({ open, onClose, reports }: ChatPanelProps) {
  const pathname = usePathname();
  const onProduct = pathname.match(/^\/products\/([\w-]+)/)?.[1];
  const product = useRef<string | undefined>(undefined); // what the talk is about
  const pending = useRef<string | undefined>(undefined);
  const item = useRef<string | undefined>(undefined); // a special tape without a page of its own
  const yes = useRef<string | undefined>(undefined);
  const known = useRef<Details>({}); // the enquiry so far and who the customer is, so nothing is asked twice
  const [step, setStep] = useState<Step | null>(null);
  const nextId = useRef(1);
  const timer = useRef(0);

  const ctx = () => ({ product: product.current ?? (item.current ? undefined : onProduct), fromPage: !product.current && !item.current, item: item.current, pending: pending.current, yes: yes.current, reports });
  const [messages, setMessages] = useState<Message[]>(() => [{ id: 0, from: "assistant", reply: welcome() }]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");

  const box = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  // opening another product page changes what "it" means
  useEffect(() => {
    if (onProduct && onProduct !== product.current) product.current = item.current = undefined;
    pending.current = undefined;
  }, [onProduct]);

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
    // show the question with its answer; a longer answer moves up until its buttons are visible, but never past its first line
    const end = el.scrollHeight - el.clientHeight;
    const reply = el.lastElementChild as HTMLElement | null;
    const fits = last.from === "assistant" && asked && reply && !last.done;
    const top = fits && last.form ? (complete(last.form) ? end : reply.offsetTop - 16) : fits ? Math.max(asked.offsetTop - 16, Math.min(end, reply.offsetTop - 16)) : end;
    el.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [messages, typing]);

  const add = (m: Omit<Message, "id">) => setMessages((list) => [...(m.form ? list.map(closed) : list), { ...m, id: nextId.current++ }]);

  /** show the answer after a very short pause, so the eye can follow */
  const say = (reply: Reply, form?: Details) => {
    clearTimeout(timer.current);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      add({ from: "assistant", reply, form });
    }, 320);
  };

  /** ask for the product if it is missing, then show the form */
  const goOn = (d: Details, before = "") => {
    known.current = d;
    const about = products.find((p) => p.name === d.product);
    if (about) product.current = about.slug;
    if (d.product) item.current = about ? undefined : d.product;
    if (!d.product && !d.message) {
      setStep("product");
      return say(askProduct(before));
    }
    setStep("form");
    say({ about: d.sample ? "Free sample request" : d.message ? "Message to our team" : "Your enquiry", text: [formText(d, before)] }, d);
  };

  const stop = () => {
    setStep(null);
    setMessages((list) => list.map(closed));
  };

  const show = (reply: Reply, before = "") => {
    if (reply.product || reply.item) {
      product.current = reply.product;
      item.current = reply.item;
    }
    pending.current = reply.pending;
    yes.current = reply.yes;
    if (reply.quote) {
      track("chat_enquiry_started", { product: reply.quote.product ?? "", page: pathname });
      return goOn(begin(reply.quote, known.current), [before, ...reply.text].filter(Boolean).join(" "));
    }
    // the open form moves up, so offer the way back to it and the way out
    say(step === "form" ? { ...reply, chips: [BACK, ...(reply.chips ?? []).filter((c) => c.label !== "Get a quote").slice(0, 8), CANCEL] } : reply);
  };

  const greet = () => say({ text: [`Nice to meet you, ${known.current.name?.split(" ")[0]}. How can I help you?`], chips: welcome().chips });

  function send(raw: string) {
    const q = raw.trim().slice(0, 500);
    if (!q) return;
    setText("");
    add({ from: "visitor", reply: { text: [q] } });
    if (/^\s*(cancel|stop|exit|quit|close)( (it|this|enquiry|enquery|inquiry|the enquiry|my enquiry|form|the form))?[\s.!]*$/i.test(q)) return enquiryButton("cancel");

    if (step === "form") {
      const d = known.current;
      if (greets(q)) return say({ text: ["Hello! Your enquiry is ready above. You can finish it, or ask me anything."], chips: [BACK, CANCEL] });
      if (!asksBack(q)) {
        const { d: now, changed } = addTyped(q, d);
        if (changed) return goOn(now, "Added to your form.");
      }
      const reply = answer(q, ctx());
      if (!reply.unknown) return show(reply);
      const word = asksBack(q) ? undefined : addWord(q, d);
      if (word) return goOn(word, "Added to your form.");
      return goOn({ ...d, note: [d.note, asksBack(q) ? `Question: ${q}` : q].filter(Boolean).join("\n") }, "I have added this to your enquiry, so our team can answer it.");
    }

    if (step === "product") {
      if (greets(q)) return say(askProduct("Hello!"));
      const { d: now } = addTyped(q, known.current);
      if (now.product) return goOn(now);
      const reply = answer(q, ctx());
      if (!reply.unknown && !reply.quote) return say({ ...reply, chips: askProduct().chips, then: askProduct().text.join(" ") });
      if (asksBack(q)) return goOn({ ...now, note: [now.note, `Question: ${q}`].filter(Boolean).join("\n") }, "Our sales team will answer that, so I have added it to your enquiry.");
      // only a size, a quantity or who they are: keep it and ask again
      if (JSON.stringify(now) !== JSON.stringify(known.current)) return goOn(now, "Thank you, noted.");
      return goOn({ ...now, product: q.slice(0, 120) });
    }

    // "I am Rahul from ABC Traders": remember it, then answer the rest
    const { who, rest } = personIn(q);
    known.current = { ...known.current, ...who };
    const name = who.name?.split(" ")[0];
    const guess = known.current.name ? undefined : maybeName(q);
    if (guess && answer(q, ctx()).unknown) {
      return say({ text: [`Is "${guess}" your name, or a product you need?`], chips: [{ label: "It is my name", act: `name:${guess}` }, { label: "I need this product", act: `need:${q}` }] });
    }
    if (rest || !Object.keys(who).length) return show(answer(rest || q, ctx()), name ? `Thank you, ${name}.` : "");
    return name ? greet() : say({ text: ["Thank you, I have noted that for your enquiry. What do you need?"], chips: welcome().chips });
  }

  function enquiryButton(what: string) {
    if (what === "cancel" || !step) {
      if (!step) return say({ ...welcome(), text: ["Of course. What else may I help you with?"] });
      stop();
      return say({ text: ["Your enquiry is closed, and nothing was sent. How else may I help you?"], chips: [{ label: "See all products", act: "categories" }, { label: "Help me choose", act: "choose:start" }, { label: "Get a quote", act: "quote:any" }] });
    }
    if (what === "card") return goOn(known.current);
    if (what.startsWith("group:")) return say(askProduct("", what.slice(6)));
    goOn({ ...known.current, product: what.replace(/^pick:/, "") });
  }

  /** "Exit enquiry" on the form */
  const exit = () => {
    add({ from: "visitor", reply: { text: [CANCEL.label] } });
    enquiryButton("cancel");
  };

  function press(c: Chip) {
    add({ from: "visitor", reply: { text: [c.label] } });
    if (c.act?.startsWith("enquiry:")) return enquiryButton(c.act.slice(8));
    if (c.act?.startsWith("name:")) {
      known.current = { ...known.current, name: c.act.slice(5) };
      return greet();
    }
    if (step === "product") setStep(null);
    show(c.act ? act(c.act, ctx()) : answer(c.ask ?? c.label, ctx()));
  }

  /** what is typed into the form counts too; after sending, the next enquiry only needs its product, size and quantity */
  const changed = useCallback((d: Details) => void (known.current = d), []);
  const sent = useCallback((d: Details) => {
    known.current = personOf(d);
    setStep(null);
    setMessages((list) => list.map((m) => (m.form ? { ...m, sent: true } : m)));
    const name = d.name?.trim().split(/\s+/)[0];
    add({
      from: "assistant",
      reply: { text: [`Thank you, ${name}. Your ${d.sample ? "sample request" : d.message ? "message" : "enquiry"} has reached our team. We typically respond within one business day.`], chips: [{ label: "Ask about another product", act: "categories" }] },
      done: true,
    });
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
              {m.reply.then && <Answer reply={{ text: [m.reply.then] }} onLink={onClose} />}
              {m.form && <ChatReview details={m.form} onSent={sent} onChange={changed} onExit={exit} onLink={() => phone() && onClose()} />}
              {m.id === lastId && !typing && m.reply.chips && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.reply.chips.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => press(c)}
                      className={`min-h-10 rounded-md border px-3.5 py-2 text-left text-[0.86rem] font-medium leading-snug transition-colors ${
                        /^(quote|need|details|complaint|sample|enquiry:card)/.test(c.act ?? "") ? "border-red bg-red text-white hover:bg-red-deep" : "border-navy/25 bg-white text-navy hover:border-navy hover:bg-blue-soft"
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
            aria-label={HINT[step ?? "chat"]}
            placeholder={HINT[step ?? "chat"]}
            autoComplete="off"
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
    <div className="w-fit max-w-[94%] break-words [&+&]:mt-2 rounded-lg rounded-bl-sm border border-line bg-white px-4 py-3 text-[0.93rem] leading-relaxed text-ink/90">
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
      {r.end && <p className="mt-2.5 font-medium text-navy-ink">{r.end}</p>}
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
