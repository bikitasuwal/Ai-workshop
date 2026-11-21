"use client";

/**
 * MuseumPage: the immersive heritage detail page used by /dhara and /ajima.
 * A compact, editorial scroll that keeps related content together (story | film + archive photos, then a full-width did-you-know):
 *   then & now slider (the opening) -> story | film -> archive photographs | did you know? -> look around -> festivals -> onward.
 * All content comes from the project's own data (lib/heritageDetailData.ts, lib/content.ts, lib/gallery.ts) and
 * assets (public/images, public/videos). Interface text lives in lib/museum.ts (English + Nepali).
 */

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HERITAGE_SITES_DATA } from "@/lib/heritageDetailData";
import { mediaFor } from "@/lib/gallery";
import { MUSEUM, MUSEUM_TEXT, type MuseumSiteKey } from "@/lib/museum";
import { useLanguage } from "@/i18n/LanguageContext";
import AskNudge from "@/components/chat/AskNudge";
import PhotoStage from "./PhotoStage";
import ThenNow from "./ThenNow";
import Explore360 from "./Explore360";
import { FactsColumn, StoryColumn } from "./StoryFacts";
import VideoPlayer from "./VideoPlayer";
import Festivals from "./Festivals";

/** These gallery entries are byte-for-byte copies of the hero photograph (checked by file hash), so they are skipped. */
const DUPLICATE_FILES = new Set(["dhara-vibrant-spouts", "dhara-comparison-contemporary"]);

export default function MuseumPage({ siteKey }: { siteKey: MuseumSiteKey }) {
  const { isNepali, t } = useLanguage();
  const text = MUSEUM_TEXT[isNepali ? "ne" : "en"];
  const cfg = MUSEUM[siteKey];
  const site = HERITAGE_SITES_DATA[siteKey];
  const L = (o: { en: string; ne: string }) => (isNepali ? o.ne : o.en);
  const photos = mediaFor(cfg.album).filter((m) => m.type === "photo" && !m.placeholder && !DUPLICATE_FILES.has(m.id));
  const next = cfg.next;
  const ctxOf = (section: string, name: string) => ({ place: cfg.place, section, label: `${cfg.title} · ${name}` });
  const nextHero = (siteKey === "22-dhara" ? MUSEUM["pyatho-ajima"] : MUSEUM["22-dhara"]).hero;

  return (
    <>
      {/* opening: the then vs now comparison slider (photographs only) */}
      <div className="relative">
        <ThenNow data={site.comparison} title={cfg.title} isNepali={isNepali} text={text} />
        <AskNudge id={`${cfg.place}-thenNow`} text={t("nudge.thenNow", "Curious how this place has changed?")} question={`How has ${cfg.title} changed over time?`} context={ctxOf("thenNow", text.thenNow)} className="bottom-6 left-4 sm:left-8" />
      </div>

      {/* story on the left, the film on the right */}
      <section id="story" className="relative scroll-mt-16 bg-cream px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <AskNudge id={`${cfg.place}-story`} text={t("nudge.story", "Want to know more about this place?")} question={`Tell me about ${cfg.title}`} context={ctxOf("story", text.story)} className="bottom-2 left-4 sm:left-8" />
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <StoryColumn site={site} isNepali={isNepali} text={text} />
          <motion.div id="film" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="scroll-mt-20">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">{text.watch}</p>
            <VideoPlayer src={cfg.video.src} poster={cfg.hero} title={L(cfg.video.title)} caption={L(cfg.video.caption)} text={text} />
            <div className="mt-8 border-t border-wood/15 pt-6">
              <PhotoStage items={photos} isNepali={isNepali} text={text} heading={text.photographs} aspect="aspect-[3/4]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* did you know?: full width, aligned with the navbar and footer */}
      <section className="relative bg-cream px-4 pb-10 pt-2 sm:px-6 lg:px-8 lg:pb-14">
        <AskNudge id={`${cfg.place}-facts`} text={t("nudge.facts", "Which of these is documented, and which is belief?")} question="Which of these facts are documented, and which are belief or oral tradition?" context={ctxOf("facts", text.didYouKnow)} className="bottom-3 left-4 sm:left-8" />
        <div className="mx-auto max-w-7xl">
          <FactsColumn place={cfg.place} text={text} />
        </div>
      </section>

      {/* look around */}
      <Explore360
        pano={cfg.pano}
        title={cfg.title}
        caption={L(site.hotspots.subtitle)}
        text={text}
      />

      {/* festivals of this place (the site has no separate festival page) */}
      <Festivals place={cfg.place} title={cfg.title} text={text} />

      {/* onward */}
      <section className="relative isolate overflow-hidden bg-wood px-4 py-14 text-cream sm:px-6 lg:px-8 lg:py-20">
        <AskNudge id={`${cfg.place}-food`} text={t("nudge.food", "Find restaurants near this heritage site")} href="/food" context={ctxOf("food", cfg.title)} className="right-4 top-5 sm:right-8" />
        <Image src={nextHero} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wood via-wood/70 to-wood/80" aria-hidden />
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold">{text.continueTo}</p>
          <Link href={next.href} className="group mt-4 inline-flex items-center gap-4 font-display text-4xl transition-colors hover:text-marigold sm:text-6xl">
            {next.name}
            <ArrowRight className="h-8 w-8 transition-transform duration-500 group-hover:translate-x-3 sm:h-11 sm:w-11" />
          </Link>
        </div>
      </section>
    </>
  );
}
