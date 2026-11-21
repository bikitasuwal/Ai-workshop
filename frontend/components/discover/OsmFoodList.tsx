"use client";

/**
 * components/discover/OsmFoodList.tsx: the restaurants and cafés around a heritage place, from the
 * OpenStreetMap snapshot in lib/discover/foodOsm.ts, nearest first. The type filter is chosen by the parent (a dropdown on the Food page). Each card opens
 * the place in Google Maps (live hours, photos and reviews live there) or starts directions.
 */

import { useMemo, useState } from "react";
import { OSM_FOOD, OSM_FOOD_SNAPSHOT, type FoodPlace } from "@/lib/discover/foodOsm";
import type { PlaceRating } from "@/app/api/food-ratings/route";
import { formatKm, haversineKm, mapsDirectionsUrl, mapsSearchUrl, type LL } from "@/lib/discover/geo";
import { Phone, Star } from "lucide-react";

const KIND: Record<FoodPlace["kind"], string> = { restaurant: "Restaurant", cafe: "Café", fast_food: "Fast food", food_court: "Food court" };
export const FOOD_FILTERS = [
  { id: "all", label: "All" },
  { id: "restaurant", label: "Restaurants" },
  { id: "cafe", label: "Cafés" },
  { id: "fast_food", label: "Fast food & snacks" },
] as const;
const PAGE = 12;

export type FoodFilter = (typeof FOOD_FILTERS)[number]["id"];

/** The snapshot places of one type, nearest to `at` first. Shared by the list and the map pins. */
export function foodNear(at: LL, filter: FoodFilter) {
  return OSM_FOOD.filter((p) => filter === "all" || p.kind === filter || (filter === "fast_food" && p.kind === "food_court"))
    .map((p) => ({ p, km: haversineKm(at, p) }))
    .sort((a, b) => a.km - b.km);
}

/** Re-mount with a new `key` when `filter` changes so the "show more" count resets. */
export default function OsmFoodList({ at, label, filter, ratings, ratingsEnabled }: { at: LL; label: string; filter: FoodFilter; ratings: Record<string, PlaceRating>; ratingsEnabled: boolean }) {
  const [shown, setShown] = useState(PAGE);
  const list = useMemo(() => foodNear(at, filter), [at, filter]);

  return (
    <div>
      <p className="mb-4 text-sm text-wood/60">{list.length} places within 1.5 km of {label}, nearest first.</p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {list.slice(0, shown).map(({ p, km }) => (
          <li key={p.id} className="flex flex-col rounded-3xl border border-wood/10 bg-cream p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold leading-snug text-wood">{p.name}</h3>
              <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold text-wood/70">{formatKm(km)}</span>
            </div>
            <p className="mt-1 text-xs text-wood/55">{[KIND[p.kind], p.cuisine].filter(Boolean).join(" · ")}</p>
            {ratings[p.id]?.rating !== undefined && (
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-wood" aria-label={`Rated ${ratings[p.id].rating} out of 5 on Google`}>
                <span className="font-semibold">{ratings[p.id].rating!.toFixed(1)}</span>
                <Stars value={ratings[p.id].rating!} />
                {ratings[p.id].count !== undefined && <span className="text-xs text-wood/55">({ratings[p.id].count})</span>}
                {ratings[p.id].price && <span className="text-xs text-wood/55">· {ratings[p.id].price}</span>}
              </p>
            )}
            {p.phone && <p className="mt-1 flex items-center gap-1 text-xs text-wood/65"><Phone className="h-3 w-3" aria-hidden />{p.phone}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[13px] font-semibold">
              <a href={ratings[p.id]?.url ?? mapsSearchUrl(p.name, p)} target="_blank" rel="noopener noreferrer" className="text-brick hover:text-brick-deep">View on Google Maps ↗</a>
              <a href={mapsDirectionsUrl(p) /* no origin: Google Maps then starts from the visitor's own current location */} target="_blank" rel="noopener noreferrer" className="text-wood/70 hover:text-brick">Directions ↗</a>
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
        Names and positions from OpenStreetMap (snapshot {OSM_FOOD_SNAPSHOT}), © OpenStreetMap contributors. {ratingsEnabled ? "Ratings and prices are from Google; places without one weren't matched on Google Maps." : "Ratings aren't available yet (they need a Google Places key on the server)."} Opening hours aren&apos;t included; check Google Maps before you go.
      </p>
    </div>
  );
}

/** Five stars, filled to the nearest half, like Google Maps. */
export function Stars({ value }: { value: number }) {
  return (
    <span aria-hidden className="relative inline-flex text-wood/20">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
      <span className="absolute inset-y-0 left-0 flex overflow-hidden text-marigold" style={{ width: `${(Math.round(value * 2) / 2 / 5) * 100}%` }}>
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 shrink-0 fill-current" />)}
      </span>
    </span>
  );
}
