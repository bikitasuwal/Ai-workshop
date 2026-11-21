"use client";

/**
 * app/page.tsx: the home page.
 * AI travel assistant hero, stories, the three category doors, and personalised "near you" discovery.
 */

import HomeHero from "@/components/HomeHero";
import Stories from "@/components/discover/Stories";
import CategoryCards from "@/components/discover/CategoryCards";
import NearYou from "@/components/discover/NearYou";
import { Reveal } from "@/components/ui";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <HomeHero />

      <section className="bg-cream pb-6 pt-8 sm:pt-10">
        <div className={wrap}>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-wood/55">Stories from the valley</h2>
          <Stories />
        </div>
      </section>

      <section className="bg-cream py-12 lg:py-16">
        <div className={wrap}>
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion">Explore</p>
            <h2 className="font-display mb-8 mt-2 text-3xl text-wood sm:text-4xl">Start with what you love</h2>
          </Reveal>
          <CategoryCards />
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className={wrap}>
          <NearYou />
        </div>
      </section>
    </>
  );
}
