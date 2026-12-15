"use client";

/**
 * components/HomeHero.tsx: the opening of the home page.
 * Top hero with the heritage collage under a warm dark-umber overlay, ending in a glowing curved arch
 * that flows into the showcase: featured Shitala Mai banner + 5-site 3D Coverflow carousel.
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import HeroHeritageCards, { WARD_VIDEO } from "@/components/discover/HeroHeritageCards";
import { useLanguage } from "@/i18n/LanguageContext";

export default function HomeHero() {
  const reduce = useReducedMotion();
  const { t, isNepali } = useLanguage();
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  return (
    <div className="bg-[#3b2416] text-cream">
      {/* Top hero collage band ending in the curved arch divider */}
      <section className="relative flex min-h-[52svh] items-center justify-center overflow-hidden bg-[#5c3923] pb-16 pt-24 sm:min-h-[56svh] sm:pb-20 sm:pt-28">
        <motion.div
          className="absolute inset-0"
          animate={reduce ? undefined : { scale: [1, 1.07, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <Image
            src="/images/heritage/hero-collage.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-100 brightness-125 contrast-105"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#2e1b10]/30 via-transparent to-[#3b2416]/85"
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(36,21,13,0.32), transparent 80%)",
          }}
          aria-hidden
        />
        <div className="lattice absolute inset-0 opacity-[0.06]" aria-hidden />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-marigold sm:text-xs">
            {t("home.hero.eyebrow", "Balaju, Kathmandu · Ward 16")}
          </p>
          <h2 className="font-display mt-4 text-3xl leading-[1.15] text-cream drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[3.4rem]">
            {t("home.hero.titleLead", "Where")}{" "}
            <span className="gold-shine">{t("home.hero.titleHighlight", "water")}</span>
            {t("home.hero.titleTail", ", worship and memory meet")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-base">
            {isNepali
              ? "बालाजु, सोह्रखुट्टे, म्हेपी र नयाँबजारका ६ प्रमुख सम्पदा स्थल, तिनका कथा र भिडियो।"
              : "Six living heritage sites across Balaju, Sorakhutte, Mhepi and Naya Bazar — stories, photographs and films."}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedVideoId(WARD_VIDEO.id)}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-brick px-6 text-sm font-semibold text-cream shadow-lg ring-1 ring-marigold/40 transition hover:bg-brick-deep hover:ring-marigold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-marigold text-wood" aria-hidden>
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              </span>
              {isNepali ? "वडा १६ भिडियो हेर्नुहोस्" : "Watch Ward 16"}
            </button>

            <Link
              href="/places"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-cream/25 bg-[#1f120b]/45 px-6 text-sm font-semibold text-cream backdrop-blur-sm transition hover:border-marigold hover:text-marigold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold"
            >
              {t("home.hero.exploreCta", "Explore our heritage")} <span aria-hidden>→</span>
            </Link>
          </div>
        </motion.div>

        {/* Glowing curved arch transitioning into the showcase band below */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
          aria-hidden
        >
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            preserveAspectRatio="none"
            className="h-10 w-full sm:h-14"
          >
            <defs>
              <linearGradient id="hero-arch-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(139,46,31,0.16)" />
                <stop offset="28%" stopColor="#d8421e" />
                <stop offset="50%" stopColor="#e8a317" />
                <stop offset="72%" stopColor="#d8421e" />
                <stop offset="100%" stopColor="rgba(139,46,31,0.16)" />
              </linearGradient>
            </defs>
            <path d="M0 72 Q720 0 1440 72 L1440 72 L0 72 Z" fill="#3b2416" />
            <path d="M0 71 Q720 0 1440 71" stroke="url(#hero-arch-glow)" strokeWidth="3" fill="none" />
          </svg>
        </div>
      </section>

      {/* Warm-dark heritage showcase section (featured Shitala Mai banner + 5-site 3D Coverflow) */}
      <div className="relative bg-gradient-to-b from-[#3b2416] via-[#4a2d1c] to-[#3b2416] px-4 pb-16 pt-4 sm:px-6 lg:px-8 lg:pb-20">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(232,163,23,0.22),transparent_75%)]"
          aria-hidden
        />
        <div className="relative z-10">
          <HeroHeritageCards
            selectedId={selectedVideoId}
            onSelectId={setSelectedVideoId}
          />
        </div>
      </div>
    </div>
  );
}
