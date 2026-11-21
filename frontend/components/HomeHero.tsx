"use client";

/**
 * components/HomeHero.tsx: the opening of the home page.
 * The hero photograph under a dark overlay, a short headline, and the AI travel assistant search bar
 * (components/discover/Assistant.tsx). When a conversation starts, the hero grows to hold it.
 * The navbar sits transparent over it until the page scrolls.
 */

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Assistant from "@/components/discover/Assistant";
import UserStories from "@/components/discover/UserStories";

export default function HomeHero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-wood text-cream">
      {/* the photo drifts in a slow zoom; the overlays keep the area behind the search bar and stories calm */}
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <Image src="/images/22-dhara/architecture-overview.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-wood/55 via-wood/55 to-wood/95" aria-hidden />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse 70% 60% at 50% 58%, rgba(30,16,8,0.6), transparent 75%)" }} aria-hidden />
      <div className="lattice absolute inset-0 opacity-[0.06]" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-32">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Assistant belowSearch={<UserStories dark />} />
        </motion.div>
      </div>
    </section>
  );
}
