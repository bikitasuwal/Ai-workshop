"use client";

/**
 * components/HomeHero.tsx: the full-screen opening of the home page.
 * A real photograph (public/media/hero.jpeg) under a dark overlay, a small gold eyebrow, a two-line headline,
 * a thin divider, two buttons, and a glass strip of quick links into the rest of the site.
 * The navbar sits transparent over it until the page scrolls.
 */

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import AskButton from "./AskButton";
import { useLanguage } from "@/i18n/LanguageContext";

const QUICK = [
  { href: "/places", key: "quickPlaces" },
  { href: "/stories", key: "quickStories" },
  { href: "/gallery", key: "quickGallery" },
  { href: "/festival", key: "quickFestival" },
] as const;

const container = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function HomeHero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-wood text-cream">
      <Image src="/media/hero.jpeg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-wood/85 via-wood/60 to-wood/95" aria-hidden />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 28% 62%, rgba(139,46,31,0.45), transparent 55%), radial-gradient(ellipse at 78% 28%, rgba(232,163,23,0.16), transparent 50%)",
        }}
        aria-hidden
      />
      <div className="lattice absolute inset-0 opacity-[0.06]" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-marigold/50 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-marigold/30 to-transparent" aria-hidden />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl px-5 pb-44 pt-28 sm:pb-40 text-center sm:px-8"
      >
        <motion.p variants={item} className="text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold sm:text-xs">
          {t("home.hero.eyebrow")}
        </motion.p>
        <motion.h1 variants={item} className="font-display mt-6 text-[1.45rem] leading-[1.15] sm:mt-7 sm:text-5xl lg:text-6xl">
          {t("home.hero.line1")}
          <span className="block">
            <span className="gold-shine inline-block whitespace-nowrap text-[1.45rem] min-[400px]:text-[1.7rem] sm:text-5xl lg:text-6xl">{t("home.hero.line2")}</span>
          </span>
        </motion.h1>
        <motion.div variants={item} className="mx-auto mb-9 mt-8 h-px w-16 bg-marigold sm:mb-10 sm:mt-9" aria-hidden />
        <motion.div variants={item} className="mx-auto flex max-w-xs flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-4">
          <Link
            href="/places"
            className="inline-flex min-h-[52px] w-full items-center justify-center border border-brick bg-brick px-8 text-[13px] font-semibold uppercase tracking-[0.15em] text-cream transition hover:bg-brick-deep active:scale-95 sm:w-auto"
          >
            {t("home.hero.exploreCta")}
          </Link>
          <AskButton className="inline-flex min-h-[52px] w-full items-center justify-center border border-marigold/70 px-8 text-[13px] font-semibold uppercase tracking-[0.15em] text-marigold transition hover:bg-marigold hover:text-wood active:scale-95 sm:w-auto">
            {t("home.hero.askCta")}
          </AskButton>
        </motion.div>
      </motion.div>

      <nav
        aria-label={t("home.hero.quickLabel")}
        className="absolute inset-x-0 bottom-0 z-10 border-t border-marigold/25 bg-wood/55 backdrop-blur-md"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-2 sm:grid-cols-4">
          {QUICK.map((q, i) => (
            <li key={q.href} className={`${i % 2 === 1 ? "" : "border-r border-cream/10"} ${i > 1 ? "border-t border-cream/10 sm:border-t-0" : ""} sm:border-r sm:last:border-r-0`}>
              <Link href={q.href} className="group flex min-h-[64px] flex-col justify-center px-4 py-3 text-left transition-colors hover:bg-cream/10 sm:px-6">
                <span className="flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.18em] text-cream group-hover:text-marigold">
                  {t(`home.hero.${q.key}`)}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="mt-0.5 hidden text-xs text-cream/60 sm:block">{t(`home.hero.${q.key}Sub`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
