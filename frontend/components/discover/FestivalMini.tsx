"use client";

/** components/discover/FestivalMini.tsx: a festival card with recorded date, place, photo and directions. */

import Link from "next/link";
import type { FestivalCard } from "@/lib/discover/festivals";
import { mapsDirectionsUrl } from "@/lib/discover/geo";
import { useDiscoverText } from "@/lib/discover/hooks";
import { useLanguage } from "@/i18n/LanguageContext";
import { neDateText } from "@/lib/i18n-format";

export default function FestivalMini({ f, large = false }: { f: FestivalCard; large?: boolean }) {
  const ui = useDiscoverText();
  const { isNepali } = useLanguage();
  const v = isNepali ? f.ne : f;
  const status = { upcoming: ui.upcoming, past: ui.past, recurring: ui.recurring, unknown: "" }[f.status];
  return (
    <article className="group relative flex overflow-hidden rounded-3xl border border-wood/10 bg-cream shadow-sm transition hover:shadow-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={f.image} alt="" loading="lazy" className={`shrink-0 object-cover ${large ? "w-2/5" : "w-28 sm:w-36"}`} />
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-vermilion">{status}</p>
        <h3 className="font-display mt-1 text-lg leading-snug text-wood">
          <Link href={f.href} className="after:absolute after:inset-0">{v.name}</Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-wood">{neDateText(f.gregorian, isNepali)}</p>
        <p className="text-xs text-wood/55">{v.bs} · {v.place}</p>
        {large && <p className="mt-2 line-clamp-3 text-sm text-wood/75">{v.description}</p>}
        <p className="mt-2 text-[11px] italic text-wood/50">{ui.festivalNote}</p>
        {f.spot && (
          <a href={mapsDirectionsUrl(f.spot)} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-auto pt-3 text-[13px] font-semibold text-brick hover:text-brick-deep">
            {ui.venueDirections} ↗
          </a>
        )}
      </div>
    </article>
  );
}
