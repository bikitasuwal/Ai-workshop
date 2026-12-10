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
    <section aria-label={t("home.stories.title", "Stories from our community")} className={`text-left ${dark ? "rounded-[1.75rem] bg-wood/50 p-5 ring-1 ring-cream/15 backdrop-blur-md sm:p-6" : ""}`}>
      {/* <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className={`text-xs font-semibold uppercase tracking-[0.25em] ${dark ? "text-marigold" : "text-wood/55"}`}>{t("home.stories.title", "Stories from our community")}</h2>
        <Link href="/stories" className={`relative after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] shrink-0 text-[13px] font-semibold ${dark ? "text-cream/80 hover:text-marigold" : "text-brick hover:text-brick-deep"}`}>{t("home.stories.all", "All stories")} →</Link>
      </div> */}
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-cream">
          {t("home.stories.title", "Stories from our community")}
        </h2>

        <Link
          href="/stories"
          className="relative after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] shrink-0 text-[13px] font-bold text-[#daded1] hover:text-white transition-colors"
        >
          {t("home.stories.all", "All stories")} →
        </Link>
      </div>

      {stories === null ? (
        <div className="flex gap-4" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`h-[190px] w-[132px] shrink-0 animate-pulse rounded-2xl sm:h-[220px] sm:w-[156px] ${dark ? "bg-cream/15" : "bg-wood/10"}`} />
          ))}
        </div>
      ) : (
        <div className="relative">
          <div className="rail -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 pt-1 sm:-mx-6 sm:px-6">
            {/* first card: invite a new story */}
            <Link href="/stories/submit" className="group flex h-[190px] w-[132px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-marigold/70 p-3 text-center transition duration-300 hover:-translate-y-1 hover:bg-marigold/10 sm:h-[220px] sm:w-[156px]" aria-label={t("home.stories.shareTitle", "Share yours")}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-marigold text-2xl leading-none text-wood transition-transform duration-300 group-hover:rotate-90" aria-hidden>+</span>
              <span className={`text-[14px] font-semibold ${dark ? "text-cream" : "text-wood"}`}>{t("home.stories.shareTitle", "Share yours")}</span>
              <span className={`text-[12px] leading-snug ${dark ? "text-cream/65" : "text-wood/60"}`}>{t("home.stories.shareSub", "Add a memory")}</span>
            </Link>
            {stories.map((s, i) => (
              <motion.button
                key={s.id}
                type="button"
                onClick={() => show(s)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i, 8) * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                className="group relative h-[190px] w-[132px] shrink-0 overflow-hidden rounded-2xl bg-wood text-left shadow-lg ring-1 ring-cream/15 transition-shadow duration-300 hover:shadow-[0_18px_36px_-14px_rgba(232,163,23,0.55)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold sm:h-[220px] sm:w-[156px]"
                aria-label={`${isNepali ? "पढ्नुहोस्" : "Read"}: ${nameOf(s)}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.photographs?.[0]?.url ?? PLACEHOLDER} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-wood via-wood/35 to-transparent" aria-hidden />
                {/* a small gold bar marks a story you haven't opened yet */}
                {!seen.has(s.id) && <span className="absolute left-0 top-4 h-6 w-1 rounded-r bg-marigold" aria-hidden />}
                <span className="absolute inset-x-0 bottom-0 p-3">
                  <span className="block truncate text-[13.5px] font-semibold text-cream">{nameOf(s)}</span>
                  <span className="mt-0.5 line-clamp-2 block text-[11.5px] leading-snug text-cream/75">{previewOf(s)}</span>
                </span>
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
