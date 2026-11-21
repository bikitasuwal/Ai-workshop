"use client";

/**
 * components/discover/UserStories.tsx: community stories on the home page.
 * Circles show the real photograph a visitor uploaded through the contribution form (approved submissions
 * only, read from the existing /api/submissions endpoint), with the author's name and a preview of
 * what they wrote. Tapping a circle opens a review-style card: the photo, the full text, who wrote it,
 * the heritage place and the date. No stock photos and no slideshow. Photo-only submissions are included
 * (they simply have no text).
 */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { photoUrl, placeName, when, type Submission } from "@/lib/submissions";

type Story = Submission & { photos: string[] };

const ANON = "Anonymous Resident";
const nameOf = (s: Submission) => s.authorName?.trim() || ANON;
const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const preview = (s: Submission, n: number) => {
  const t = (s.title?.trim() || s.body?.trim() || placeName[s.place]?.en || "").replace(/\s+/g, " ").trim();
  return t.length > n ? `${t.slice(0, n).trimEnd()}…` : t;
};

export default function UserStories() {
  const [stories, setStories] = useState<Story[] | null>(null);
  const [open, setOpen] = useState<Story | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());

  useEffect(() => {
    let live = true;
    fetch("/api/submissions", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { submissions: [] }))
      .then((d) => live && setStories(((d.submissions ?? []) as Submission[]).filter((s): s is Story => s.photos?.length > 0)))
      .catch(() => live && setStories([]));
    return () => { live = false; };
  }, []);

  const show = (s: Story) => { setOpen(s); setSeen((p) => new Set(p).add(s.id)); };

  return (
    <section aria-label="Community stories">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-wood/55">Stories from our community</h2>
        <Link href="/stories" className="text-[13px] font-semibold text-brick hover:text-brick-deep">All stories →</Link>
      </div>

      {stories === null ? (
        <div className="flex gap-5" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex w-[96px] shrink-0 flex-col items-center gap-2">
              <span className="h-[88px] w-[88px] animate-pulse rounded-full bg-wood/10" />
              <span className="h-3 w-16 animate-pulse rounded bg-wood/10" />
            </div>
          ))}
        </div>
      ) : stories.length === 0 ? (
        <Link href="/stories/submit" className="flex items-center gap-4 rounded-3xl border border-dashed border-marigold/70 bg-paper/60 p-5 transition hover:bg-paper">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[conic-gradient(from_200deg,#e8a317,#d8421e,#8b2e1f,#e8a317)] text-2xl text-cream" aria-hidden>+</span>
          <span>
            <span className="block font-semibold text-wood">No community photos yet</span>
            <span className="block text-sm text-wood/70">Share a memory with a photograph and it will appear here once approved.</span>
          </span>
        </Link>
      ) : (
        <div className="rail -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 pt-1 sm:mx-0 sm:gap-7 sm:px-0">
          {stories.map((s, i) => (
            <motion.button
              key={s.id}
              type="button"
              onClick={() => show(s)}
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: Math.min(i, 8) * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group flex w-[100px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px]"
              aria-label={`Read ${nameOf(s)}'s story`}
            >
              <span className={`relative rounded-full p-[3px] ${seen.has(s.id) ? "bg-wood/20" : "bg-[conic-gradient(from_200deg,#e8a317,#d8421e,#8b2e1f,#e8a317)]"}`}>
                <span className="relative block rounded-full bg-cream p-[3px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photoUrl(s.photos[0])} alt="" loading="lazy" className="h-[84px] w-[84px] rounded-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[100px] sm:w-[100px]" />
                </span>
              </span>
              <span className="w-full truncate text-[13px] font-semibold text-wood">{nameOf(s)}</span>
              <span className="line-clamp-2 w-full text-[11.5px] leading-snug text-wood/60">{preview(s, 60)}</span>
            </motion.button>
          ))}
        </div>
      )}

      <Modal story={open} onClose={() => setOpen(null)} />
    </section>
  );
}

function Modal({ story, onClose }: { story: Story | null; onClose: () => void }) {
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
  const name = story ? nameOf(story) : "";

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
            aria-label={`Story by ${name}`}
            className="relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-cream text-wood shadow-2xl sm:max-w-xl sm:rounded-[2rem]"
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close story" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-wood/60 text-lg text-cream backdrop-blur hover:bg-wood/80">✕</button>

            <div className="overflow-y-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoUrl(story.photos[0])} alt={`Photograph shared by ${name}`} className="max-h-[48svh] w-full bg-paper object-cover" />

              <div className="p-5 sm:p-7">
                <header className="flex items-center gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brick font-semibold text-cream" aria-hidden>{story.authorName ? initials(name) : "?"}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-wood">{name}</p>
                    <p className="truncate text-xs text-wood/60">
                      {[story.authorRole, story.authorAge ? `Age ${story.authorAge}` : null, story.createdAt ? when(story.createdAt) : null].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </header>

                <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-xs font-semibold text-brick">
                  <span aria-hidden>📍</span> {placeName[story.place]?.en ?? story.place}
                </p>
                {story.era && <p className="mt-3 text-xs uppercase tracking-widest text-wood/50">{story.era}</p>}
                {story.title && <h3 className="font-display mt-2 text-2xl leading-snug text-wood">{story.title}</h3>}
                {story.body?.trim() ? (
                  <p className="mt-3 whitespace-pre-line text-[16px] leading-relaxed text-wood/85">{story.body}</p>
                ) : (
                  <p className="mt-3 text-sm italic text-wood/55">A photograph shared without a written description.</p>
                )}

                {story.photos.length > 1 && (
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {story.photos.slice(1).map((id) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={id} src={photoUrl(id)} alt="" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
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
