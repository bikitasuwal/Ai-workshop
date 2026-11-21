"use client";

/**
 * app/food/FoodView.tsx: food near the sights. Pick a destination, see what to eat there and
 * restaurants/cafés/hotels around it (live from Google Places when configured, otherwise a Maps search),
 * with a map and directions. No restaurant, rating or price is shown unless Google returned it.
 */

import { useState } from "react";
import PageLayout from "@/components/ui/PageLayout";
import { FOOD_CUISINES, FOOD_GUIDE, SPOTS, spotById } from "@/lib/discover/catalog";
import { mapsSearchUrl } from "@/lib/discover/geo";
import { useLocation } from "@/lib/discover/hooks";
import NearbyServices from "@/components/discover/NearbyServices";
import GoogleEmbed from "@/components/discover/GoogleEmbed";
import PageHeader from "@/components/discover/PageHeader";

export default function FoodView() {
  const [spotId, setSpotId] = useState("dhara");
  const [cuisine, setCuisine] = useState<(typeof FOOD_CUISINES)[number]>("All");
  const { location, request, status } = useLocation();
  const [useMe, setUseMe] = useState(false);

  const spot = spotById(spotId)!;
  const at = useMe && location ? location : spot;
  const label = useMe && location ? "your location" : spot.name;
  const dishes = FOOD_GUIDE.filter((d) => cuisine === "All" || d.cuisine === cuisine);
  const chip = (on: boolean) => `min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-semibold transition ${on ? "border-brick bg-brick text-cream" : "border-wood/20 bg-cream text-wood hover:border-brick"}`;

  return (
    <>
      <PageHeader eyebrow="Taste the valley" title="Foods & Restaurants" sub="Where to eat near the heritage sites: dishes worth trying, nearby places and directions." image="/images/culture/community.jpg" />
      <PageLayout underHero>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-wood/55">Near which place?</h2>
        <div className="rail -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {SPOTS.map((s) => (
            <button key={s.id} type="button" className={chip(!useMe && spotId === s.id)} onClick={() => { setSpotId(s.id); setUseMe(false); }}>{s.name}</button>
          ))}
          <button
            type="button"
            className={chip(useMe)}
            onClick={() => (location ? setUseMe(true) : request())}
            disabled={status === "asking"}
          >
            📍 {location ? "Near me" : status === "asking" ? "Asking…" : "Use my location"}
          </button>
        </div>
        {status === "denied" && <p className="mt-2 text-sm text-brick">Location was blocked. Allow it in your browser to search near you.</p>}

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="font-display text-2xl text-wood">Around {label}</h2>
            <div className="mt-4"><NearbyServices at={at} label={label} key={`${at.lat}${at.lng}`} /></div>
          </div>
          <div className="lg:col-span-2">
            <GoogleEmbed query={`restaurants near ${label === "your location" ? `${at.lat},${at.lng}` : label + ", Kathmandu"}`} place={at} title={`Restaurants near ${label}`} className="h-[420px]" />
            <a href={mapsSearchUrl(`restaurants near ${label}`, at)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-brick hover:text-brick-deep">Open this search in Google Maps ↗</a>
          </div>
        </div>

        <h2 className="font-display mt-14 text-2xl text-wood">What to eat</h2>
        <div className="rail -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {FOOD_CUISINES.map((c) => <button key={c} type="button" className={chip(cuisine === c)} onClick={() => setCuisine(c)}>{c}</button>)}
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((d) => (
            <li key={d.id} className="flex flex-col rounded-3xl border border-wood/10 bg-cream p-5 shadow-sm">
              <span className="w-fit rounded-full bg-paper px-3 py-1 text-[11px] font-semibold text-wood/70">{d.cuisine}</span>
              <h3 className="font-display mt-3 text-xl text-wood">{d.name}</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-wood/75">{d.blurb}</p>
              <a href={mapsSearchUrl(`${d.name} near ${label}`, at)} target="_blank" rel="noopener noreferrer" className="mt-4 text-[13px] font-semibold text-brick hover:text-brick-deep">Find it near {label} ↗</a>
            </li>
          ))}
        </ul>
      </PageLayout>
    </>
  );
}
