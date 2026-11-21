"use client";

/**
 * app/stories/[slug]/StoryPageView.tsx: one story on its own page, laid out like the story popup:
 * photograph, who shared it and when, the place, the story. Language follows the site's English / Nepali switch.
 */

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin } from "lucide-react";
import PageLayout from "@/components/ui/PageLayout";
import type { CommunityStory } from "@/lib/communityStories";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatDate } from "@/lib/i18n-format";

export default function StoryPageView({ story }: { story: CommunityStory }) {
  const { isNepali } = useLanguage();
  const pick = (o: { en: string; ne: string }) => (isNepali ? o.ne || o.en : o.en || o.ne);
  const name = isNepali ? story.contributor.nameNepali || story.contributor.name : story.contributor.name;
  const photo = story.photographs?.[0];
  const date = formatDate(story.publicationDate, isNepali);

  return (
    <PageLayout variant="narrow" className="pt-24! lg:pt-28!">
      <Link href="/stories" className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brick hover:text-brick-deep">
        <ArrowLeft className="h-4 w-4" aria-hidden /> {isNepali ? "सबै कथाहरू" : "All stories"}
      </Link>

      <article className="mt-4 overflow-hidden rounded-3xl bg-cream text-wood shadow-xl ring-1 ring-wood/10">
        <div className={`relative w-full bg-wood ${photo ? "aspect-[16/9]" : "h-40"}`}>
          <Image src={photo?.url ?? "/images/story-placeholder.svg"} alt={photo?.caption ? pick(photo.caption) : photo ? pick(story.title) : ""} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
        <div className="p-5 sm:p-8">
          <header className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brick font-semibold text-cream" aria-hidden>{name.trim().charAt(0).toUpperCase()}</span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{name}</p>
              <p className="text-xs text-wood/60">{date}</p>
            </div>
          </header>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-xs font-semibold text-brick">
            <MapPin className="h-3.5 w-3.5" aria-hidden /> {pick(story.heritageLocation.name)}
          </p>
          {story.sample && <span className="ml-2 rounded-full bg-marigold/30 px-3 py-1 text-xs font-semibold text-wood">{isNepali ? "नमुना कथा" : "Sample story"}</span>}
          <h1 className="font-display mt-3 text-2xl leading-snug sm:text-3xl">{pick(story.title)}</h1>
          {/* a short description only (2-3 lines) */}
          <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-wood/85">{pick(story.summary)}</p>
        </div>
      </article>

      <div className="mt-6 flex justify-center">
        <Link href="/stories/submit" className="inline-flex min-h-[46px] items-center rounded-full bg-marigold px-6 text-sm font-semibold text-wood shadow-md hover:brightness-105 active:scale-95">
          {isNepali ? "आफ्नो कथा साझा गर्नुहोस्" : "Share your story"}
        </Link>
      </div>
    </PageLayout>
  );
}
