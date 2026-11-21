"use client";

/**
 * components/discover/NearYou.tsx: personalised discovery. Only after the visitor taps the button and
 * the browser grants permission: nearest attractions with distances, a map, food nearby, festivals
 * recorded in the calendar, and "hidden gems" (the lesser-visited stops, simply the catalog's
 * non-headline sites that are within reach). Coordinates stay in the browser (session only), except
 * when sent to /api/nearby for restaurant lookup.
 */

import { useMemo } from "react";
import { SPOTS } from "@/lib/discover/catalog";
import { formatKm, haversineKm } from "@/lib/discover/geo";
import { useFestivals, useLocation } from "@/lib/discover/hooks";
import SpotCard from "./SpotCard";
import SpotMap from "./SpotMap";
import NearbyServices from "./NearbyServices";
import FestivalMini from "./FestivalMini";

const GEMS = new Set(["ajima", "dhara", "budhanilkantha", "changu-narayan", "garden-of-dreams"]);

export default function NearYou() {
  const { location, status, request, clear } = useLocation();
  const ranked = useMemo(() => (location ? [...SPOTS].sort((a, b) => haversineKm(location, a) - haversineKm(location, b)) : []), [location]);
  const allFests = useFestivals();
  const fests = useMemo(() => allFests.filter((f) => f.status !== "past").slice(0, 2), [allFests]);

  if (!location) {
    return (
      <div className="rounded-[2rem] bg-gradient-to-br from-brick-deep to-wood p-8 text-center text-cream sm:p-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold">Personalised for you</p>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl">What&apos;s around you right now?</h2>
        <p className="mx-auto mt-3 max-w-xl text-cream/80">Share your location to see nearby heritage sites, places to eat, festivals and hidden gems, with distances and Google Maps directions. Your position stays in your browser.</p>
        <button type="button" onClick={request} disabled={status === "asking"} className="mt-7 inline-flex min-h-[52px] items-center rounded-full bg-marigold px-8 text-sm font-semibold text-wood shadow-lg transition hover:brightness-110 disabled:opacity-60">
          {status === "asking" ? "Waiting for permission…" : "📍 Show what's near me"}
        </button>
        {status === "denied" && <p className="mt-3 text-sm text-marigold">Location access was blocked. Allow it in your browser settings and try again.</p>}
        {status === "unsupported" && <p className="mt-3 text-sm text-marigold">This device can&apos;t share its location.</p>}
      </div>
    );
  }

  const nearest = ranked.slice(0, 3);
  const gems = ranked.filter((s) => GEMS.has(s.id) && !nearest.includes(s)).slice(0, 3);
  const far = ranked[0] && haversineKm(location, ranked[0]) > 40;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">Personalised for you</p>
          <h2 className="font-display mt-1 text-3xl text-wood sm:text-4xl">Near you</h2>
        </div>
        <button type="button" onClick={clear} className="text-sm font-semibold text-brick hover:text-brick-deep">Stop using my location</button>
      </div>
      {far && <p className="mt-3 rounded-2xl bg-paper p-3 text-sm text-wood/80">You seem to be far from the Kathmandu Valley (nearest listed place is {formatKm(haversineKm(location, ranked[0]))} away). Distances below are straight-line.</p>}

      <h3 className="mt-7 text-xs font-semibold uppercase tracking-widest text-wood/55">Closest attractions</h3>
      <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{nearest.map((s) => <SpotCard key={s.id} spot={s} from={location} />)}</div>

      <div className="mt-6">
        <SpotMap user={location} className="h-[340px]" pins={ranked.slice(0, 6).map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name, note: `${formatKm(haversineKm(location, s))} away` }))} />
      </div>

      <h3 className="mt-9 text-xs font-semibold uppercase tracking-widest text-wood/55">Eat nearby</h3>
      <div className="mt-3"><NearbyServices at={location} label="your location" /></div>

      {gems.length > 0 && (
        <>
          <h3 className="mt-9 text-xs font-semibold uppercase tracking-widest text-wood/55">Hidden local gems</h3>
          <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{gems.map((s) => <SpotCard key={s.id} spot={s} from={location} compact />)}</div>
        </>
      )}

      {fests.length > 0 && (
        <>
          <h3 className="mt-9 text-xs font-semibold uppercase tracking-widest text-wood/55">Festivals in the calendar</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">{fests.map((f) => <FestivalMini key={f.id} f={f} />)}</div>
        </>
      )}
    </div>
  );
}
