"use client";

/**
 * app/about/AboutView.tsx: the "About us" page (linked from the footer only).
 * A dark banner, then the Ward 16 overview beside the ward photograph, and three quick facts.
 */

import Link from "next/link";
import { Reveal } from "@/components/ui";
import ImageFrame from "@/components/ui/ImageFrame";
import { useLanguage } from "@/i18n/LanguageContext";
import VideoPlayer from "@/components/heritage/museum/VideoPlayer";
import { MUSEUM_TEXT } from "@/lib/museum";

export default function AboutView() {
  const { t, isNepali } = useLanguage();
  const language = isNepali ? "ne" : "en";

  const facts = [
    { label: "01", text: t("home.about.areas") },
    { label: "02", text: t("home.about.sites") },
    { label: "03", text: t("home.about.culture") },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-wood px-5 pb-16 pt-32 text-center text-cream sm:pb-20 sm:pt-40">
        <div className="lattice absolute inset-0 opacity-[0.06]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,46,31,0.5),transparent_60%)]" aria-hidden />
        <Reveal className="relative mx-auto max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold">{t("home.overview.eyebrow")}</p>
          <h1 className="font-display mt-5 text-4xl leading-tight sm:text-6xl">{t("home.about.title")}</h1>
          <div className="mx-auto my-7 h-px w-16 bg-marigold" aria-hidden />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">{t("home.about.lede")}</p>
        </Reveal>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl leading-tight text-wood sm:text-4xl lg:text-4xl">
              {t("home.overview.headingLead")} <span className="block text-brick">{t("home.overview.headingAccent")}</span>
            </h2>
            <div className="my-6 h-px w-12 bg-marigold" aria-hidden />
            <p className="text-[17px] leading-[1.8] text-wood/80">{t("home.overview.p1")}</p>
            <p className="mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-wood/50">
              <span className="h-px w-8 bg-wood/25" aria-hidden />
              {t("home.overview.place")}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ImageFrame
              src="/media/39715.jpg"
              alt={t("home.about.photoCaption")}
              caption={t("home.about.photoCaption")}
              aspect="landscape"
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          </Reveal>
        </div>
      </section>

      <section
        aria-label={isNepali ? "भिडियो" : "Video"}
        className="bg-cream pb-16 lg:pb-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">
              {isNepali ? "हेर्नुहोस्" : "Watch"}
            </p>
            <VideoPlayer
              src="/videos/kathmandu-ward-16.mp4"
              width={478}
              height={850}
              fit="contain"
              title={isNepali ? "काठमाडौँ वडा नं. १६" : "Kathmandu Ward 16"}
              caption={
                isNepali
                  ? "काठमाडौँ महानगरपालिका वडा नं. १६, बालाजुको छोटो भिडियो।"
                  : "A short video from Ward 16, Balaju, Kathmandu."
              }
              text={MUSEUM_TEXT[language]}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-vermilion">{t("home.about.highlightsTitle")}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08}>
                <div className="h-full border border-wood/10 border-t-2 border-t-marigold bg-cream p-7">
                  <span className="font-display text-3xl text-marigold/60" aria-hidden>{f.label}</span>
                  <p className="mt-3 text-[17px] leading-snug text-wood">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/places"
              className="inline-flex min-h-[52px] items-center justify-center border border-brick bg-brick px-8 text-[13px] font-semibold uppercase tracking-[0.15em] text-cream transition hover:bg-brick-deep active:scale-95"
            >
              {t("home.about.explore")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
