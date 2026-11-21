"use client";

/**
 * app/page.tsx: the home page.
 * Dark hero (AI guide + community stories) -> cream band with the three category cards under one large display
 * heading -> paper band with a short "about the ward" teaser that leads to /about.
 */

import Image from "next/image";
import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import CategoryCards from "@/components/discover/CategoryCards";
import { Reveal } from "@/components/ui";
import { useLanguage } from "@/i18n/LanguageContext";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <HomeHero />

      <section className="bg-cream py-16 lg:py-24">
        <div className={wrap}>
          <Reveal>
            <h2 className="font-display mb-10 max-w-3xl text-4xl leading-[1.1] text-wood sm:text-5xl lg:mb-14 lg:text-6xl">
              {t("home.cards.heading", "Where would you like to begin?")}
              <span className="mt-3 block h-1 w-20 rounded-full bg-marigold" aria-hidden />
            </h2>
          </Reveal>
          <CategoryCards />
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <div className="relative aspect-[10/7] overflow-hidden rounded-[2rem] shadow-lg">
              <Image src="/media/39715.jpg" alt={t("home.overview.place", "Balaju · Kathmandu")} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">{t("home.overview.place", "Balaju · Kathmandu")}</p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-wood sm:text-4xl">
              {t("home.overview.headingLead", "More than a ward.")}{" "}
              <span className="block text-brick">{t("home.overview.headingAccent", "A living story of culture, community and heritage.")}</span>
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-wood/80">{t("home.about.lede")}</p>
            <Link href="/about" className="mt-6 inline-flex min-h-[48px] items-center rounded-full border border-brick px-6 text-sm font-semibold text-brick transition hover:bg-brick hover:text-cream focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold">
              {t("nav.about", "About us")} →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
