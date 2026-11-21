"use client";

/** components/discover/SpotCard.tsx: an Airbnb-style photo card for one destination. */

import Link from "next/link";
import type { Spot } from "@/lib/discover/catalog";
import { formatKm, mapsDirectionsUrl, type LL } from "@/lib/discover/geo";
import { useDiscoverText, useSpotMedia } from "@/lib/discover/hooks";
import { spotText } from "@/lib/discover/catalog";
import { useLanguage } from "@/i18n/LanguageContext";
import { haversineKm } from "@/lib/discover/geo";

export function SpotPhoto({ spot, className = "" }: { spot: Spot; className?: string }) {
  const media = useSpotMedia([spot.id])(spot.id);
  const src = spot.photo ?? media?.image;
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-brick-deep to-wood ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={spot.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <span className="font-display absolute inset-0 flex items-center justify-center p-4 text-center text-xl text-cream/70">{spot.name}</span>
      )}
    </div>
  );
}

export default function SpotCard({ spot, from, compact = false }: { spot: Spot; from?: LL | null; compact?: boolean }) {
  const km = from ? haversineKm(from, spot) : undefined;
  const ui = useDiscoverText();
  const { isNepali } = useLanguage();
  const tx = spotText(spot, isNepali);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-wood/10 bg-cream shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
      <SpotPhoto spot={spot} className={compact ? "aspect-[16/10]" : "aspect-[4/3]"} />
      <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[11px] font-semibold text-wood shadow-sm backdrop-blur">{tx.category}</span>
      {km !== undefined && (
        <span className="absolute right-3 top-3 rounded-full bg-wood/80 px-3 py-1 text-[11px] font-semibold text-cream backdrop-blur">{formatKm(km)}</span>
      )}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg leading-snug text-wood">
          <Link href={spot.href ?? "/places"} className="after:absolute after:inset-0 focus-visible:outline-none">{tx.name}</Link>
        </h3>
        <p className="mt-0.5 text-xs font-medium text-wood/55">{tx.area}</p>
        {!compact && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-wood/75">{tx.blurb}</p>}
        <div className="relative z-10 mt-auto flex items-center gap-3 pt-4 text-[13px] font-semibold">
          <Link href={spot.href ?? "/places"} className="text-brick hover:text-brick-deep">{ui.explore}</Link>
          <a href={mapsDirectionsUrl(spot, from ?? undefined)} target="_blank" rel="noopener noreferrer" className="ml-auto rounded-full border border-wood/15 px-3 py-1.5 text-wood hover:border-brick hover:text-brick">
            {ui.directions} ↗
          </a>
        </div>
      </div>
    </article>
  );
}
