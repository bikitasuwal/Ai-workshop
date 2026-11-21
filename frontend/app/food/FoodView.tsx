"use client";

/**
 * app/food/FoodView.tsx: where to eat near Ward 16's heritage places.
 * Pick 22 Dhara or Pyatho Ajima from the dropdown; the page shows restaurants around it taken from
 * Google Maps: an embedded Google Maps search centred on the place, a button that opens the same search
 * in Google Maps, and a list of the nearest restaurants and cafÃ©s: Google Places results (ratings, prices,
 * photos) when GOOGLE_MAPS_API_KEY is set on the server, otherwise the OpenStreetMap list in lib/discover/foodOsm.ts.
 * Nothing is shown that the source did not return.
 */

import { useState } from "react";
import PageLayout from "@/components/ui/PageLayout";
import { FOOD_GUIDE, HOME_SPOTS, spotById } from "@/lib/discover/catalog";
import { mapsDirectionsUrl, mapsSearchUrl } from "@/lib/discover/geo";
import NearbyServices from "@/components/discover/NearbyServices";
import OsmFoodList from "@/components/discover/OsmFoodList";
import GoogleEmbed from "@/components/discover/GoogleEmbed";
import PageHeader from "@/components/discover/PageHeader";

export default function FoodView() {
  const [spotId, setSpotId] = useState(HOME_SPOTS[0].id);
  const spot = spotById(spotId) ?? HOME_SPOTS[0];
  const near = `restaurants near ${spot.lat},${spot.lng}`;

  return (
    <>
      <PageHeader eyebrow="Taste the neighbourhood" title="Foods & Restaurants" sub="Choose a heritage place to see the restaurants and cafés around it, with Google Maps links." image="/images/culture/community.jpg" />
      <PageLayout underHero>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="w-full sm:max-w-sm">
            <label htmlFor="place" className="text-xs font-semibold uppercase tracking-widest text-wood/55">Eat near</label>
            <select
              id="place"
              value={spotId}
              onChange={(e) => setSpotId(e.target.value)}
              className="mt-2 min-h-[52px] w-full rounded-full border border-wood/20 bg-cream px-5 text-[16px] font-semibold text-wood focus:border-brick focus:outline-none"
            >
              {HOME_SPOTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap gap-3 sm:ml-auto">
            <a href={mapsSearchUrl(near, spot)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center rounded-full bg-brick px-6 text-sm font-semibold text-cream hover:bg-brick-deep">
              Open restaurants in Google Maps â†—
            </a>
            <a href={mapsDirectionsUrl(spot)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center rounded-full border border-wood/20 px-6 text-sm font-semibold text-wood hover:border-brick hover:text-brick">
              Directions to {spot.name} â†—
            </a>
          </div>
        </div>

        <div className="mt-6">
          <GoogleEmbed key={spot.id} query={near} place={spot} title={`Restaurants near ${spot.name} on Google Maps`} className="h-[460px] sm:h-[540px]" />
        </div>

        <section className="mt-10" aria-label={`Restaurants near ${spot.name}`}>
          <h2 className="font-display text-2xl text-wood">Restaurants near {spot.name}</h2>
          <div className="mt-4"><NearbyServices key={spot.id} at={spot} label={spot.name} only="restaurant" fallback={<OsmFoodList at={spot} label={spot.name} />} /></div>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl text-wood">What to look for</h2>
          <p className="mt-1 text-sm text-wood/60">Local dishes worth trying. Tap one to search for it near {spot.name}.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOOD_GUIDE.filter((d) => d.cuisine !== "CafÃ©s").map((d) => (
              <li key={d.id} className="flex flex-col rounded-3xl border border-wood/10 bg-cream p-5 shadow-sm">
                <span className="w-fit rounded-full bg-paper px-3 py-1 text-[11px] font-semibold text-wood/70">{d.cuisine}</span>
                <h3 className="font-display mt-3 text-xl text-wood">{d.name}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-wood/75">{d.blurb}</p>
                <a href={mapsSearchUrl(`${d.name} near ${spot.lat},${spot.lng}`, spot)} target="_blank" rel="noopener noreferrer" className="mt-4 text-[13px] font-semibold text-brick hover:text-brick-deep">Find it near {spot.name} â†—</a>
              </li>
            ))}
          </ul>
        </section>
      </PageLayout>
    </>
  );
}
