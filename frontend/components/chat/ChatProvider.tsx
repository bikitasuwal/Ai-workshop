"use client";

/**
 * components/chat/ChatProvider.tsx: the contextual guide.
 *
 * There is no always-visible chat button. The guide stays out of the way until something asks for it:
 *  - an <AskNudge> (a small guide icon in a relevant section; hover shows what it would ask, see AskNudge.tsx),
 *  - an <AskButton> anywhere on the site (it fires the "open-chat" event, still supported),
 *  - or a question sent from code via useChat().openChat().
 * It then opens as a compact panel in the bottom-right corner (a bottom sheet on phones) that can be minimised to a
 * small pill or closed. The conversation lives in this provider (mounted once in app/layout.tsx) and in
 * sessionStorage, so it survives navigation and reloads; closing only hides it.
 * Every question goes to the existing /api/chat route, together with where the visitor is (place + section) and the
 * last few messages, so "this place" and short follow-ups make sense.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MapPin, MessageCircle, Send, X } from "lucide-react";
import { chatSuggestions, type Evidence } from "@/lib/content";
import { Stamp } from "@/components/ui";
import { useLanguage } from "@/i18n/LanguageContext";

type Ref = { id: string; title: string; evidence: Evidence; sources: { key: string; title: string; url: string }[] };
type Msg = { role: "user" | "bot"; text: string; refs?: Ref[] };

/** Where the visitor is. `place` and `section` steer the answer; `label` is shown in the panel header. */
export type ChatContext = { place?: "dhara" | "ajima"; section?: string; label?: string };

type Mode = "closed" | "open" | "min";
type Ctl = {
  mode: Mode;
  openChat: (o?: { question?: string; context?: ChatContext }) => void;
  hasConversation: boolean;
};

const ChatCtx = createContext<Ctl>({ mode: "closed", openChat: () => {}, hasConversation: false });
export const useChat = () => useContext(ChatCtx);

const STORE = "balaju-chat-v1";

const WELCOME =
  "Namaste! I'm the Heritage Guide. Ask me about 22 Dhara, Pyatho Ajima, or the Lhuti Punhi festival. I answer only from the verified notes on this site.";

/** The page's own context, used when the guide is opened without a section (for example from an AskButton). */
function contextFromPath(path: string, ne = false): ChatContext {
  if (path.startsWith("/dhara")) return { place: "dhara", label: ne ? "२२ धारा" : "22 Dhara" };
  if (path.startsWith("/ajima")) return { place: "ajima", label: ne ? "प्याठो अजिमा" : "Pyatho Ajima" };
  return {};
}

