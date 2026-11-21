"use client";

/**
 * components/discover/OsmFoodList.tsx: the restaurants and cafés around a heritage place, from the
 * OpenStreetMap snapshot in lib/discover/foodOsm.ts, nearest first, with a type filter. Each card opens
 * the place in Google Maps (live hours, photos and reviews live there) or starts directions.
 */

import { useMemo, useState } from "react";
import { OSM_FOOD, OSM_FOOD_SNAPSHOT, type FoodPlace } from "@/lib/discover/foodOsm";
import { formatKm, haversineKm, mapsDirectionsUrl, mapsSearchUrl, type LL } from "@/lib/discover/geo";

const KIND: Record<FoodPlace["kind"], string> = { restaurant: "Restaurant", cafe: "Café", fast_food: "Fast food", food_court: "Food court" };
const FILTERS = [
  { id: "all", label: "All" },
  { id: "restaurant", label: "Restaurants" },
  { id: "cafe", label: "Cafés" },
  { id: "fast_food", label: "Fast food & snacks" },
] as const;
const PAGE = 12;

export default function OsmFoodList({ at, label }: { at: LL; label: string }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(
    () =>
      OSM_FOOD.filter((p) => filter === "all" || p.kind === filter || (filter === "fast_food" && p.kind === "food_court"))
        .map((p) => ({ p, km: haversineKm(at, p) }))
        .sort((a, b) => a.km - b.km),
    [at, filter],
  );

  return (
    <div>
      <div role="group" aria-label="Filter by type" className="rail -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => { setFilter(f.id); setShown(PAGE); }}
            className={`min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-semibold transition ${filter === f.id ? "border-brick bg-brick text-cream" : "border-wood/20 bg-cream text-wood hover:border-brick"}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="mb-4 mt-4 text-sm text-wood/60">{list.length} places within 1.5 km of {label}, nearest first.</p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, shown).map(({ p, km }) => (
          <li key={p.id} className="flex flex-col rounded-3xl border border-wood/10 bg-cream p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold leading-snug text-wood">{p.name}</h3>
              <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold text-wood/70">{formatKm(km)}</span>
            </div>
            <p className="mt-1 text-xs text-wood/55">{[KIND[p.kind], p.cuisine].filter(Boolean).join(" · ")}</p>
            {p.phone && <p className="mt-1 text-xs text-wood/65">☎ {p.phone}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[13px] font-semibold">
              <a href={mapsSearchUrl(p.name, p)} target="_blank" rel="noopener noreferrer" className="text-brick hover:text-brick-deep">View on Google Maps ↗</a>
              <a href={mapsDirectionsUrl(p, at)} target="_blank" rel="noopener noreferrer" className="text-wood/70 hover:text-brick">Directions ↗</a>
            </div>
          </li>
        ))}
      </ul>

      {shown < list.length && (
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="min-h-[46px] rounded-full border border-wood/20 px-6 text-sm font-semibold text-wood hover:border-brick hover:text-brick">
            Show more ({list.length - shown} left)
          </button>
        </div>
      )}

      <p className="mt-6 text-xs text-wood/50">
        Names and positions from OpenStreetMap (snapshot {OSM_FOOD_SNAPSHOT}), © OpenStreetMap contributors. Ratings, prices and opening hours aren&apos;t included here; check Google Maps before you go.
      </p>
    </div>
  );
}
