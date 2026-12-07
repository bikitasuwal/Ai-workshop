"use client";

/**
 * StoryDetailModal: one story, shown the way the submission form collects it, and nothing more:
 *   the photograph (if any) · who shared it, when · the place · the story itself.
 * Used by both the Stories page and the home page's community-stories row, so a story looks the same in both.
 * Only the short description (the story's summary, 2-3 lines) is shown, never the full text.
 * Visitor submissions have no separate title (the form derives one from the first sentence), so no heading is
 * repeated above their text; the built-in archive stories keep their title.
 */

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, X } from "lucide-react";
import type { CommunityStory } from "@/lib/communityStories";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatDate } from "@/lib/i18n-format";

interface StoryDetailModalProps {
  story: CommunityStory | null;
  onClose: () => void;
}

const initial = (n: string) => n.trim().charAt(0).toUpperCase() || "?";

export default function StoryDetailModal({ story, onClose }: StoryDetailModalProps) {
  const { isNepali } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  useEffect(() => {
    if (!story) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [story, onClose]);

  if (!mounted) return null;

  const isSubmission = story?.id.startsWith("submission-") ?? false;
  const pick = (o?: { en: string; ne: string }) => (o ? (isNepali ? o.ne || o.en : o.en || o.ne) : "");
  const name = story ? (isNepali ? story.contributor.nameNepali || story.contributor.name : story.contributor.name) : "";
  const body = story ? pick(story.summary) : ""; // a short description only (2-3 lines), not the full text
  const photos = story?.photographs ?? [];

  return createPortal(
    <AnimatePresence>
      {story && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-[100] flex items-end justify-center bg-wood/75 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={isSubmission ? `${name}` : pick(story.title)}
            className="relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-cream text-left text-wood shadow-2xl sm:max-w-xl sm:rounded-[2rem]"
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" onClick={onClose} aria-label={isNepali ? "बन्द गर्नुहोस्" : "Close story"} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-wood/60 text-cream backdrop-blur hover:bg-wood/80">
              <X className="h-4 w-4" strokeWidth={2.2} />
            </button>

            <div className="overflow-y-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photos[0]?.url ?? "/images/story-placeholder.svg"} alt={photos[0]?.caption ? pick(photos[0].caption) : photos[0] ? name : ""} className={`w-full bg-paper object-cover ${photos[0] ? "max-h-[44svh]" : "h-40"}`} />

              <div className="p-5 sm:p-7">
                <header className="flex items-center gap-3 pr-8">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brick font-semibold text-cream" aria-hidden>{initial(name)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-wood">{name}</p>
                    <p className="truncate text-xs text-wood/60">{formatDate(story.publicationDate, isNepali)}</p>
                  </div>
                </header>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-xs font-semibold text-brick">
                    <MapPin className="h-3.5 w-3.5" aria-hidden /> {pick(story.heritageLocation.name)}
                  </p>
                  {story.sample && <span className="rounded-full bg-marigold/30 px-3 py-1 text-xs font-semibold text-wood">{isNepali ? "नमुना कथा" : "Sample story"}</span>}
                </div>

                {!isSubmission && <h2 className="font-display mt-3 text-2xl leading-snug text-wood">{pick(story.title)}</h2>}
                <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-wood/85">{body}</p>

                {photos.length > 1 && (
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {photos.slice(1).map((p) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={p.url} src={p.url} alt="" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
