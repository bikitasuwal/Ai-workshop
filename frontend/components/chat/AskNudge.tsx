"use client";

/**
 * components/chat/AskNudge.tsx: a small, quiet suggestion that belongs to one section of a page.
 *
 * Rules that keep it from nagging:
 *  - it only appears after the visitor has actually stayed on its section for a couple of seconds (never on load);
 *  - at most one nudge is visible at a time, and there is a cool-down between nudges;
 *  - each nudge id is shown once per browser session (sessionStorage); dismissing or using it also retires it;
 *  - nothing appears while the guide is open or minimised;
 *  - it hides by itself after a while.
 * Put it inside a `relative` section and place it with `className` (or pass `inline` to let it sit in the page flow). Clicking opens the guide with `question` and the
 * section context; with `href` it links to a page instead (for example the Food page).
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { useChat, type ChatContext } from "./ChatProvider";
import { useLanguage } from "@/i18n/LanguageContext";

const SEEN_KEY = "balaju-nudges-seen";
const DWELL_MS = 2800; // time on the section before a suggestion may appear
const SHOW_MS = 14000; // how long it stays if ignored
const COOLDOWN_MS = 25000; // minimum gap between two nudges

// shared across all nudges on the page
let active: string | null = null;
let lastEnd = 0;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

const seenSet = (): Set<string> => {
  try { return new Set(JSON.parse(sessionStorage.getItem(SEEN_KEY) ?? "[]")); } catch { return new Set(); }
};
const markSeen = (id: string) => {
  try { const s = seenSet(); s.add(id); sessionStorage.setItem(SEEN_KEY, JSON.stringify([...s])); } catch { /* ignore */ }
};

export default function AskNudge({ id, text, question, context, href, inline = false, className = "" }: { id: string; text: string; question?: string; context: ChatContext; href?: string; inline?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const { mode, openChat } = useChat();
  const { t } = useLanguage();
  const dismissLabel = t("nudge.dismiss", "Dismiss suggestion");
  const [visible, setVisible] = useState(false);
  const [, tick] = useState(0);

  useEffect(() => {
    const l = () => tick((n) => n + 1);
    listeners.add(l);
    return () => void listeners.delete(l);
  }, []);

  const quiet = mode !== "closed"; // the guide is already open (or minimised)

  // show after a dwell on the section, if nothing else is showing and it hasn't been seen
  useEffect(() => {
    if (!inView || quiet || visible || active) return;
    if (seenSet().has(id)) return;
    const wait = Math.max(DWELL_MS, lastEnd + COOLDOWN_MS - Date.now());
    const timer = setTimeout(() => {
      if (active || seenSet().has(id)) return;
      active = id;
      markSeen(id);
      setVisible(true);
      notify();
    }, wait);
    return () => clearTimeout(timer);
  }, [inView, quiet, visible, id]);

  const hide = () => {
    setVisible(false);
    if (active === id) { active = null; lastEnd = Date.now(); notify(); }
  };

  // go away on its own, or as soon as the section leaves the screen or the guide opens
  useEffect(() => {
    if (!visible) return;
    if (!inView || quiet) { const t0 = setTimeout(hide, 300); return () => clearTimeout(t0); }
    const t = setTimeout(hide, SHOW_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, inView, quiet]);

  useEffect(() => () => { if (active === id) { active = null; lastEnd = Date.now(); } }, [id]);

  const cardCls = "pointer-events-auto flex max-w-[19rem] items-center gap-3 rounded-2xl border border-marigold/60 bg-cream/95 py-2 pl-3 pr-2 text-left text-wood shadow-xl backdrop-blur";
  const body = (
    <>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brick text-marigold"><Sparkles className="h-4 w-4" aria-hidden /></span>
      <span className="text-[13px] font-semibold leading-snug">{text}</span>
    </>
  );

  return (
    <div ref={ref} className={`pointer-events-none ${inline ? "relative" : "absolute z-30"} ${className}`}>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className={cardCls}
            role="note"
          >
            {href ? (
              <Link href={href} onClick={() => { markSeen(id); hide(); }} className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold">{body}</Link>
            ) : (
              <button type="button" onClick={() => { markSeen(id); hide(); openChat({ question, context }); }} className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold">{body}</button>
            )}
            <button type="button" onClick={hide} aria-label={dismissLabel} className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-wood/50 transition hover:bg-wood/10 hover:text-wood">
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
