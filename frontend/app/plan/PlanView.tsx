"use client";

/**
 * app/plan/PlanView.tsx: the editable one-day itinerary.
 * State lives in the URL (?stops=a,b,c&start=09:00&lunch=1) so a plan can be shared and survives reloads.
 * Reorder, remove, add stops, change the start time, toggle lunch, auto-order by proximity, start from the
 * visitor's location. The route is drawn on an interactive map and opens in Google Maps.
 */

import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageLayout from "@/components/ui/PageLayout";
import { SPOTS, spotById, type Spot } from "@/lib/discover/catalog";
import { buildSchedule, fmtClock, planFromParams, planToQuery, type PlanState } from "@/lib/discover/itinerary";
import { formatKm, formatMinutes, mapsRouteUrl, orderByNearest } from "@/lib/discover/geo";
import { useLocation } from "@/lib/discover/hooks";
import ItineraryTimeline from "@/components/discover/ItineraryTimeline";
import SpotMap from "@/components/discover/SpotMap";
import GoogleEmbed from "@/components/discover/GoogleEmbed";

const PRESETS: { label: string; stops: string[] }[] = [
  { label: "Kathmandu highlights", stops: ["dhara", "swayambhunath", "kathmandu-durbar", "pashupatinath", "boudhanath"] },
  { label: "Balaju & the north", stops: ["dhara", "ajima", "budhanilkantha", "swayambhunath"] },
  { label: "Newar towns", stops: ["patan-durbar", "bhaktapur-durbar", "changu-narayan"] },
];

