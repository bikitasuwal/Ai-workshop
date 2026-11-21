"use client";

/**
 * components/discover/SpotDetail.tsx: one destination. Photo, description, directions, a map with
 * nearby places, and automatic "nearby" recommendations: restaurants, cafés, hotels (Google Places or
 * a Maps search), other heritage sites and attractions.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import { SPOTS, type Spot } from "@/lib/discover/catalog";
import { formatKm, haversineKm, mapsDirectionsUrl } from "@/lib/discover/geo";
import { useLocation, useSpotMedia } from "@/lib/discover/hooks";
import AskButton from "@/components/AskButton";
import SpotCard from "./SpotCard";
import SpotMap from "./SpotMap";
import GoogleEmbed from "./GoogleEmbed";
import NearbyServices from "./NearbyServices";

export default function SpotDetail({ spot }: { spot: Spot }) {
  const media = useSpotMedia([spot.id])(spot.id);
  const { location, request, status } = useLocation();
  const [mapTab, setMapTab] = useState<"interactive" | "google">("interactive");
  const nearby = useMemo(
    () => SPOTS.filter((s) => s.id !== spot.id).map((s) => ({ s, km: haversineKm(spot, s) })).sort((a, b) => a.km - b.km).slice(0, 4),
    [spot],
  );
  const hero = spot.photo ?? media?.image;
  const km = location ? haversineKm(location, spot) : undefined;

  return (
    <>
      <section className="relative isolate flex min-h-[56svh] items-end overflow-hidden bg-wood text-cream">
        {hero && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={hero} alt={spot.name} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wood via-wood/50 to-wood/30" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-cream/70">
            <Link href="/heritage" className="hover:text-marigold">Heritage sites</Link> <span aria-hidden>/</span> {spot.category}
          </nav>
          <h1 className="font-display mt-3 text-4xl leading-tight sm:text-6xl">{spot.name}</h1>
          <p className="mt-2 text-cream/80">{spot.area}{km !== undefined && ` · ${formatKm(km)} from you`}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={mapsDirectionsUrl(spot, location ?? undefined)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center rounded-full bg-marigold px-6 text-sm font-semibold text-wood hover:brightness-110">
              Get directions ↗
            </a>
            <Link href={`/plan?stops=${spot.id}`} className="inline-flex min-h-[48px] items-center rounded-full border border-cream/60 px-6 text-sm font-semibold hover:bg-cream hover:text-wood">
              Plan a day here
            </Link>
            {spot.href && (
              <Link href={spot.href} className="inline-flex min-h-[48px] items-center rounded-full border border-cream/60 px-6 text-sm font-semibold hover:bg-cream hover:text-wood">
                Full heritage story →
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="font-display text-2xl text-wood">About this place</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-wood/85">{spot.blurb}</p>
            {media?.extract && spot.source === "reference" && (
              <p className="mt-3 text-[16px] leading-relaxed text-wood/75">
                {media.extract}{" "}
                {media.sourceUrl && <a href={media.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-brick underline">Source: Wikipedia (CC BY-SA)</a>}
              </p>
            )}
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <div><dt className="text-wood/55">Type</dt><dd className="font-semibold">{spot.category}</dd></div>
              <div><dt className="text-wood/55">Area</dt><dd className="font-semibold">{spot.area}</dd></div>
              <div><dt className="text-wood/55">Suggested visit</dt><dd className="font-semibold">about {spot.visitMinutes} min <span className="font-normal text-wood/50">(planning default)</span></dd></div>
            </dl>
            <p className="mt-4 text-xs text-wood/50">
              {spot.approximate ? "Map position is approximate. " : ""}Opening hours, entry fees and ratings aren&apos;t listed here: check Google Maps or the site itself before you go.
            </p>
            {spot.source === "project" && (
              <AskButton question={`Tell me about ${spot.name}`} className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-brick/40 px-5 text-sm font-semibold text-brick hover:bg-brick hover:text-cream">
                Ask the Heritage Guide about this place
              </AskButton>
            )}
          </div>
          <div className="lg:col-span-2">
            <div role="tablist" className="mb-3 flex gap-2">
              {(["interactive", "google"] as const).map((t) => (
                <button key={t} role="tab" aria-selected={mapTab === t} onClick={() => setMapTab(t)} className={`min-h-[40px] rounded-full border px-4 text-sm font-semibold ${mapTab === t ? "border-brick bg-brick text-cream" : "border-wood/20 text-wood"}`}>
                  {t === "interactive" ? "Nearby map" : "Google Maps"}
                </button>
              ))}
            </div>
            {mapTab === "interactive" ? (
              <SpotMap
                className="h-[360px]"
                user={location}
                pins={[
                  { id: spot.id, lat: spot.lat, lng: spot.lng, label: spot.name, note: "This place", color: "#d8421e" },
                  ...nearby.map(({ s, km: d }) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name, note: `${formatKm(d)} from ${spot.name}`, color: "#1f4e5f" })),
                ]}
                highlightId={spot.id}
              />
            ) : (
              <GoogleEmbed place={spot} query={`${spot.name}, Kathmandu`} title={`Google Map of ${spot.name}`} className="h-[360px]" />
            )}
            {!location && (
              <button type="button" onClick={request} disabled={status === "asking"} className="mt-3 text-sm font-semibold text-brick hover:text-brick-deep">
                📍 Show my distance and start directions from where I am
              </button>
            )}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl text-wood">Eat &amp; stay nearby</h2>
          <p className="mb-5 mt-1 text-sm text-wood/60">Restaurants, cafés and hotels around {spot.name}.</p>
          <NearbyServices at={spot} label={spot.name} />
        </section>

        <section>
          <h2 className="font-display text-2xl text-wood">More to see nearby</h2>
          <p className="mb-5 mt-1 text-sm text-wood/60">Distances are straight-line from {spot.name}.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map(({ s }) => <SpotCard key={s.id} spot={s} from={spot} compact />)}
          </div>
        </section>
      </div>
    </>
  );
}
