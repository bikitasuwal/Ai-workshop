/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

/** A photo card: tap the photo to reveal the information over it, tap again to hide it. */
export default function PhotoReveal({
  image,
  title,
  description,
}: {
  image: string;
  title: string;
  description: string;
}) {
  const { isNepali } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-wood text-left shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ${
          open ? "scale-105" : "group-hover:scale-[1.03]"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-wood/85 via-wood/10 to-transparent" aria-hidden />

      {/* Title + hint, always visible */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <h4 className="font-display text-base font-bold leading-snug text-cream sm:text-lg">{title}</h4>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-marigold">
          {isNepali ? "थिचेर हेर्नुहोस्" : "Tap to reveal"}
        </p>
      </div>

      {/* Information, revealed on tap */}
      <div
        className={`absolute inset-0 flex flex-col overflow-y-auto bg-wood/90 p-4 text-cream backdrop-blur-sm transition-opacity duration-300 sm:p-5 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <h4 className="font-display text-base font-bold text-marigold">{title}</h4>
        <p className="mt-2 text-[13px] leading-relaxed text-cream/90">{description}</p>
      </div>
    </button>
  );
}