export default function PlanView() {
  const sp = useSearchParams();
  const initial = useMemo(() => planFromParams(new URLSearchParams(sp.toString())), [sp]);
  const [plan, setPlan] = useState<PlanState>(initial);
  const [fromMe, setFromMe] = useState(false);
  const [mapTab, setMapTab] = useState<"interactive" | "google">("interactive");
  const { location, request, status } = useLocation();
  const origin = fromMe ? location : null;

  const update = useCallback((next: PlanState) => {
    setPlan(next);
    try { window.history.replaceState(null, "", `/plan?${planToQuery(next)}`); } catch { /* ignore */ }
  }, []);

  const spots = plan.stops.map(spotById).filter((s): s is Spot => !!s);
  const entries = buildSchedule(plan, origin);
  const stopEntries = entries.filter((e) => e.type === "stop");
  const last = stopEntries[stopEntries.length - 1];
  const totalTravel = stopEntries.reduce((n, e) => n + (e.type === "stop" ? e.travel?.minutes ?? 0 : 0), 0);
  const totalKm = stopEntries.reduce((n, e) => n + (e.type === "stop" ? e.travel?.km ?? 0 : 0), 0);
  const available = SPOTS.filter((s) => !plan.stops.includes(s.id));
  const chip = "min-h-[40px] rounded-full border border-wood/20 bg-cream px-4 text-sm font-semibold text-wood transition hover:border-brick hover:text-brick";
  const routePts = origin ? [origin, ...spots] : spots;

  return (
    <PageLayout>
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">Trip planner</p>
      <h1 className="font-display mt-2 text-4xl text-wood sm:text-5xl">Your day in the valley</h1>
      <p className="mt-3 max-w-2xl text-wood/75">Add, remove and reorder stops. Visit lengths are planning defaults and travel times are estimates; open the route in Google Maps for live times and traffic.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-wood/10 bg-cream p-4 shadow-sm">
            <label className="flex items-center gap-2 text-sm font-semibold text-wood">
              Start
              <input type="time" value={plan.start} onChange={(e) => e.target.value && update({ ...plan, start: e.target.value })} className="min-h-[40px] rounded-full border border-wood/20 bg-paper px-3" />
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-wood">
              <input type="checkbox" checked={plan.lunch} onChange={(e) => update({ ...plan, lunch: e.target.checked })} className="h-4 w-4 accent-brick" /> Lunch break
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-wood">
              <input
                type="checkbox"
                checked={fromMe && !!location}
                onChange={(e) => (e.target.checked ? (location ? setFromMe(true) : (request(), setFromMe(true))) : setFromMe(false))}
                className="h-4 w-4 accent-brick"
              />
              Start from my location
            </label>
            <button type="button" className={`${chip} ml-auto`} onClick={() => update({ ...plan, stops: orderByNearest(origin ?? spots[0] ?? { lat: 27.7343705, lng: 85.3015573 }, spots).map((s) => s.id) })} disabled={spots.length < 2}>
              ⇅ Order by distance
            </button>
          </div>
          {status === "denied" && fromMe && <p className="text-sm text-brick">Location was blocked, so the plan starts at the first stop.</p>}

          {spots.length ? (
            <ItineraryTimeline plan={plan} origin={origin} onChange={update} />
          ) : (
            <div className="rounded-3xl border border-dashed border-marigold/70 bg-paper/60 p-8 text-center">
              <p className="font-display text-xl text-wood">No stops yet</p>
              <p className="mt-1 text-sm text-wood/70">Start from a ready-made day, or add places below.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {PRESETS.map((p) => <button key={p.label} type="button" className={chip} onClick={() => update({ ...plan, stops: orderByNearest(spotById(p.stops[0])!, p.stops.map((i) => spotById(i)!)).map((s) => s.id) })}>{p.label}</button>)}
              </div>
            </div>
          )}

          {available.length > 0 && (
            <div>
              <label htmlFor="add-stop" className="text-xs font-semibold uppercase tracking-widest text-wood/55">Add a stop</label>
              <div className="mt-2 flex gap-2">
                <select
                  id="add-stop"
                  value=""
                  onChange={(e) => e.target.value && update({ ...plan, stops: [...plan.stops, e.target.value] })}
                  className="min-h-[44px] w-full max-w-sm rounded-full border border-wood/20 bg-cream px-4 text-[16px]"
                >
                  <option value="">Choose a place…</option>
                  {available.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div role="tablist" className="flex gap-2">
              {(["interactive", "google"] as const).map((t) => (
                <button key={t} role="tab" aria-selected={mapTab === t} onClick={() => setMapTab(t)} className={`min-h-[40px] rounded-full border px-4 text-sm font-semibold ${mapTab === t ? "border-brick bg-brick text-cream" : "border-wood/20 text-wood"}`}>
                  {t === "interactive" ? "Route map" : "Google route"}
                </button>
              ))}
            </div>
            {mapTab === "interactive" || routePts.length < 2 ? (
              <SpotMap route className="h-[400px]" user={origin} pins={spots.map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name, note: s.area, numbered: true }))} />
            ) : (
              <GoogleEmbed stops={routePts} title="Google Maps route for your day" className="h-[400px]" />
            )}
            {last && last.type === "stop" && (
              <dl className="grid grid-cols-3 gap-3 rounded-3xl bg-paper p-4 text-center text-sm">
                <div><dt className="text-wood/55">Stops</dt><dd className="text-lg font-semibold">{spots.length}</dd></div>
                <div><dt className="text-wood/55">Travel (est.)</dt><dd className="text-lg font-semibold">{formatMinutes(totalTravel)}<span className="block text-xs font-normal text-wood/55">{formatKm(totalKm)}</span></dd></div>
                <div><dt className="text-wood/55">Done around</dt><dd className="text-lg font-semibold">{fmtClock(last.leave)}</dd></div>
              </dl>
            )}
            {spots.length > 0 && (
              <a href={mapsRouteUrl(spots, origin ?? undefined)} target="_blank" rel="noopener noreferrer" className="flex min-h-[50px] items-center justify-center rounded-full bg-brick px-6 text-sm font-semibold text-cream hover:bg-brick-deep">
                Open full route in Google Maps ↗
              </a>
            )}
            {spots.length > 9 && <p className="text-xs text-wood/60">Google Maps links carry up to 9 stops between start and end.</p>}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
