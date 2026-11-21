"use client";

/**
 * components/discover/ItineraryTimeline.tsx: the day schedule as a vertical timeline.
 * With `onChange`, each stop can be moved or removed (used on /plan). Visit lengths and travel
 * times are labelled as estimates.
 */

import Link from "next/link";
import { buildSchedule, fmtClock, type PlanState } from "@/lib/discover/itinerary";
import { formatKm, formatMinutes, mapsDirectionsUrl, mapsSearchUrl, type LL } from "@/lib/discover/geo";

export default function ItineraryTimeline({
  plan,
  origin,
  onChange,
}: {
  plan: PlanState;
  origin?: LL | null;
  onChange?: (next: PlanState) => void;
}) {
  const entries = buildSchedule(plan, origin);
  const move = (id: string, dir: -1 | 1) => {
    const i = plan.stops.indexOf(id);
    const j = i + dir;
    if (!onChange || j < 0 || j >= plan.stops.length) return;
    const stops = [...plan.stops];
    [stops[i], stops[j]] = [stops[j], stops[i]];
    onChange({ ...plan, stops });
  };
  const remove = (id: string) => onChange?.({ ...plan, stops: plan.stops.filter((s) => s !== id) });
  const btn = "grid h-8 w-8 place-items-center rounded-full border border-wood/15 text-sm text-wood hover:border-brick hover:text-brick disabled:opacity-30";

  return (
    <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-marigold/50">
      {entries.map((e, idx) => {
        if (e.type === "lunch") {
          return (
            <li key="lunch" className="relative flex gap-4">
              <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-marigold text-lg text-wood" aria-hidden>🍽</span>
              <div className="flex-1 rounded-2xl border border-marigold/50 bg-paper/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-wood/55">{fmtClock(e.at)} · about {formatMinutes(e.minutes)}</p>
                <p className="mt-0.5 font-semibold text-wood">Lunch break near {e.near.name}</p>
                <a href={mapsSearchUrl(`restaurants near ${e.near.name}`, e.near)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[13px] font-semibold text-brick hover:text-brick-deep">
                  Find food in Google Maps ↗
                </a>
              </div>
            </li>
          );
        }
        const n = entries.slice(0, idx + 1).filter((x) => x.type === "stop").length;
        const { spot } = e;
        return (
          <li key={spot.id} className="relative flex gap-4">
            <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brick font-semibold text-cream">{n}</span>
            <div className="flex-1 rounded-2xl border border-wood/10 bg-cream p-4 shadow-sm">
              {e.travel && (
                <p className="mb-2 text-xs text-wood/55">
                  ↓ about {formatMinutes(e.travel.minutes)} · {formatKm(e.travel.km)} by road <span className="opacity-70">(estimate)</span>
                </p>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-wood/55">
                {fmtClock(e.arrive)} – {fmtClock(e.leave)}
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link href={`/heritage/${spot.id}`} className="font-display text-lg text-wood hover:text-brick">{spot.name}</Link>
                <span className="text-xs text-wood/55">{spot.area}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <a href={mapsDirectionsUrl(spot, undefined)} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-brick hover:text-brick-deep">Directions ↗</a>
                {onChange && (
                  <span className="ml-auto flex gap-1.5">
                    <button type="button" className={btn} onClick={() => move(spot.id, -1)} disabled={plan.stops[0] === spot.id} aria-label={`Move ${spot.name} earlier`}>↑</button>
                    <button type="button" className={btn} onClick={() => move(spot.id, 1)} disabled={plan.stops[plan.stops.length - 1] === spot.id} aria-label={`Move ${spot.name} later`}>↓</button>
                    <button type="button" className={btn} onClick={() => remove(spot.id)} aria-label={`Remove ${spot.name}`}>✕</button>
                  </span>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
