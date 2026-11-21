"use client";

/** app/heritage/HeritageView.tsx: destination discovery with category filters, search, near-me sorting and a map. */

import { useMemo, useState } from "react";
import PageLayout from "@/components/ui/PageLayout";
import { HERITAGE_CATEGORIES, SPOTS } from "@/lib/discover/catalog";
import { haversineKm } from "@/lib/discover/geo";
import { useLocation } from "@/lib/discover/hooks";
import SpotCard from "@/components/discover/SpotCard";
import SpotMap from "@/components/discover/SpotMap";
import PageHeader from "@/components/discover/PageHeader";

export default function HeritageView() {
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "map">("grid");
  const { location, request, clear, status } = useLocation();

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const f = SPOTS.filter((s) => (cat === "All" || s.category === cat) && (!t || `${s.name} ${s.area} ${s.category} ${s.blurb}`.toLowerCase().includes(t)));
    return location ? [...f].sort((a, b) => haversineKm(location, a) - haversineKm(location, b)) : f;
  }, [cat, q, location]);

  const chip = (on: boolean) => `min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-semibold transition ${on ? "border-brick bg-brick text-cream" : "border-wood/20 bg-cream text-wood hover:border-brick"}`;

  return (
    <>
      <PageHeader eyebrow="Discover" title="Heritage Sites" sub="Temples, stupas, durbar squares and water heritage across Balaju and the Kathmandu Valley." image="/images/22-dhara/hero.jpg" />
      <PageLayout underHero>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sites, areas…" aria-label="Search heritage sites" className="min-h-[48px] w-full rounded-full border border-wood/20 bg-cream px-5 text-[16px] focus:border-brick focus:outline-none lg:max-w-sm" />
          <div className="rail -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
            {["All", ...HERITAGE_CATEGORIES].map((c) => <button key={c} type="button" className={chip(cat === c)} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <div className="flex gap-2 lg:ml-auto">
            <button type="button" className={chip(!!location)} onClick={location ? clear : request} disabled={status === "asking"}>
              {location ? "📍 Nearest first" : status === "asking" ? "Asking…" : "📍 Near me"}
            </button>
            <button type="button" className={chip(view === "map")} onClick={() => setView(view === "map" ? "grid" : "map")}>{view === "map" ? "Show cards" : "Show map"}</button>
          </div>
        </div>
        {status === "denied" && <p className="mt-3 text-sm text-brick">Location was blocked. Allow it in your browser to sort by distance.</p>}

        {view === "map" && (
          <div className="mt-6">
            <SpotMap className="h-[480px]" user={location} pins={list.map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name, note: s.category }))} />
          </div>
        )}

        <p className="mb-4 mt-6 text-sm text-wood/60">{list.length} {list.length === 1 ? "place" : "places"}</p>
        {list.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <SpotCard key={s.id} spot={s} from={location} />)}</div>
        ) : (
          <p className="rounded-2xl bg-paper p-6 text-center text-wood/70">No places match. Try another category or clear the search.</p>
        )}
      </PageLayout>
    </>
  );
}
