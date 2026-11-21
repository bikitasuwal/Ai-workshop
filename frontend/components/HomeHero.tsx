"use client";

/**
 * components/HomeHero.tsx: the opening of the home page.
 * The hero photograph under a dark overlay, a short headline, and the AI travel assistant search bar
 * (components/discover/Assistant.tsx). When a conversation starts, the hero grows to hold it.
 * The navbar sits transparent over it until the page scrolls.
 */

import Image from "next/image";
import { motion } from "motion/react";
import Assistant from "@/components/discover/Assistant";

export default function HomeHero() {
  return (
    <section className="relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-wood text-cream">
      <Image src="/media/hero.jpeg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-wood/85 via-wood/65 to-wood/95" aria-hidden />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 28% 62%, rgba(139,46,31,0.45), transparent 55%), radial-gradient(ellipse at 78% 28%, rgba(232,163,23,0.16), transparent 50%)",
        }}
        aria-hidden
      />
      <div className="lattice absolute inset-0 opacity-[0.06]" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-32">
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold sm:text-xs">
          Balaju · Kathmandu · Ward 16
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="font-display mx-auto mt-5 max-w-3xl text-3xl leading-[1.15] sm:text-5xl lg:text-6xl">
          Discover the <span className="gold-shine">heritage of Ward 16</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mx-auto mb-9 mt-5 max-w-xl text-base text-cream/80 sm:text-lg">
          Ask about 22 Dhara, Pyatho Ajima and the places around them: plan a visit, find food, get directions.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
          <Assistant />
        </motion.div>
      </div>
    </section>
  );
}
