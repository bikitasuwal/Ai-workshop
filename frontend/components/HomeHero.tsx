"use client";

/**
 * components/HomeHero.tsx: the opening showcase of the home page.
 * Displays the Ward 16 heritage collage subtly behind the featured Shitala Mai (Pyatho Ajima)
 * banner and the 5 remaining heritage site cards with circular video play buttons.
 */

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import HeroHeritageCards from "@/components/discover/HeroHeritageCards";

export default function HomeHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0e0805] px-4 pb-12 pt-24 text-cream sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <Image
          src="/images/heritage/hero-collage.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-[#180d07]/85 to-[#0e0805]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(216,66,30,0.22),transparent_75%)]"
        aria-hidden
      />

      <div className="relative z-10">
        <HeroHeritageCards />
      </div>
    </section>
  );
}
