"use client";

/**
 * components/discover/Stories.tsx: Instagram-style stories.
 * A scrollable rail of gradient-ringed circles; tapping one opens a full-screen viewer with progress bars,
 * tap/arrow-key/swipe navigation, auto-advance (pauses while held), location details and an
 * "Explore this place" button. Balaju stories use this archive's photographs; the others use the
 * live Wikipedia photo and summary of the place.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { LOCAL_STORIES, WIKI_STORY_SPOTS, spotById, type Story } from "@/lib/discover/catalog";
import { mapsDirectionsUrl } from "@/lib/discover/geo";
import { useSpotMedia } from "@/lib/discover/hooks";

const FRAME_MS = 5500;

function useStories(): Story[] {
  const media = useSpotMedia(WIKI_STORY_SPOTS);
  {
    const wiki: Story[] = WIKI_STORY_SPOTS.flatMap((id) => {
      const s = spotById(id);
      const m = media(id);
      if (!s || !m?.image) return [];
      const sentences = (m.extract ?? s.blurb).split(/(?<=\.)\s+/);
      return [{
        id: `s-${id}`, title: s.name.replace(/ (Temple|Stupa|Durbar Square)$/, ""), spotId: id, cover: m.image,
        frames: [
          { image: m.image, caption: s.blurb },
          { image: m.image, caption: sentences.slice(0, 2).join(" ") },
        ],
      }];
    });
    return [...LOCAL_STORIES, ...wiki];
  }
}

export default function Stories() {
  const stories = useStories();
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const rail = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(null), []);
  const mark = useCallback((id: string) => setSeen((s) => (s.has(id) ? s : new Set(s).add(id))), []);

  return (
    <section aria-label="Stories" className="relative">
      <div ref={rail} className="rail -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 pt-1 sm:mx-0 sm:gap-6 sm:px-0">
        {stories.map((s, i) => (
          <motion.button
            key={s.id}
            type="button"
            onClick={() => setOpen(i)}
            whileTap={{ scale: 0.94 }}
            whileHover={{ y: -3 }}
            className="group flex w-[84px] shrink-0 flex-col items-center gap-2 sm:w-[104px]"
            aria-label={`Open story: ${s.title}`}
          >
            <span className={`rounded-full p-[3px] transition ${seen.has(s.id) ? "bg-wood/20" : "bg-[conic-gradient(from_200deg,#e8a317,#d8421e,#8b2e1f,#e8a317)]"}`}>
              <span className="block rounded-full bg-cream p-[3px]">
                {s.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.cover} alt="" className="h-[72px] w-[72px] rounded-full object-cover sm:h-[92px] sm:w-[92px]" />
                ) : (
                  <span className="block h-[72px] w-[72px] rounded-full bg-paper sm:h-[92px] sm:w-[92px]" />
                )}
              </span>
            </span>
            <span className="line-clamp-2 text-center text-[12px] font-semibold leading-tight text-wood sm:text-[13px]">{s.title}</span>
          </motion.button>
        ))}
      </div>
      {open !== null && (
        <Viewer stories={stories} start={open} onClose={close} onSeen={mark} />
      )}
    </section>
  );
}

function Viewer({ stories, start, onClose, onSeen }: { stories: Story[]; start: number; onClose: () => void; onSeen: (id: string) => void }) {
  const [si, setSi] = useState(start);
  const [fi, setFi] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const story = stories[si];
  const frame = story.frames[fi];
  const spot = spotById(story.spotId);

  const next = useCallback(() => {
    if (fi < story.frames.length - 1) return setFi(fi + 1);
    onSeen(story.id);
    if (si < stories.length - 1) { setSi(si + 1); setFi(0); } else onClose();
  }, [fi, si, story, stories.length, onClose, onSeen]);
  const prev = useCallback(() => {
    if (fi > 0) return setFi(fi - 1);
    if (si > 0) { setSi(si - 1); setFi(stories[si - 1].frames.length - 1); }
  }, [fi, si, stories]);

  // progress timer for the current frame (elapsed time survives pauses)
  const elapsed = useRef(0);
  useEffect(() => { elapsed.current = 0; }, [si, fi]);
  useEffect(() => {
    if (paused) return;
    const t0 = performance.now() - elapsed.current;
    let raf = 0;
    const tick = (now: number) => {
      elapsed.current = now - t0;
      const p = Math.min(1, elapsed.current / FRAME_MS);
      setProgress(p);
      if (p >= 1) next(); else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [si, fi, paused, next]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [next, prev, onClose]);

  const touchX = useRef<number | null>(null);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`Story: ${story.title}`} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div
        className="relative h-full w-full overflow-hidden bg-wood sm:h-[min(92vh,880px)] sm:w-[min(94vw,480px)] sm:rounded-3xl"
        onPointerDown={() => setPaused(true)}
        onPointerUp={() => setPaused(false)}
        onPointerLeave={() => setPaused(false)}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (touchX.current ?? 0);
          if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={`${si}-${fi}`} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
            {frame.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={frame.image} alt={frame.caption} className="h-full w-full object-cover" draggable={false} />
            )}
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/85" />

        {/* tap zones */}
        <button type="button" aria-label="Previous" onClick={prev} className="absolute inset-y-0 left-0 z-10 w-1/3 cursor-w-resize" />
        <button type="button" aria-label="Next" onClick={next} className="absolute inset-y-0 right-0 z-10 w-2/3 cursor-e-resize" />

        {/* progress + header */}
        <div className="absolute inset-x-0 top-0 z-20 p-3 pt-4">
          <div className="flex gap-1.5" aria-hidden>
            {story.frames.map((_, i) => (
              <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                <span className="block h-full bg-white" style={{ width: `${i < fi ? 100 : i === fi ? progress * 100 : 0}%` }} />
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            {story.cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={story.cover} alt="" className="h-9 w-9 rounded-full border-2 border-marigold object-cover" />
            )}
            <div className="min-w-0 flex-1 text-white">
              <p className="truncate text-sm font-semibold">{story.title}</p>
              <p className="truncate text-xs text-white/70">{spot?.area}</p>
            </div>
            <button type="button" onClick={onClose} aria-label="Close story" className="relative z-30 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-xl text-white hover:bg-black/60">✕</button>
          </div>
        </div>

        {/* caption + actions */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-5 pb-6 text-white">
          <p className="text-[17px] leading-relaxed drop-shadow">{frame.caption}</p>
          {spot && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link href={spot.href ?? `/heritage/${spot.id}`} onClick={onClose} className="inline-flex min-h-[46px] items-center rounded-full bg-marigold px-6 text-sm font-semibold text-wood shadow-lg hover:brightness-110">
                Explore this place →
              </Link>
              <a href={mapsDirectionsUrl(spot)} target="_blank" rel="noopener noreferrer" className="relative z-30 inline-flex min-h-[46px] items-center rounded-full border border-white/50 px-5 text-sm font-semibold text-white hover:bg-white/15">
                📍 Directions
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