export default function ChatProvider({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  const { t, isNepali } = useLanguage();
  const langRef = useRef<"en" | "ne">("en");
  useEffect(() => { langRef.current = isNepali ? "ne" : "en"; }, [isNepali]);
  const [mode, setMode] = useState<Mode>("closed");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [ctx, setCtx] = useState<ChatContext>({});
  const [hydrated, setHydrated] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);

  // restore the conversation after a reload (state is filled in a microtask, after the first paint)
  useEffect(() => {
    let live = true;
    queueMicrotask(() => {
      if (!live) return;
      try {
        const raw = sessionStorage.getItem(STORE);
        if (raw) {
          const d = JSON.parse(raw);
          if (Array.isArray(d.msgs)) setMsgs(d.msgs.slice(-40));
          if (d.ctx) setCtx(d.ctx);
        }
      } catch { /* storage blocked: start fresh */ }
      setHydrated(true);
    });
    return () => { live = false; };
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try { sessionStorage.setItem(STORE, JSON.stringify({ msgs: msgs.slice(-40), ctx })); } catch { /* ignore */ }
  }, [msgs, ctx, hydrated]);

  const send = useCallback(async (q: string, context: ChatContext) => {
    const text = q.trim();
    if (!text || busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    setInput("");
    let history: Msg[] = [];
    setMsgs((m) => { history = m.slice(-6); return [...m, { role: "user", text }]; });
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang: langRef.current, context: { place: context.place, section: context.section }, history: history.map(({ role, text: tx }) => ({ role, text: tx })) }),
      });
      const d = await r.json();
      setMsgs((m) => [...m, { role: "bot", text: d.answer ?? t("components.chat.errorFallback", "Sorry, something went wrong."), refs: d.refs }]);
    } catch {
      setMsgs((m) => [...m, { role: "bot", text: t("components.chat.netError", "I couldn't connect. Please check your network and try again.") }]);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [t]);

  const openChat = useCallback((o?: { question?: string; context?: ChatContext }) => {
    const context = o?.context ?? contextFromPath(window.location.pathname, langRef.current === "ne");
    setCtx(context);
    setMode("open");
    if (o?.question) void send(o.question, context);
    else setTimeout(() => inputRef.current?.focus(), 350);
  }, [send]);

  // AskButton (and anything else) opens the guide with a window event
  useEffect(() => {
    const h = (e: Event) => openChat({ question: (e as CustomEvent).detail?.question });
    window.addEventListener("open-chat", h);
    return () => window.removeEventListener("open-chat", h);
  }, [openChat]);

  // Esc minimises (the conversation stays)
  useEffect(() => {
    if (mode !== "open") return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setMode("min"); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [mode]);

  useEffect(() => {
    if (mode === "open") endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, busy, mode]);

  const value = useMemo<Ctl>(() => ({ mode, openChat, hasConversation: msgs.length > 0 }), [mode, openChat, msgs.length]);

  const hidden = path.startsWith("/admin") || path === "/"; // the home page has its own guide in the hero
  const label = ctx.label ?? contextFromPath(path, isNepali).label;
  const suggestions = chatSuggestions.slice(0, 3);

  return (
    <ChatCtx.Provider value={value}>
      {children}
      {!hidden && (
        <>
          {/* minimised: a small pill, only when there is a conversation to come back to */}
          <AnimatePresence>
            {mode === "min" && (
              <motion.button
                key="pill"
                type="button"
                onClick={() => setMode("open")}
                aria-label={t("components.chat.restoreLabel", "Open the Heritage Guide conversation")}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="safe-bottom fixed bottom-4 right-4 z-50 flex min-h-[44px] items-center gap-2 rounded-full border border-marigold bg-brick px-4 text-sm font-semibold text-cream shadow-xl hover:bg-brick-deep"
              >
                <MessageCircle className="h-4 w-4 text-marigold" aria-hidden />
                {t("components.chat.headerEn", "Heritage Guide")}
                {msgs.length > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-marigold px-1 text-[11px] font-bold text-wood">{msgs.length}</span>}
              </motion.button>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {mode === "open" && (
              <motion.section
                key="panel"
                role="dialog"
                aria-label={t("components.chat.dialogLabel", "Heritage Guide chat")}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                style={{ transformOrigin: "bottom right" }}
                className="fixed inset-x-0 bottom-0 z-[60] flex h-[70dvh] flex-col overflow-hidden rounded-t-3xl border-x border-t border-marigold bg-cream shadow-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[min(560px,calc(100dvh-6rem))] sm:w-[23rem] sm:rounded-3xl sm:border"
              >
                <header className="flex items-center gap-3 bg-brick px-4 py-3 text-cream">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-wood/40"><MessageCircle className="h-4 w-4 text-marigold" aria-hidden /></span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-base leading-tight">{t("components.chat.headerEn", "Heritage Guide")}</h2>
                    {label && (
                      <p className="flex items-center gap-1 truncate text-[11px] text-cream/75"><MapPin className="h-3 w-3 shrink-0" aria-hidden />{label}</p>
                    )}
                  </div>
                  <button type="button" onClick={() => setMode("min")} aria-label={t("components.chat.minimizeLabel", "Minimise chat")} className="grid h-9 w-9 place-items-center rounded-full text-cream/90 transition hover:bg-cream/15 active:scale-90">
                    <ChevronDown className="h-5 w-5" />
                  </button>
                  <button type="button" onClick={() => setMode("closed")} aria-label={t("components.chat.closeLabel", "Close chat")} className="grid h-9 w-9 place-items-center rounded-full text-cream/90 transition hover:bg-cream/15 active:scale-90">
                    <X className="h-5 w-5" />
                  </button>
                </header>

                <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
                  {[{ role: "bot", text: t("components.chat.welcome", WELCOME) } as Msg, ...msgs].map((m, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                      <div className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[14.5px] leading-relaxed ${m.role === "user" ? "rounded-br-sm bg-brick text-cream" : "rounded-bl-sm bg-paper text-wood"}`}>
                        <p className="whitespace-pre-wrap">{m.text}</p>
                        {m.refs && m.refs.length > 0 && (
                          <div className="mt-2.5 space-y-2 border-t border-wood/15 pt-2">
                            {m.refs.map((r) => (
                              <div key={r.id} className="space-y-1">
                                <Stamp type={r.evidence} />
                                <div className="flex flex-wrap gap-1.5">
                                  {r.sources.map((s) => (
                                    <a key={s.key} href={s.url} target="_blank" rel="noreferrer" title={s.title} className="rounded-full border border-teal/40 px-2 py-0.5 text-[11px] font-semibold text-teal underline-offset-2 hover:underline">
                                      {t("components.chat.sourceLabel", "Source")} {s.key}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  {busy && (
                    <div className="flex gap-1.5 pl-2" aria-label={t("components.chat.typingLabel", "Typing")}>
                      {[0, 1, 2].map((d) => (
                        <motion.span key={d} className="h-2 w-2 rounded-full bg-marigold" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.9, delay: d * 0.15 }} />
                      ))}
                    </div>
                  )}
                  <div ref={endRef} />
                </div>

                <div className="border-t border-wood/15 bg-cream px-3 pb-[max(env(safe-area-inset-bottom),10px)] pt-2.5">
                  {msgs.length === 0 && (
                    <div className="rail -mx-3 mb-2.5 flex gap-2 overflow-x-auto px-3">
                      {suggestions.map((q, i) => {
                        const question = t(`chatSuggestions.${i}`, q);
                        return (
                          <button key={q} type="button" onClick={() => send(question, ctx)} className="min-h-[38px] shrink-0 rounded-full border border-brick/50 bg-paper px-3.5 text-[13px] text-brick transition hover:bg-brick hover:text-cream active:scale-95">
                            {question}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  <form onSubmit={(e) => { e.preventDefault(); void send(input, ctx); }} className="flex items-center gap-2">
                    <input
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={t("components.chat.placeholder", "Ask in English or नेपाली…")}
                      maxLength={400}
                      enterKeyHint="send"
                      className="min-h-[44px] min-w-0 flex-1 rounded-full border-2 border-wood/25 bg-white px-4 text-[15px] outline-none focus:border-marigold"
                    />
                    <button type="submit" disabled={busy || !input.trim()} aria-label={t("components.chat.sendLabel", "Send")} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brick text-cream transition active:scale-90 disabled:opacity-40">
                      <Send className="h-[18px] w-[18px]" aria-hidden />
                    </button>
                  </form>
                  <p className="mt-1.5 text-center text-[10.5px] text-wood/55">{t("components.chat.disclaimer", "Answers come only from verified local sources. Beliefs are not medical advice.")}</p>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </>
      )}
    </ChatCtx.Provider>
  );
}
