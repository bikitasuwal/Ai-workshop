"use client";

/**
 * app/events/EventsView.tsx: festivals and cultural events from this site's own calendar, with filters,
 * recorded dates, venues and directions. Dates are shown exactly as recorded; the lunar calendar means
 * they must be confirmed locally, and the page says so.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import PageLayout from "@/components/ui/PageLayout";
import { useFestivals } from "@/lib/discover/hooks";
import FestivalMini from "@/components/discover/FestivalMini";
import SpotMap from "@/components/discover/SpotMap";
import PageHeader from "@/components/discover/PageHeader";

const CATS = [
  { id: "all", label: "All" },
  { id: "dhara", label: "22 Dhara" },
  { id: "ajima", label: "Pyatho Ajima" },
  { id: "ward16", label: "Ward 16" },
  { id: "cultural", label: "Cultural" },
] as const;
const WHEN = [
  { id: "all", label: "Any time" },
  { id: "upcoming", label: "Upcoming" },
  { id: "recurring", label: "Multi-day / recurring" },
  { id: "past", label: "Date passed" },
] as const;

export default function EventsView() {
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");
  const [when, setWhen] = useState<(typeof WHEN)[number]["id"]>("all");
  const all = useFestivals();
  const list = all.filter((f) => (cat === "all" || f.category === cat) && (when === "all" || f.status === when));
  const venues = Array.from(new Map(list.filter((f) => f.spot).map((f) => [f.spot!.id, f.spot!])).values());
  const chip = (on: boolean) => `min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-semibold transition ${on ? "border-brick bg-brick text-cream" : "border-wood/20 bg-cream text-wood hover:border-brick"}`;

  return (
    <>
      <PageHeader eyebrow="Culture in season" title="Festivals & Events" sub="Lamps, water and worship across the year in Balaju and Ward 16: dates, venues and how to get there." image="/images/culture/festivals.jpg" />
      <PageLayout underHero>
        <p className="rounded-2xl bg-paper p-4 text-sm text-wood/80">
          Dates are as recorded in this site&apos;s festival calendar. Many follow the lunar calendar and reports differ, so please confirm with the local committee before travelling.{" "}
          <Link href="/festival" className="font-semibold text-brick underline">Open the full calendar →</Link>
        </p>

        <div className="mt-6 space-y-3">
          <div className="rail -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter by place">
            {CATS.map((c) => <button key={c.id} type="button" className={chip(cat === c.id)} onClick={() => setCat(c.id)}>{c.label}</button>)}
          </div>
          <div className="rail -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter by time">
            {WHEN.map((w) => <button key={w.id} type="button" className={chip(when === w.id)} onClick={() => setWhen(w.id)}>{w.label}</button>)}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-3">
            {list.length ? list.map((f) => <FestivalMini key={f.id} f={f} large />) : <p className="rounded-2xl bg-paper p-6 text-center text-wood/70">No festivals match these filters.</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-wood/55">Venues</h2>
              <SpotMap className="h-[380px]" pins={venues.map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name, note: "Festival venue" }))} />
            </div>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
