"use client";

import Image from "next/image";
import { CommunityStory } from "@/lib/communityStories";
import { useLanguage } from "@/i18n/LanguageContext";

interface StoryCardProps {
  story: CommunityStory;
  /** the card is above the fold: load its photo right away */
  priority?: boolean;
  onReadMore?: (story: CommunityStory) => void;
}

export default function StoryCard({ story, onReadMore, priority = false }: StoryCardProps) {
  const { isNepali } = useLanguage();

  const title = isNepali ? story.title.ne || story.title.en : story.title.en || story.title.ne;
  const summary = isNepali ? story.summary.ne || story.summary.en : story.summary.en || story.summary.ne;
  const contributor = isNepali ? story.contributor.nameNepali || story.contributor.name : story.contributor.name;
  const locationName = isNepali ? story.heritageLocation.name.ne : story.heritageLocation.name.en;

  const firstPhoto = story.photographs && story.photographs.length > 0 ? story.photographs[0] : { url: "/images/story-placeholder.svg", caption: undefined, credit: undefined };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-paper text-wood shadow-sm ring-1 ring-wood/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {firstPhoto ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-wood">
          <Image
            src={firstPhoto.url}
            unoptimized={firstPhoto.url.startsWith("/api/")}
            alt={firstPhoto.caption ? (isNepali ? firstPhoto.caption.ne : firstPhoto.caption.en) : title}
            fill
            priority={priority}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ) : (
        <div className="h-1.5 w-full bg-gradient-to-r from-marigold via-brick to-teal" aria-hidden />
      )}

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-xs font-semibold text-teal">
          {locationName}
          {story.sample && <span className="rounded-full bg-marigold/30 px-2 py-0.5 text-[10px] font-semibold text-wood">{isNepali ? "नमुना कथा" : "Sample story"}</span>}
        </p>

        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-brick transition-colors group-hover:text-vermilion">
          {title}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-wood/75">{summary}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="flex min-w-0 items-center gap-2 text-xs font-semibold text-wood">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brick text-[10px] text-cream" aria-hidden>{contributor.trim().charAt(0).toUpperCase()}</span>
            <span className="truncate">{contributor}</span>
          </p>
          <button
            type="button"
            onClick={() => onReadMore?.(story)}
            className="relative after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] shrink-0 text-xs font-bold uppercase tracking-wider text-brick transition-colors hover:text-vermilion"
          >
            {isNepali ? "पढ्नुहोस्" : "Read"} →
          </button>
        </div>
      </div>
    </article>
  );
}
