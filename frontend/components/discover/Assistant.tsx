"use client";

/**
 * components/discover/Assistant.tsx: the AI travel search on the home page.
 * A big search bar, suggestion chips, and a conversation whose answers can carry photos, place cards,
 * festival cards, a map, nearby food and a ready-to-edit day plan. Follow-ups reuse the conversation
 * and the places from the last answer. Location is only sent if the visitor shares it.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { spotById, type Spot } from "@/lib/discover/catalog";
import { DEFAULT_START, planToQuery } from "@/lib/discover/itinerary";
import { mapsRouteUrl } from "@/lib/discover/geo";
import { useFestivals, useLocation } from "@/lib/discover/hooks";
import type { AssistantReply } from "@/lib/discover/assistant";
import SpotCard from "./SpotCard";
import SpotMap from "./SpotMap";
import NearbyServices from "./NearbyServices";
import ItineraryTimeline from "./ItineraryTimeline";
import FestivalMini from "./FestivalMini";

type Msg = { role: "user" | "assistant"; content: string; reply?: AssistantReply };

const SUGGESTIONS = [
  "Plan a one-day trip around Kathmandu",
  "What are the best places to visit near me?",
  "How can I reach 22 Dhara?",
  "Show me restaurants near Swayambhunath",
  "What festivals are happening nearby?",
  "Show me photos of local attractions",
];

export default function Assistant() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const { location, status, request, clear } = useLocation();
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
          context: { spotIds: lastReply ? [...(lastReply.itinerary?.stopIds ?? []), ...lastReply.spotIds].slice(0, 6) : [] },
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setMsgs([...history, { role: "assistant", content: d.answer, reply: d }]);
    } catch {
      setMsgs([...history, { role: "assistant", content: "Sorry, I couldn't reach the guide just now. Please try again in a moment." }]);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (started) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs, busy, started]);

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => { e.preventDefault(); ask(input); }}
        className="mx-auto flex max-w-3xl items-center gap-2 rounded-full bg-cream p-2 pl-5 shadow-2xl ring-1 ring-marigold/40 focus-within:ring-2 focus-within:ring-marigold"
        role="search"
      >
        <span aria-hidden className="text-xl text-brick">✦</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={400}
          placeholder="Ask your local guide: plan a day, find food, reach a temple…"
          aria-label="Ask the AI travel guide"
          className="min-h-[48px] min-w-0 flex-1 bg-transparent text-[16px] text-wood placeholder:text-wood/45 focus:outline-none"
        />
        <button type="submit" disabled={busy || !input.trim()} className="min-h-[48px] rounded-full bg-brick px-6 text-sm font-semibold text-cream transition hover:bg-brick-deep disabled:opacity-50">
          {busy ? "…" : "Ask"}
        </button>
      </form>

      <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2">
        {SUGGESTIONS.slice(0, started ? 0 : 6).map((s) => (
          <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-cream/30 bg-cream/10 px-3.5 py-2 text-[13px] text-cream/90 backdrop-blur transition hover:bg-cream hover:text-wood">
            {s}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-3 flex max-w-3xl items-center justify-center gap-3 text-xs text-cream/75">
        {status === "granted" ? (
          <>
            <span>📍 Using your location for distances</span>
            <button type="button" onClick={clear} className="underline underline-offset-2 hover:text-marigold">Stop</button>
          </>
        ) : (
          <button type="button" onClick={request} disabled={status === "asking"} className="underline underline-offset-2 hover:text-marigold">
            {status === "asking" ? "Waiting for permission…" : status === "denied" ? "Location blocked: allow it in your browser to use “near me”" : status === "unsupported" ? "Location isn't available on this device" : "📍 Use my location for “near me”"}
          </button>
        )}
      </div>

      <AnimatePresence>
        {started && (
          <motion.section
            ref={panelRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-8 max-w-5xl rounded-[2rem] bg-cream p-4 text-wood shadow-2xl sm:p-7"
            aria-live="polite"
            aria-label="Conversation with the travel guide"
          >
            <div className="space-y-7">
              {msgs.map((m, i) => (
                <Turn key={i} m={m} location={location} onFollowUp={ask} last={i === msgs.length - 1} />
              ))}
              {busy && <p className="text-sm text-wood/60">Thinking…</p>}
              <div ref={endRef} />
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-wood/10 pt-3 text-xs text-wood/55">
              <span>{msgs.some((m) => m.reply?.mode === "ai") ? "Answers by AI, limited to places and festivals listed on this site." : "Guide mode: answers come from this site's own destination list."}</span>
              <button type="button" onClick={() => setMsgs([])} className="font-semibold text-brick hover:text-brick-deep">Clear</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}

function Turn({ m, location, onFollowUp, last }: { m: Msg; location: { lat: number; lng: number } | null; onFollowUp: (q: string) => void; last: boolean }) {
  const allFests = useFestivals();
  if (m.role === "user") {
    return <p className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-lg bg-brick px-4 py-2.5 text-[15px] text-cream">{m.content}</p>;
  }
  const r = m.reply;
  const spots = (r?.spotIds ?? []).map(spotById).filter((s): s is Spot => !!s);
  const fests = allFests.filter((f) => r?.festivalIds.includes(f.id));
  const stops = (r?.itinerary?.stopIds ?? []).map(spotById).filter((s): s is Spot => !!s);
  const plan = r?.itinerary ? { stops: r.itinerary.stopIds, start: DEFAULT_START, lunch: true } : null;
  const foodSpot = r?.foodNear && r.foodNear !== "me" ? spotById(r.foodNear) : undefined;
  const foodAt = foodSpot ?? (r?.foodNear === "me" ? location : null);

  return (
    <div>
      <p className="max-w-3xl whitespace-pre-line text-[16px] leading-relaxed">{m.content}</p>

      {plan && (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl text-wood">{r!.itinerary!.title}</h3>
            <div className="mt-3"><ItineraryTimeline plan={plan} origin={location} /></div>
          </div>
          <div>
            <SpotMap route className="h-[300px] lg:h-full lg:min-h-[320px]" user={location} pins={stops.map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name, note: s.area, numbered: true }))} />
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-2">
            <Link href={`/plan?${planToQuery(plan)}`} className="inline-flex min-h-[46px] items-center rounded-full bg-brick px-6 text-sm font-semibold text-cream hover:bg-brick-deep">Customize this plan →</Link>
            <a href={mapsRouteUrl(stops, location ?? undefined)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[46px] items-center rounded-full border border-wood/20 px-6 text-sm font-semibold text-wood hover:border-brick hover:text-brick">Open full route in Google Maps ↗</a>
          </div>
        </div>
      )}

      {!plan && spots.length > 0 && (
        <div className="mt-5">
          <div className={`grid gap-4 ${spots.length === 1 ? "max-w-sm" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
            {spots.map((s) => <SpotCard key={s.id} spot={s} from={location} compact />)}
          </div>
          {spots.length > 0 && (
            <div className="mt-4">
              <SpotMap className="h-[260px]" user={location} pins={spots.map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name, note: s.area }))} />
            </div>
          )}
        </div>
      )}

      {fests.length > 0 && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">{fests.map((f) => <FestivalMini key={f.id} f={f} />)}</div>
      )}

      {foodAt && last && (
        <div className="mt-5 rounded-3xl bg-paper/60 p-4 sm:p-5">
          <NearbyServices at={foodAt} label={foodSpot?.name ?? "you"} initial={/stay|hotel/i.test(m.content) ? "lodging" : "restaurant"} />
        </div>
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
