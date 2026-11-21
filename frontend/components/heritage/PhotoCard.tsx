/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

/** Card with a photo on top; the description is clamped until the card is tapped. */
export default function PhotoCard({
  image,
  title,
  description,
  tag,
}: {
  image: string;
  title: string;
  description: string;
  tag?: string;
}) {
  const { isNepali } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <article className="wood-frame flex flex-col overflow-hidden rounded-2xl bg-cream text-wood shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-wood/20">
        <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
        {tag && (
          <span className="absolute left-3 top-3 bg-wood/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-marigold backdrop-blur-sm">
            {tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-lg font-bold text-brick">{title}</h4>
        <p className={`mt-2 text-sm leading-relaxed text-wood/85 ${open ? "" : "line-clamp-3"}`}>{description}</p>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-3 min-h-[44px] self-start text-xs font-semibold uppercase tracking-[0.16em] text-brick hover:text-brick-deep"
        >
          {open ? (isNepali ? "कम देखाउनुहोस्" : "Show less") : isNepali ? "थप पढ्नुहोस्" : "Read more"}
        </button>
      </div>
    </article>
  );
}
