"use client";

/**
 * components/discover/UserStories.tsx: community stories on the home page.
 * It shows exactly the stories the Stories page shows: the approved visitor stories from /api/submissions?type=story
 * first, then the built-in archive stories (lib/communityStories.ts). Each circle is the story's photograph (a default
 * placeholder when it has none), the author's name and a one-line preview. Tapping a circle opens the same popup
 * the Stories page uses (components/archive/StoryDetailModal.tsx).
 */

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import StoryDetailModal from "@/components/archive/StoryDetailModal";
import { INITIAL_APPROVED_STORIES, type CommunityStory } from "@/lib/communityStories";
import { toCommunityStory, type Submission } from "@/lib/submissions";
import { useLanguage } from "@/i18n/LanguageContext";

const PLACEHOLDER = "/images/story-placeholder.svg";

/** `dark` = shown on the dark hero photo (light text); default = on a light page. */
export default function UserStories({ dark = false }: { dark?: boolean }) {
  const { t, isNepali } = useLanguage();
  const [submitted, setSubmitted] = useState<CommunityStory[] | null>(null);
  const [open, setOpen] = useState<CommunityStory | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());

  useEffect(() => {
    let live = true;
    fetch("/api/submissions?type=story", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { submissions: [] }))
      .then((d) => live && setSubmitted(((d.submissions ?? []) as Submission[]).map(toCommunityStory)))
      .catch(() => live && setSubmitted([]));
    return () => { live = false; };
  }, []);

  // same order as the Stories page
  const stories = useMemo(() => (submitted === null ? null : [...submitted, ...INITIAL_APPROVED_STORIES]), [submitted]);
  const show = (s: CommunityStory) => { setOpen(s); setSeen((p) => new Set(p).add(s.id)); };

  const pick = (o: { en: string; ne: string }) => (isNepali ? o.ne || o.en : o.en || o.ne);
  const nameOf = (s: CommunityStory) => (isNepali ? s.contributor.nameNepali || s.contributor.name : s.contributor.name);
  const previewOf = (s: CommunityStory) => {
    const t = (s.id.startsWith("submission-") ? pick(s.summary) : pick(s.title)).replace(/\s+/g, " ").trim();
    return t.length > 60 ? `${t.slice(0, 60).trimEnd()}…` : t;
  };

  return (
    <section aria-label="Community stories" className="text-left">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className={`text-xs font-semibold uppercase tracking-[0.25em] ${dark ? "text-marigold" : "text-wood/55"}`}>{t("home.stories.title", "Stories from our community")}</h2>
        <Link href="/stories" className={`shrink-0 text-[13px] font-semibold ${dark ? "text-cream/80 hover:text-marigold" : "text-brick hover:text-brick-deep"}`}>{t("home.stories.all", "All stories")} →</Link>
      </div>

      {stories === null ? (
        <div className="flex gap-5" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex w-[96px] shrink-0 flex-col items-center gap-2">
              <span className={`h-[88px] w-[88px] animate-pulse rounded-full ${dark ? "bg-cream/15" : "bg-wood/10"}`} />
              <span className={`h-3 w-16 animate-pulse rounded ${dark ? "bg-cream/15" : "bg-wood/10"}`} />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative">
          <div className="rail -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 pt-1 sm:mx-0 sm:gap-7 sm:px-0">
            {/* first circle: invite a new story (like "your story" on Instagram) */}
            <Link href="/stories/submit" className="group flex w-[100px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px]" aria-label="Share your story">
              <span className="grid h-[90px] w-[90px] place-items-center rounded-full border-2 border-dashed border-marigold/80 text-3xl text-marigold transition group-hover:bg-marigold/15 sm:h-[106px] sm:w-[106px]" aria-hidden>+</span>
              <span className={`text-[13px] font-semibold ${dark ? "text-cream" : "text-wood"}`}>{t("home.stories.shareTitle", "Share yours")}</span>
              <span className={`text-[11.5px] leading-snug ${dark ? "text-cream/65" : "text-wood/60"}`}>{t("home.stories.shareSub", "Add a memory")}</span>
            </Link>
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
                aria-label={`${isNepali ? "पढ्नुहोस्" : "Read"}: ${nameOf(s)}`}
              >
                <span className={`relative rounded-full p-[3px] ${seen.has(s.id) ? (dark ? "bg-cream/30" : "bg-wood/20") : "bg-[conic-gradient(from_200deg,#e8a317,#d8421e,#8b2e1f,#e8a317)]"}`}>
                  <span className={`relative block overflow-hidden rounded-full p-[3px] ${dark ? "bg-wood/60" : "bg-cream"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.photographs?.[0]?.url ?? PLACEHOLDER} alt="" loading="lazy" className="h-[84px] w-[84px] rounded-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[100px] sm:w-[100px]" />
                  </span>
                </span>
                <span className={`w-full truncate text-[13px] font-semibold ${dark ? "text-cream" : "text-wood"}`}>{nameOf(s)}</span>
                <span className={`line-clamp-2 w-full text-[11.5px] leading-snug ${dark ? "text-cream/65" : "text-wood/60"}`}>{previewOf(s)}</span>
              </motion.button>
            ))}
          </div>
          {/* soft edge: the row scrolls */}
          <span aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l ${dark ? "from-wood/70" : "from-cream"} to-transparent`} />
        </div>
      )}

      <StoryDetailModal story={open} onClose={() => setOpen(null)} />
    </section>
  );
}
