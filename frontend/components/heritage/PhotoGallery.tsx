/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import Lightbox from "@/components/gallery/Lightbox";
import { useLanguage } from "@/i18n/LanguageContext";
import type { MediaItem } from "@/lib/gallery";

/** Swipeable strip of photos; tapping one opens the full-screen Lightbox. */
export default function PhotoGallery({ items }: { items: MediaItem[] }) {
  const { isNepali } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const photos = items.filter((m) => m.type === "photo");
  const rail = useRef<HTMLUListElement>(null);
  const scrollBy = (dir: 1 | -1) =>
    rail.current?.scrollBy({ left: dir * Math.round(rail.current.clientWidth * 0.8), behavior: "smooth" });
  const arrow =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-wood/80 text-cream shadow-md transition hover:bg-wood active:scale-90 sm:flex";

  return (
    <>
      <div className="relative">
        <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous photos" className={`${arrow} -left-3`}>
          ‹
        </button>
        <button type="button" onClick={() => scrollBy(1)} aria-label="Next photos" className={`${arrow} -right-3`}>
          ›
        </button>
      <ul ref={rail} className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-3 sm:px-0 -mx-4 sm:mx-0">
        {photos.map((m, i) => {
          const caption = isNepali ? m.caption.ne : m.caption.en;
          return (
            <li key={m.id} className="w-[75%] shrink-0 snap-center sm:w-[300px]">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-wood/20 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
              >
                <img
                  src={m.src}
                  alt={caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </li>
          );
        })}
      </ul>
      </div>
      {open !== null && <Lightbox items={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  );
}
