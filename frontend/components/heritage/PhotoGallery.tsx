/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lightbox from "@/components/gallery/Lightbox";
import { useLanguage } from "@/i18n/LanguageContext";
import type { MediaItem } from "@/lib/gallery";

const arrowBase =
  "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-marigold/60 bg-cream text-xl leading-none text-brick shadow-lg transition hover:bg-marigold hover:text-wood active:scale-90 disabled:pointer-events-none disabled:opacity-0 sm:flex";

/** Swipeable strip of photos with arrows and a progress bar; tapping one opens the Lightbox. */
export default function PhotoGallery({ items }: { items: MediaItem[] }) {
  const { isNepali } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const photos = items.filter((m) => m.type === "photo");
  const rail = useRef<HTMLUListElement>(null);
  // scroll position: 0 (start) to 1 (end), and how much of the strip is visible
  const [pos, setPos] = useState({ start: 0, size: 1 });

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPos({
      start: max > 0 ? el.scrollLeft / max : 0,
      size: el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update, photos.length]);

  const scrollBy = (dir: 1 | -1) =>
    rail.current?.scrollBy({ left: dir * Math.round(rail.current.clientWidth * 0.8), behavior: "smooth" });

  const atStart = pos.start <= 0.01;
  const atEnd = pos.start >= 0.99;

  return (
    <>
      <div className="relative">
        <button type="button" onClick={() => scrollBy(-1)} disabled={atStart} aria-label={isNepali ? "अघिल्ला तस्बिर" : "Previous photos"} className={`${arrowBase} -left-4`}>
          ‹
        </button>
        <button type="button" onClick={() => scrollBy(1)} disabled={atEnd} aria-label={isNepali ? "अर्का तस्बिर" : "Next photos"} className={`${arrowBase} -right-4`}>
          ›
        </button>

        {/* soft edge fades hint that there is more to scroll */}
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 left-0 z-[5] w-10 bg-gradient-to-r from-cream to-transparent transition-opacity ${atStart ? "opacity-0" : "opacity-100"}`} />
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 z-[5] w-10 bg-gradient-to-l from-cream to-transparent transition-opacity ${atEnd ? "opacity-0" : "opacity-100"}`} />

        <ul
          ref={rail}
          onScroll={update}
          className="rail -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 py-1 sm:mx-0 sm:px-0"
        >
          {photos.map((m, i) => {
            const caption = isNepali ? m.caption.ne : m.caption.en;
            return (
              <li key={m.id} className="w-[72%] shrink-0 snap-start sm:w-[280px]">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={caption}
                  className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-wood/10 bg-wood/20 shadow-sm transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
                >
                  <img
                    src={m.src}
                    alt={caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-wood/60 text-cream opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* progress bar: the thumb shows how much of the strip is on screen */}
      {pos.size < 1 && (
        <div aria-hidden className="mx-auto mt-4 h-1 w-40 overflow-hidden rounded-full bg-wood/15">
          <div
            className="h-full rounded-full bg-marigold transition-[margin] duration-150"
            style={{ width: `${pos.size * 100}%`, marginLeft: `${pos.start * (1 - pos.size) * 100}%` }}
          />
        </div>
      )}

      {open !== null && <Lightbox items={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  );
}
