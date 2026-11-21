"use client";

/**
 * PhotoStage: the photographs inside the description.
 *  - three photographs are shown, with previous/next to slide the window along;
 *  - "Explore all photos" opens an animated gallery popup;
 *  - any photograph opens in a large lightbox without leaving the page.
 * The photograph that was tapped grows out of its thumbnail into the lightbox (a shared-element transition),
 * and shrinks back into it on close.
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import type { MediaItem } from "@/lib/gallery";
import type { MuseumText } from "@/lib/museum";

const SPRING = { type: "spring" as const, stiffness: 220, damping: 26 };

type Open = { source: "c" | "g"; index: number; navigated: boolean } | null;

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => { const id = requestAnimationFrame(() => setM(true)); return () => cancelAnimationFrame(id); }, []);
  return m;
}

function useScrollLock(on: boolean) {
  useEffect(() => {
    if (!on) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [on]);
}

export default function PhotoStage({ items, isNepali, text, heading, aspect = "aspect-[16/10]" }: { items: MediaItem[]; isNepali: boolean; text: MuseumText; heading: string; aspect?: string }) {
  const n = items.length;
  const shown = Math.min(3, n);
  const [start, setStart] = useState(0);
  const [dir, setDir] = useState(1);
  const [gallery, setGallery] = useState(false);
  const [open, setOpen] = useState<Open>(null);
  const mounted = useMounted();

  const caption = useCallback((m: MediaItem) => (isNepali ? m.caption.ne : m.caption.en), [isNepali]);
  const windowItems = useMemo(() => Array.from({ length: shown }, (_, i) => items[(start + i) % n]), [items, n, shown, start]);

  const slide = (d: 1 | -1) => { setDir(d); setStart((s) => (s + d + n) % n); };

  if (!n) return null;

  return (
    <LayoutGroup>
      <div>
        {/* heading on the left; previous / next and "explore all" on the right */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">{heading}</p>
          <span className="h-px min-w-6 flex-1 bg-wood/15" aria-hidden />
          {n > shown && (
            <div className="flex gap-2">
              <button type="button" onClick={() => slide(-1)} aria-label={text.prev} className="grid h-10 w-10 place-items-center rounded-full border border-wood/25 text-wood transition hover:border-brick hover:bg-brick hover:text-cream active:scale-90">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => slide(1)} aria-label={text.next} className="grid h-10 w-10 place-items-center rounded-full border border-wood/25 text-wood transition hover:border-brick hover:bg-brick hover:text-cream active:scale-90">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
          <button type="button" onClick={() => setGallery(true)} className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-wood px-4 text-sm font-semibold text-cream transition hover:bg-brick active:scale-95">
            <Images className="h-4 w-4" aria-hidden /> {text.explorePhotos} <span className="text-cream/60">· {n}</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            {windowItems.map((m) => (
              <motion.button
                key={m.id}
                layout
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 70, scale: 0.94 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d * -70, scale: 0.94 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={SPRING}
                type="button"
                onClick={() => setOpen({ source: "c", index: items.indexOf(m), navigated: false })}
                className={`group relative block overflow-hidden rounded-2xl bg-paper text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold`}
                aria-label={caption(m)}
              >
                <motion.img
                  layoutId={`c-${m.id}`}
                  src={m.src}
                  alt={caption(m)}
                  loading="lazy"
                  decoding="async"
                  className={`${aspect} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]`}
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wood/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 line-clamp-2 translate-y-3 p-3 text-xs text-cream opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">{caption(m)}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {mounted &&
        createPortal(
          <>
            <AnimatePresence>
              {gallery && <GalleryPopup items={items} caption={caption} text={text} onClose={() => setGallery(false)} onOpen={(index) => setOpen({ source: "g", index, navigated: false })} lightboxOpen={!!open} />}
            </AnimatePresence>
            <AnimatePresence>
              {open && <Lightbox items={items} open={open} caption={caption} text={text} onChange={setOpen} onClose={() => setOpen(null)} />}
            </AnimatePresence>
          </>,
          document.body,
        )}
    </LayoutGroup>
  );
}

function GalleryPopup({ items, caption, text, onClose, onOpen, lightboxOpen }: { items: MediaItem[]; caption: (m: MediaItem) => string; text: MuseumText; onClose: () => void; onOpen: (i: number) => void; lightboxOpen: boolean }) {
  useScrollLock(true);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !lightboxOpen) onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, lightboxOpen]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={text.explorePhotos}
      className="fixed inset-0 z-[90] overflow-y-auto bg-wood/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-8"
        initial={{ y: 60, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 40, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 160, damping: 22 }}
      >
        <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-center justify-between bg-wood/80 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
          <p className="font-display text-xl text-cream">{text.explorePhotos} <span className="text-cream/50">· {items.length}</span></p>
          <button type="button" onClick={onClose} aria-label={text.close} className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-cream hover:text-wood active:scale-90">
            <X className="h-5 w-5" />
          </button>
        </div>
        <motion.div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } } }}>
          {items.map((m, i) => (
            <motion.button
              key={m.id}
              type="button"
              variants={{ hidden: { opacity: 0, y: 30, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 200, damping: 20 } } }}
              onClick={() => onOpen(i)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-wood focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold sm:mb-4"
              aria-label={caption(m)}
            >
              <motion.img layoutId={`g-${m.id}`} src={m.src} alt={caption(m)} loading="lazy" decoding="async" className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wood/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Lightbox({ items, open, caption, text, onChange, onClose }: { items: MediaItem[]; open: NonNullable<Open>; caption: (m: MediaItem) => string; text: MuseumText; onChange: (o: Open) => void; onClose: () => void }) {
  useScrollLock(true);
  const n = items.length;
  const item = items[open.index];

  const go = useCallback((d: number) => onChange({ ...open, index: (open.index + d + n) % n, navigated: true }), [open, n, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={caption(item)}
      className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 text-cream sm:px-6">
        <p className="text-sm text-cream/70">{open.index + 1} {text.of} {n}</p>
        <button type="button" onClick={onClose} aria-label={text.close} className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 transition hover:bg-cream hover:text-wood active:scale-90">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={item.id}
            // the first photograph grows out of the thumbnail that was tapped; later ones simply fade
            layoutId={open.navigated ? undefined : `${open.source}-${item.id}`}
            src={item.src}
            alt={caption(item)}
            className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
            initial={open.navigated ? { opacity: 0, scale: 0.97 } : undefined}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={SPRING}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1); }}
          />
        </AnimatePresence>
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={text.prev} className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-cream hover:text-wood active:scale-90 sm:grid">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={text.next} className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-cream hover:text-wood active:scale-90 sm:grid">
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <p className="px-6 py-5 text-center text-sm text-cream/85" onClick={(e) => e.stopPropagation()}>{caption(item)}</p>
    </motion.div>
  );
}
