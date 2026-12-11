"use client";

/**
 * components/discover/OsmFoodList.tsx: the restaurants and cafés around a heritage place, from the
 * OpenStreetMap snapshot in lib/discover/foodOsm.ts, nearest first. The type filter is chosen by the parent (a dropdown on the Food page). Each card opens
 * the place in Google Maps (live hours, photos and reviews live there) or starts directions.
 */

import { useMemo, useState } from "react";
import { OSM_FOOD, OSM_FOOD_SNAPSHOT, type FoodPlace } from "@/lib/discover/foodOsm";
import type { PlaceRating } from "@/app/api/food-ratings/route";
import { useDiscoverText } from "@/lib/discover/hooks";
import { useLanguage } from "@/i18n/LanguageContext";
import { neDateText, digits } from "@/lib/i18n-format";
import { formatKm, haversineKm, mapsDirectionsUrl, mapsSearchUrl, type LL } from "@/lib/discover/geo";
import { Phone, Star } from "lucide-react";

/** `key` is the interface-text key for the option's label (see lib/discover/text.ts). */
export const FOOD_FILTERS = [
  { id: "all", key: "all" },
  { id: "restaurant", key: "restaurants" },
  { id: "cafe", key: "cafes" },
  { id: "fast_food", key: "fastFood" },
] as const;
const PAGE = 12;

export type FoodFilter = (typeof FOOD_FILTERS)[number]["id"];

/** The snapshot places of one type within 1.5 km of `at`, nearest first. Shared by the list and the map pins. */
export function foodNear(at: LL, filter: FoodFilter) {
  return OSM_FOOD.filter((p) => filter === "all" || p.kind === filter || (filter === "fast_food" && p.kind === "food_court"))
    .map((p) => ({ p, km: haversineKm(at, p) }))
    .filter(({ km }) => km <= 1.5)
    .sort((a, b) => a.km - b.km);
}

/** Re-mount with a new `key` when `filter` changes so the "show more" count resets. */
export default function OsmFoodList({ at, label, filter, ratings, ratingsEnabled }: { at: LL; label: string; filter: FoodFilter; ratings: Record<string, PlaceRating>; ratingsEnabled: boolean }) {
  const ui = useDiscoverText();
  const { isNepali } = useLanguage();
  const KIND: Record<FoodPlace["kind"], string> = { restaurant: ui.kindRestaurant, cafe: ui.kindCafe, fast_food: ui.kindFastFood, food_court: ui.kindFoodCourt };
  const [shown, setShown] = useState(PAGE);
  const list = useMemo(() => foodNear(at, filter), [at, filter]);

  return (
    <div>
      <p className="mb-4 text-sm text-wood/60">{digits(list.length, isNepali)} {ui.placesWithin} {label}, {ui.nearestFirst}.</p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {list.slice(0, shown).map(({ p, km }) => (
          <li key={p.id} className="flex flex-col rounded-3xl border border-wood/10 bg-cream p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold leading-snug text-wood">{p.name}</h3>
              <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold text-wood/70">{formatKm(km)}</span>
            </div>
            <p className="mt-1 text-xs text-wood/55">{[KIND[p.kind], p.cuisine].filter(Boolean).join(" · ")}</p>
            {ratings[p.id]?.rating !== undefined && (
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-wood" aria-label={`${ui.rated} ${ratings[p.id].rating}/5 Google`}>
                <span className="font-semibold">{ratings[p.id].rating!.toFixed(1)}</span>
                <Stars value={ratings[p.id].rating!} />
                {ratings[p.id].count !== undefined && <span className="text-xs text-wood/55">({ratings[p.id].count})</span>}
                {ratings[p.id].price && <span className="text-xs text-wood/55">· {ratings[p.id].price}</span>}
              </p>
            )}
            {p.phone && <p className="mt-1 flex items-center gap-1 text-xs text-wood/65"><Phone className="h-3 w-3" aria-hidden />{p.phone}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[13px] font-semibold">
              <a href={ratings[p.id]?.url ?? mapsSearchUrl(p.name, p)} target="_blank" rel="noopener noreferrer" className="relative after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] text-brick hover:text-brick-deep">{ui.viewOnMaps} ↗</a>
              <a href={mapsDirectionsUrl(p) /* no origin: Google Maps then starts from the visitor's own current location */} target="_blank" rel="noopener noreferrer" className="relative after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] text-wood/70 hover:text-brick">{ui.directions} ↗</a>
            </div>
          </li>
        ))}
      </ul>

      {shown < list.length && (
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="min-h-[46px] rounded-full border border-wood/20 px-6 text-sm font-semibold text-wood hover:border-brick hover:text-brick">
            {ui.showMore} ({digits(list.length - shown, isNepali)} {ui.left})
          </button>
        </div>
      )}

      <p className="mt-6 text-xs text-wood/50">
        {ui.osmNote} {neDateText(OSM_FOOD_SNAPSHOT, isNepali)}), {ui.osmCredit} {ratingsEnabled ? ui.ratingsOn : ui.ratingsOff}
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
