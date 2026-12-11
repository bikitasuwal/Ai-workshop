"use client";

/**
 * app/food/FoodView.tsx: where to eat near Ward 16's heritage places.
 * Two dropdowns: the heritage place (all six Ward 16 heritage sites) and the type of place to show. The page shows an
 * interactive map with a pin for the place and for every restaurant or café listed (tap a pin for its name,
 * distance and a Google Maps link), beside a list of the nearest restaurants and cafés: Google Places results (ratings, prices,
 * photos) when GOOGLE_MAPS_API_KEY is set on the server, otherwise the OpenStreetMap list in lib/discover/foodOsm.ts.
 * Nothing is shown that the source did not return.
 */

import { useEffect, useMemo, useState } from "react";
import PageLayout from "@/components/ui/PageLayout";
import AskNudge from "@/components/chat/AskNudge";
import { useLanguage } from "@/i18n/LanguageContext";
import { spotText } from "@/lib/discover/catalog";
import { useDiscoverText } from "@/lib/discover/hooks";
import { HOME_SPOTS, spotById } from "@/lib/discover/catalog";
import NearbyServices from "@/components/discover/NearbyServices";
import OsmFoodList, { FOOD_FILTERS, foodNear, type FoodFilter } from "@/components/discover/OsmFoodList";
import SpotMap, { type MapPin } from "@/components/discover/SpotMap";
import { formatKm, mapsDirectionsUrl } from "@/lib/discover/geo";
import type { PlaceRating } from "@/app/api/food-ratings/route";

export default function FoodView() {
  const { t, isNepali } = useLanguage();
  const ui = useDiscoverText();
  const [spotId, setSpotId] = useState(HOME_SPOTS[0].id);
  const spot = spotById(spotId) ?? HOME_SPOTS[0];
  const [filter, setFilter] = useState<FoodFilter>("all");
  // Google ratings for the 30 nearest places (only when the server has a Places key)
  const [ratings, setRatings] = useState<Record<string, PlaceRating>>({});
  const [ratingsEnabled, setRatingsEnabled] = useState(false);
  useEffect(() => {
    let live = true;
    const batch = foodNear(spot, filter).slice(0, 30).map(({ p }) => ({ id: p.id, name: p.name, lat: p.lat, lng: p.lng }));
    for (let i = 0; i < batch.length; i += 10) {
      fetch("/api/food-ratings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ places: batch.slice(i, i + 10) }) })
        .then((r) => r.json())
        .then((d) => { if (live && d.enabled) { setRatingsEnabled(true); setRatings((prev) => ({ ...prev, ...d.ratings })); } })
        .catch(() => { });
    }
    return () => { live = false; };
  }, [spot, filter]);

  // one pin for the heritage place and one for every restaurant or café in the list
  const pins = useMemo<MapPin[]>(
    () => [
      { id: spot.id, lat: spot.lat, lng: spot.lng, label: spotText(spot, isNepali).name, note: ui.heritagePlace, color: "#d8421e", icon: "star" },
      ...foodNear(spot, filter).map(({ p, km }): MapPin => ({
        id: p.id, lat: p.lat, lng: p.lng, label: p.name, note: [ratings[p.id]?.rating !== undefined ? `${ui.rated} ${ratings[p.id].rating!.toFixed(1)}${ratings[p.id].count ? ` (${ratings[p.id].count})` : ""}` : null, `${formatKm(km)} ${ui.from} ${spotText(spot, isNepali).name}`].filter(Boolean).join(" · "), color: "#1f4e5f", icon: "food",
        href: mapsDirectionsUrl(p), hrefLabel: `${ui.directionsInMaps} →`,
      })),
    ],
    [spot, filter, ratings, isNepali, ui.directionsInMaps, ui.from, ui.heritagePlace, ui.rated],
  );

  return (
    <>
      <PageLayout className="pt-24! md:pt-24! lg:pt-28!">
        {/* <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl text-wood sm:text-4xl">{ui.foodTitle}</h1>
          <AskNudge inline id="food-page" text={t("nudge.foodPage", "Ask our guide about Newari offerings")} question="What are Samay Baji and Aila, and what do people offer here?" context={{ section: "food", label: ui.foodTitle }} className="" />
        </div> */}
        <div className="grid items-start gap-8 lg:grid-cols-2">
          {/* left column: the two dropdowns, then the list */}
          <div className="min-w-0">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="place" className="text-xs font-semibold uppercase tracking-widest text-wood/55">{ui.eatNear}</label>
                <select id="place" value={spotId} onChange={(e) => setSpotId(e.target.value)} className="mt-2 min-h-[52px] w-full rounded-full border border-wood/20 bg-cream px-5 text-[16px] font-semibold text-wood focus:border-brick focus:outline-none">
                  {HOME_SPOTS.map((s) => <option key={s.id} value={s.id}>{spotText(s, isNepali).name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="kind" className="text-xs font-semibold uppercase tracking-widest text-wood/55">{ui.show}</label>
                <select id="kind" value={filter} onChange={(e) => setFilter(e.target.value as FoodFilter)} className="mt-2 min-h-[52px] w-full rounded-full border border-wood/20 bg-cream px-5 text-[16px] font-semibold text-wood focus:border-brick focus:outline-none">
                  {FOOD_FILTERS.map((f) => <option key={f.id} value={f.id}>{ui[f.key]}</option>)}
                </select>
              </div>
            </div>

            <section aria-label={`${ui.restaurantsNear} ${spotText(spot, isNepali).name}`}>
              <NearbyServices key={spot.id} at={spot} label={spotText(spot, isNepali).name} only="restaurant" narrow fallback={<OsmFoodList key={filter} at={spot} label={spotText(spot, isNepali).name} filter={filter} ratings={ratings} ratingsEnabled={ratingsEnabled} />} />
            </section>
          </div>

          {/* right column: the map */}
          <div className="lg:sticky lg:top-24">
            <SpotMap key={spot.id} label={ui.mapLabel} pins={pins} className="h-[380px] lg:h-[calc(100svh-8rem)] lg:min-h-[480px]" />
          </div>
        </div>
      </PageLayout>
    </>
  );
}
