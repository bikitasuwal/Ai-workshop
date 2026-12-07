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
      <h1 className="sr-only">{t("common.siteTitle", "Balaju Living Heritage")}</h1>
      <HomeHero />

      <section className="bg-cream py-14 lg:py-20">
        <div className={wrap}>
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-vermilion">{t("home.overview.place", "Balaju · Kathmandu")}</p>
                <h2 className="font-display mt-2 text-3xl leading-tight text-wood sm:text-4xl lg:text-5xl">
                  {t("home.cards.heading", "Where would you like to begin?")}
                </h2>
              </div>
              <span className="hidden h-px w-24 bg-marigold sm:block" aria-hidden />
            </div>
          </Reveal>
          <CategoryCards />
        </div>
      </section>

      {/* introduction on the left, the ward map on the right: two clean columns, no overlap */}
      <section className="bg-paper py-14 lg:py-20">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-12 lg:gap-14`}>
          <Reveal className="lg:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-vermilion">{t("nav.about", "About us")}</p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-wood sm:text-4xl lg:text-5xl">
              {t("home.overview.headingLead", "More than a ward.")}{" "}
              <span className="text-brick">{t("home.overview.headingAccent", "A living story of culture, community and heritage.")}</span>
            </h2>
            <div className="my-6 h-px w-14 bg-marigold" aria-hidden />
            <p className="max-w-lg text-[17px] leading-relaxed text-wood/80">{t("home.about.lede")}</p>
            <Link href="/about" className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brick px-7 text-sm font-semibold text-cream transition hover:bg-brick-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold">
              {t("nav.about", "About us")} <span aria-hidden>→</span>
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <figure>
              <div className="relative aspect-[10/7] overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_70px_-30px_rgba(59,36,22,0.55)] ring-1 ring-wood/10">
                <Image src="/media/39715.jpg" alt={t("home.about.photoCaption", "Ward 16, Balaju · Kathmandu")} fill sizes="(max-width: 1024px) 100vw, 720px" className="object-contain" />
              </div>
              <figcaption className="mt-3 flex items-center gap-2 text-xs text-wood/60">
                <span className="h-px w-6 bg-marigold" aria-hidden /> {t("home.about.photoCaption", "Ward 16, Balaju · Kathmandu")}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}
