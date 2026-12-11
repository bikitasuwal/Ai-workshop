"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Compass, Image as ImageIcon, Plus } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { ADDITIONAL_HERITAGE_SITES, type AdditionalHeritageSite } from "@/lib/additionalHeritage";
import VideoPlayer from "@/components/heritage/museum/VideoPlayer";
import { MUSEUM_TEXT } from "@/lib/museum";

const rowTransition = { type: "spring" as const, stiffness: 230, damping: 28 };
const sitePhotographs: Record<string, string[]> = {
  "nanak-mantha": [
    "/images/nanak-math/album-cover.jpg.jpg",
    "/images/nanak-math/IMG_20261104_100008.jpg",
  ],
  "mhepi-ajima": [
    "/images/mhepi-ajima/album-cover.jpg.jpg",
    "/images/mhepi-ajima/20261104_083828.jpg",
  ],
  "siddhi-ganesh": [
    "/images/siddhi-ganesh/Siddhi%20Ganesh%201.jpeg",
    "/images/siddhi-ganesh/3.jpeg",
    "/images/siddhi-ganesh/4.jpeg",
  ],
};

export default function PlaceDetailPage({
  site,
}: {
  site: AdditionalHeritageSite;
}) {
  const { isNepali } = useLanguage();
  const language = isNepali ? "ne" : "en";
  const photographs = sitePhotographs[site.slug];
  const [openSection, setOpenSection] = useState<number | null>(0);
  const [openFact, setOpenFact] = useState<number | null>(null);

  return (
    <>
      <header className="relative overflow-hidden bg-wood px-4 pb-12 pt-32 text-cream sm:px-6 sm:pb-16 lg:px-8">
        <div
          className="absolute inset-0 bg-gradient-to-br from-teal/35 via-transparent to-brick/45"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/places"
            className="text-sm text-cream/75 transition-colors hover:text-marigold"
          >
            {isNepali ? "← सबै सम्पदा स्थलहरू" : "← All heritage places"}
          </Link>
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-marigold">
              {isNepali ? "काठमाडौँको सम्पदा" : "Heritage of Kathmandu"}
            </p>
            <h1 className="font-display mt-3 text-3xl leading-tight sm:text-5xl">
              {site.title[language]}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-cream/75 sm:text-lg">
              {site.subtitle[language]}
            </p>
            <Link
              href={`/stories?site=${site.slug}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-sm font-semibold text-cream transition-colors hover:border-marigold hover:text-marigold"
            >
              {isNepali ? "सम्पदा कथाहरू पढ्नुहोस् →" : "Read the heritage stories →"}
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-cream px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">
              {isNepali ? "कथा" : "The story"}
            </p>
            <div className="mb-5 h-px w-12 bg-marigold" aria-hidden />
            <p className="text-[17px] leading-[1.7] text-wood/85">
              {site.intro[language]}
            </p>

            <h2 className="mb-2 mt-8 font-display text-2xl text-wood">
              {isNepali ? "विस्तृत विवरण" : "Explore the story"}
            </h2>
            <p className="mb-4 text-xs text-wood/55">
              {isNepali ? "उपशीर्षक खोल्न थिच्नुहोस्" : "Expand a topic to read more"}
            </p>
            <div className="border-t border-wood/10">
              {site.sections.map((section, index) => {
                const isOpen = openSection === index;
                const contentId = `${site.slug}-section-${index}`;

                return (
                  <div key={section.heading.en} className="border-b border-wood/10">
                    <button
                      type="button"
                      onClick={() => setOpenSection(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      className="flex w-full items-center gap-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
                    >
                      <span className="font-display w-7 shrink-0 text-lg leading-none text-marigold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 text-[15px] font-semibold leading-snug transition-colors ${isOpen ? "text-brick" : "text-wood"
                          }`}
                      >
                        {section.heading[language]}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-wood/25 text-wood/70"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={contentId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={rowTransition}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3 pb-4 pl-10">
                            {section.paragraphs.map((paragraph, paragraphIndex) => (
                              <p
                                key={paragraphIndex}
                                className="text-[15px] leading-relaxed text-wood/80"
                              >
                                {paragraph[language]}
                              </p>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="space-y-8 lg:pt-1">
            <section aria-label={isNepali ? "भिडियो" : "Video"}>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">
                {isNepali ? "हेर्नुहोस्" : "Watch"}
              </p>
              {site.video ? (
                <VideoPlayer
                  src={site.video.src}
                  poster={site.video.poster}
                  width={site.video.width}
                  height={site.video.height}
                  fit={site.video.fit}
                  title={site.video.title[language]}
                  caption={site.video.caption[language]}
                  text={MUSEUM_TEXT[language]}
                />
              ) : site.videos?.length ? (
                <div className="space-y-4">
                  {site.videos.map((src) => (
                    <video key={src} src={src} controls playsInline preload="metadata" className="aspect-video w-full rounded-3xl bg-black shadow-xl" />
                  ))}
                </div>
              ) : (
                <div className="relative grid aspect-video place-items-center overflow-hidden rounded-3xl bg-wood shadow-xl">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-brick/70 via-wood to-teal/50"
                    aria-hidden
                  />
                  <div className="relative text-center text-cream">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-marigold/70 text-marigold">
                      <span className="ml-1 text-2xl" aria-hidden>▶</span>
                    </span>
                    <p className="mt-4 text-sm">
                      {isNepali ? "थपिएपछि भिडियो यहाँ देखिनेछ" : "Video will appear when added"}
                    </p>
                  </div>
                </div>
              )}
            </section>

            <section aria-label={isNepali ? "तस्बिरहरू" : "Photographs"}>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">
                {isNepali ? "तस्बिरहरू" : "Photographs"}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {Array.from({ length: Math.max(photographs?.length ?? 0, 2) }, (_, item) => {
                  const src = photographs?.[item];
                  return src ? (
                    <div
                      key={src}
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-wood/15 bg-paper/70"
                    >
                      <Image
                        src={src}
                        alt={isNepali ? `${site.name.ne}को तस्बिर` : `Photograph of ${site.name.en}`}
                        fill
                        sizes="(max-width: 1024px) 50vw, 24vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      key={item}
                      className="grid aspect-[4/3] place-content-center rounded-2xl border border-wood/15 bg-paper/70 p-4 text-center"
                    >
                      <ImageIcon className="mx-auto h-6 w-6 text-wood/45" aria-hidden />
                      <p className="mt-2 text-xs text-wood/65">
                        {isNepali
                          ? "थपिएपछि तस्बिर यहाँ देखिनेछ"
                          : "Image will appear when added"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </section>

      <section className="bg-cream px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
        <div className="mx-auto max-w-7xl rounded-[1.75rem] bg-paper/70 p-5 sm:p-7">
          <h2 className="font-display text-3xl text-wood">
            {isNepali ? "के तपाईंलाई थाहा छ?" : "Did you know?"}
          </h2>
          <p className="mb-4 mt-1 text-xs text-wood/55">
            {isNepali ? "प्रश्नको उत्तर खोल्न थिच्नुहोस्" : "Tap a question to reveal the answer"}
          </p>
          <div className="grid items-start gap-x-12 sm:grid-cols-2">
            {site.facts.map((fact, index) => {
              const isOpen = openFact === index;
              const answerId = `${site.slug}-fact-${index}`;

              return (
                <div key={fact.question.en} className="border-b border-wood/10">
                  <button
                    type="button"
                    onClick={() => setOpenFact(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center gap-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
                  >
                    <span className="font-display w-7 shrink-0 text-lg leading-none text-marigold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-[15px] font-semibold leading-snug ${isOpen ? "text-brick" : "text-wood"
                        }`}
                    >
                      {fact.question[language]}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-wood/25 text-wood/70"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={rowTransition}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 pl-10 text-[15px] leading-relaxed text-wood/85">
                          {fact.answer[language]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-wood to-[#1b100a] px-4 py-10 text-cream sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl sm:text-4xl">
            {isNepali ? "वरपर हेर्नुहोस्" : "Look around"}
          </h2>
          <div className="mt-5 grid min-h-64 place-content-center rounded-3xl border border-cream/15 bg-black/25 p-6 text-center sm:min-h-80">
            <Compass className="mx-auto h-12 w-12 text-marigold" strokeWidth={1.4} />
            <p className="font-display mt-4 text-xl">
              {isNepali ? "३६०° दृश्य" : "360° view"}
            </p>
            <p className="mt-2 max-w-lg text-sm text-cream/65">
              {isNepali
                ? "प्यानोरामा तस्बिर थपिएपछि ३६०° दृश्य यहाँ उपलब्ध हुनेछ।"
                : "The 360° view will appear when a panorama is added."}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">
            {isNepali ? "थप सम्पदा" : "More heritage"}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {ADDITIONAL_HERITAGE_SITES.filter((item) => item.slug !== site.slug).map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="rounded-full border border-wood/20 px-4 py-2 text-sm text-wood transition-colors hover:border-brick hover:text-brick"
              >
                {item.name[language]}
              </Link>
            ))}
            <Link
              href="/places"
              className="rounded-full border border-wood/20 px-4 py-2 text-sm text-wood transition-colors hover:border-brick hover:text-brick"
            >
              {isNepali ? "सबै स्थलहरू" : "All places"}
            </Link>
          </div>
        </div>
      </section>

      {site.next && (
        <section className="relative isolate overflow-hidden bg-wood px-4 py-14 text-cream sm:px-6 lg:px-8 lg:py-20">
          <Image
            src={site.next.hero}
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover opacity-35"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wood via-wood/70 to-wood/80" aria-hidden />
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold">
              {isNepali ? "अर्को हेर्नुहोस्" : "Continue to"}
            </p>
            <Link
              href={site.next.href}
              className="group mt-4 inline-flex items-center gap-4 font-display text-4xl transition-colors hover:text-marigold sm:text-6xl"
            >
              {site.next.name[language]}
              <ArrowRight className="h-8 w-8 transition-transform duration-500 group-hover:translate-x-3 sm:h-11 sm:w-11" />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
