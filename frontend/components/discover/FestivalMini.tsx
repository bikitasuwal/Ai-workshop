"use client";

/** components/discover/FestivalMini.tsx: a festival card with recorded date, place, photo and directions. */

import Link from "next/link";
import type { FestivalCard } from "@/lib/discover/festivals";
import { mapsDirectionsUrl } from "@/lib/discover/geo";

const STATUS = { upcoming: "Upcoming", past: "Date passed · recurs yearly", recurring: "Recurring", unknown: "" } as const;

export default function FestivalMini({ f, large = false }: { f: FestivalCard; large?: boolean }) {
  return (
    <article className="group relative flex overflow-hidden rounded-3xl border border-wood/10 bg-cream shadow-sm transition hover:shadow-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={f.image} alt="" loading="lazy" className={`shrink-0 object-cover ${large ? "w-2/5" : "w-28 sm:w-36"}`} />
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-vermilion">{STATUS[f.status]}</p>
        <h3 className="font-display mt-1 text-lg leading-snug text-wood">
          <Link href={f.href} className="after:absolute after:inset-0">{f.name}</Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-wood">{f.gregorian}</p>
        <p className="text-xs text-wood/55">{f.bs} · {f.place}</p>
        {large && <p className="mt-2 line-clamp-3 text-sm text-wood/75">{f.description}</p>}
        <p className="mt-2 text-[11px] italic text-wood/50">As recorded in this site&apos;s calendar. Confirm with the local committee.</p>
        {f.spot && (
          <a href={mapsDirectionsUrl(f.spot)} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-auto pt-3 text-[13px] font-semibold text-brick hover:text-brick-deep">
            Directions to the venue ↗
          </a>
        )}
      </div>
    </article>
  );
}
