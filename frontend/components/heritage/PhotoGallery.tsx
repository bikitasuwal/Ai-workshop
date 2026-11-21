/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Lightbox from "@/components/gallery/Lightbox";
import { useLanguage } from "@/i18n/LanguageContext";
import type { MediaItem } from "@/lib/gallery";

/** Swipeable strip of photos; tapping one opens the full-screen Lightbox. */
export default function PhotoGallery({ items }: { items: MediaItem[] }) {
  const { isNepali } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const photos = items.filter((m) => m.type === "photo");

  return (
    <>
      <ul className="rail -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
        {photos.map((m, i) => {
          const caption = isNepali ? m.caption.ne : m.caption.en;
          return (
            <li key={m.id} className="w-[75%] shrink-0 snap-center sm:w-[320px]">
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
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wood/85 to-transparent p-3 pt-10 text-xs font-medium text-cream">
                  {caption}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {open !== null && <Lightbox items={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  );
}
