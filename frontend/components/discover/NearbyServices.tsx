"use client";

/**
 * components/discover/NearbyServices.tsx: restaurants, cafés and hotels near a point.
 * Live Google Places results when the server has a key. Otherwise: the dish guide plus a one-tap
 * Google Maps search. Ratings and prices only ever appear when Google supplied them.
 */

import { useEffect, useState, type ReactNode } from "react";
import { FOOD_GUIDE } from "@/lib/discover/catalog";
import { formatKm, mapsDirectionsUrl, mapsSearchUrl, type LL } from "@/lib/discover/geo";
import type { NearbyPlace } from "@/app/api/nearby/route";
import { Star } from "lucide-react";

type Tab = "restaurant" | "cafe" | "lodging";
const TABS: { id: Tab; label: string; search: string }[] = [
  { id: "restaurant", label: "Restaurants", search: "restaurants" },
  { id: "cafe", label: "Cafés", search: "cafes" },
  { id: "lodging", label: "Hotels & stays", search: "hotels" },
];

export default function NearbyServices({ at, label, initial = "restaurant", only, fallback, narrow = false }: { at: LL; label: string; initial?: Tab; only?: Tab; fallback?: ReactNode; narrow?: boolean }) {
  const [tab, setTab] = useState<Tab>(only ?? initial);
  const [state, setState] = useState<{ key: string; live: boolean; places: NearbyPlace[] } | null>(null);
  const key = `${tab}:${at.lat.toFixed(4)},${at.lng.toFixed(4)}`;

  useEffect(() => {
    let on = true;
    fetch(`/api/nearby?lat=${at.lat}&lng=${at.lng}&type=${tab}`)
      .then((r) => r.json())
      .then((d) => on && setState({ key, live: !!d.live, places: d.places ?? [] }))
      .catch(() => on && setState({ key, live: false, places: [] }));
    return () => { on = false; };
  }, [key, at.lat, at.lng, tab]);

  const current = TABS.find((t) => t.id === tab)!;
  const loading = !state || state.key !== key;
  const searchHref = mapsSearchUrl(`${current.search} near ${label}`, at);

  return (
    <div>
      <div role="tablist" aria-label="Nearby services" className={`flex flex-wrap gap-2 ${only ? "hidden" : ""}`}>
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-[40px] rounded-full border px-4 text-sm font-semibold transition ${tab === t.id ? "border-brick bg-brick text-cream" : "border-wood/20 bg-cream text-wood hover:border-brick"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-5 text-sm text-wood/60">Looking nearby…</p>
      ) : state.live && state.places.length ? (
        <>
          <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${narrow ? "lg:grid-cols-1 xl:grid-cols-2" : "lg:grid-cols-3"}`}>
            {state.places.map((p) => (
              <li key={p.id} className="flex overflow-hidden rounded-2xl border border-wood/10 bg-cream shadow-sm">
                {p.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt="" loading="lazy" className="h-full w-24 shrink-0 object-cover" />
                )}
                <div className="min-w-0 flex-1 p-3">
                  <p className="truncate font-semibold text-wood">{p.name}</p>
                  <p className="truncate text-xs text-wood/55">{[p.kind, formatKm(p.km)].filter(Boolean).join(" · ")}</p>
                  <p className="mt-1 text-xs text-wood/70">
                    {p.rating !== undefined && <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-current text-marigold" aria-hidden />{p.rating.toFixed(1)}{p.ratingCount ? ` (${p.ratingCount})` : ""}</span>}
                    {p.priceLevel && <span className="ml-2">{p.priceLevel}</span>}
                  </p>
                  <a href={mapsDirectionsUrl(p)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-[13px] font-semibold text-brick hover:text-brick-deep">
                    Open in Google Maps ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-wood/50">Results, ratings and prices from Google Places.</p>
        </>
      ) : fallback ? (
        <div className="mt-5">{fallback}</div>
      ) : (
        <div className="mt-5 rounded-3xl border border-dashed border-marigold/60 bg-paper/60 p-5">
          <p className="text-sm text-wood/80">
            Live restaurant listings, ratings and prices need a Google Places key on the server, which isn&apos;t set up here.
            Open a live Google Maps search for {current.search} near {label}:
          </p>
          <a href={searchHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center rounded-full bg-brick px-5 text-sm font-semibold text-cream hover:bg-brick-deep">
            Search {current.search} near {label} ↗
          </a>
          {tab !== "lodging" && !only && (
            <>
              <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-wood/55">What to look for</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {FOOD_GUIDE.filter((f) => (tab === "cafe" ? f.cuisine === "Cafés" : f.cuisine !== "Cafés")).map((f) => (
                  <li key={f.id}>
                    <a href={mapsSearchUrl(`${f.name} near ${label}`, at)} target="_blank" rel="noopener noreferrer" title={f.blurb} className="inline-flex rounded-full border border-wood/15 bg-cream px-3 py-1.5 text-xs font-medium text-wood hover:border-brick hover:text-brick">
                      {f.name}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
