"use client";

/**
 * components/discover/Assistant.tsx: the AI travel search on the home page.
 * A big search bar, suggestion chips, and a conversation whose answers can carry photos, place cards,
 * festival cards, a map, nearby food and a ready-to-edit day plan. Follow-ups reuse the conversation
 * and the places from the last answer. Location is only sent if the visitor shares it.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { spotById, spotText, type Spot } from "@/lib/discover/catalog";
import { useFestivals } from "@/lib/discover/hooks";
import type { AssistantReply } from "@/lib/discover/assistant";
import SpotCard from "./SpotCard";
import Link from "next/link";
import { foodNear } from "./OsmFoodList";
import Icon from "@/components/ui/Icons";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useDiscoverText } from "@/lib/discover/hooks";
import { formatKm, mapsDirectionsUrl, mapsSearchUrl } from "@/lib/discover/geo";
import FestivalMini from "./FestivalMini";

type Msg = { role: "user" | "assistant"; content: string; reply?: AssistantReply };

export default function Assistant({ belowSearch }: { belowSearch?: ReactNode }) {
  const { t, isNepali } = useLanguage();
  const ui = useDiscoverText();
  const placeholders = [
    t("home.guide.p1", "How can I reach 22 Dhara?"),
    t("home.guide.p2", "Where can I eat near Pyatho Ajima?"),
    t("home.guide.p3", "What festivals are happening nearby?"),
  ];
  // the question sent is always English (the guide answers from English notes); only the label follows the language
  const chips = [
    { label: t("home.guide.c1", "Tell me about Pyatho Ajima"), q: "Tell me about Pyatho Ajima" },
    { label: t("home.guide.c2", "How can I reach 22 Dhara?"), q: "How can I reach 22 Dhara?" },
  ];
  const [phIndex, setPhIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPhIndex((i) => (i + 1) % 3), 3600);
    return () => clearInterval(id);
  }, []);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const location = null; // the home guide does not use the visitor's location
  const endRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const started = msgs.length > 0;

  const ask = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    const history: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(history);
    setInput("");
    setBusy(true);
    const lastReply = [...msgs].reverse().find((m) => m.reply)?.reply;
    try {
      const r = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map(({ role, content }) => ({ role, content })),
          location,
          lang: isNepali ? "ne" : "en",
          context: { spotIds: lastReply ? [...(lastReply.itinerary?.stopIds ?? []), ...lastReply.spotIds].slice(0, 6) : [] },
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setMsgs([...history, { role: "assistant", content: d.answer, reply: d }]);
    } catch {
      setMsgs([...history, { role: "assistant", content: ui.guideError }]);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (started) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs, busy, started]);

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* left column once a question is asked: search bar + conversation, docked beside the map */}
      <div className="min-w-0">
      {!started && (
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-4 flex items-center justify-center gap-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-marigold sm:text-[12px] sm:tracking-[0.32em] sm:before:h-px sm:before:w-10 sm:before:bg-marigold/50 sm:after:h-px sm:after:w-10 sm:after:bg-marigold/50">
          {t("home.guide.label", "Ask about Ward 16 Heritage")}
        </motion.p>
      )}
      <form
        onSubmit={(e) => { e.preventDefault(); ask(input); }}
        className="flex items-center gap-2 rounded-full bg-cream p-2.5 pl-6 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] ring-2 ring-marigold/50 transition focus-within:ring-4 focus-within:ring-marigold"
        role="search"
      >
        <Icon name="spark" className="h-6 w-6 shrink-0 text-brick" />
        <div className="relative min-w-0 flex-1">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={400}
            placeholder={started ? ui.followUpPlaceholder : ""}
            aria-label={ui.askLabel}
            className="min-h-[52px] w-full min-w-0 bg-transparent text-[17px] text-wood placeholder:text-wood/45 focus:outline-none"
          />
          {/* example questions that cycle while the box is empty: they show what the guide can answer */}
          {!started && !input && (
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="truncate text-[17px] text-wood/50"
                >
                  {placeholders[phIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          )}
        </div>
        <button type="submit" disabled={busy || !input.trim()} className="min-h-[52px] rounded-full bg-brick px-8 text-sm font-semibold uppercase tracking-[0.12em] text-cream transition hover:bg-brick-deep disabled:opacity-50">
          {busy ? "…" : t("home.guide.ask", "Ask")}
        </button>
      </form>

      {/* two quick questions (hidden on phones, where the stories should stay above the fold) */}
      <div className={`mx-auto mt-5 hidden max-w-3xl flex-wrap justify-center gap-2 sm:flex ${started ? "sm:hidden" : ""}`}>
        {chips.map((c) => (
          <button key={c.q} type="button" onClick={() => ask(c.q)} className="rounded-full border border-cream/30 bg-cream/10 px-3.5 py-2 text-[13px] text-cream/90 backdrop-blur transition hover:bg-cream hover:text-wood focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold">
            {c.label}
          </button>
        ))}
      </div>

      {/* e.g. the community stories: shown under the search bar until a conversation starts */}
      {!started && belowSearch && <div className="mx-auto mt-9 w-full">{belowSearch}</div>}

      <AnimatePresence>
        {started && (
          <motion.section
            ref={panelRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mt-4 rounded-[2rem] bg-cream p-4 text-left text-wood shadow-2xl sm:p-6"
            aria-live="polite"
            aria-label={ui.conversationLabel}
          >
            {/* close (cross) in the top-right corner; stays visible while the answer scrolls */}
            <div className="sticky top-0 z-10 -mx-1 -mt-1 mb-2 flex justify-end bg-cream/95 pb-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setMsgs([])}
                aria-label={ui.closeConversation}
                className="grid h-9 w-9 place-items-center rounded-full bg-wood/10 text-base leading-none text-wood transition hover:bg-wood/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
              >
                <Icon name="close" className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>
            <div className="space-y-7">
              {msgs.map((m, i) => (
                <Turn key={i} m={m} location={location} onFollowUp={ask} last={i === msgs.length - 1} />
              ))}
              {busy && <p className="text-sm text-wood/60">{ui.thinking}</p>}
              <div ref={endRef} />
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-wood/10 pt-3 text-xs text-wood/55">
              <span>{msgs.some((m) => m.reply?.mode === "ai") ? ui.noteAi : ui.noteGuide}</span>
              <button type="button" onClick={() => setMsgs([])} className="font-semibold text-brick hover:text-brick-deep">{ui.clear}</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}

function Turn({ m, location, onFollowUp, last }: { m: Msg; location: { lat: number; lng: number } | null; onFollowUp: (q: string) => void; last: boolean }) {
  const allFests = useFestivals();
  const { isNepali } = useLanguage();
  if (m.role === "user") {
    return <p className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-lg bg-brick px-4 py-2.5 text-[15px] text-cream">{m.content}</p>;
  }
  const r = m.reply;
  const spots = (r?.spotIds ?? []).map(spotById).filter((s): s is Spot => !!s);
  const fests = allFests.filter((f) => r?.festivalIds.includes(f.id));
  const foodSpot = r?.foodNear && r.foodNear !== "me" ? spotById(r.foodNear) : undefined;
  const foodAt = foodSpot ?? (r?.foodNear === "me" ? location : null);

  return (
    <div>
      <p className="max-w-3xl whitespace-pre-line text-[16px] leading-relaxed">{m.content}</p>

      {spots.length > 0 && (
        <div className="mt-5">
          <div className={`grid gap-4 ${spots.length === 1 ? "max-w-sm" : "sm:grid-cols-2"}`}>
            {spots.map((s) => <SpotCard key={s.id} spot={s} from={location} compact />)}
          </div>
        </div>
      )}

      {fests.length > 0 && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">{fests.map((f) => <FestivalMini key={f.id} f={f} />)}</div>
      )}

      {r?.links && r.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {r.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-brick px-4 text-[13px] font-semibold text-cream transition hover:bg-brick-deep">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> {l.label}
            </a>
          ))}
        </div>
      )}

      {foodAt && last && (
        <NearbyEats at={foodAt} label={foodSpot ? spotText(foodSpot, isNepali).name : ""} stay={/stay|hotel|accommodation|lodging/i.test(m.content)} />
      )}

      {last && r && r.followUps.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {r.followUps.map((f) => (
            <button key={f} type="button" onClick={() => onFollowUp(f)} className="rounded-full border border-wood/20 px-3.5 py-2 text-[13px] text-wood transition hover:border-brick hover:text-brick">
              {f}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Only for food / stay questions: the five nearest places (OpenStreetMap list) and a link to the Food page. */
function NearbyEats({ at, label, stay }: { at: { lat: number; lng: number }; label: string; stay: boolean }) {
  const ui = useDiscoverText();
  if (stay) {
    return (
      <a href={mapsSearchUrl(`hotels near ${label}`, at)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[46px] items-center rounded-full bg-brick px-6 text-sm font-semibold text-cream hover:bg-brick-deep">
        {ui.staySearch} {label} {ui.inGoogleMaps} ↗
      </a>
    );
  }
  const list = foodNear(at, "all").slice(0, 5);
  return (
    <div className="mt-5 rounded-3xl bg-paper/60 p-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-wood/55">{ui.nearestTo} {label}</p>
      <ul className="mt-3 divide-y divide-wood/10">
        {list.map(({ p, km }) => (
          <li key={p.id} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-wood">{p.name}</p>
              <p className="text-xs text-wood/55">{formatKm(km)}</p>
            </div>
            <a href={mapsDirectionsUrl(p)} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[13px] font-semibold text-brick hover:text-brick-deep">{ui.directions} ↗</a>
          </li>
        ))}
      </ul>
      <Link href="/food" className="mt-3 inline-block text-[13px] font-semibold text-brick hover:text-brick-deep">{ui.seeAllFood} →</Link>
    </div>
  );
}
