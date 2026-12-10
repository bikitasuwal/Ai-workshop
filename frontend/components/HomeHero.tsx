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
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-wood text-cream">
      {/* the photo drifts in a slow zoom; the overlays keep the area behind the search bar and stories calm */}
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <Image src="/images/22-dhara/architecture-overview.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-wood/70 via-wood/60 to-wood" aria-hidden />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse 75% 65% at 50% 55%, rgba(24,12,6,0.72), transparent 78%)" }} aria-hidden />
      <div className="lattice absolute inset-0 opacity-[0.06]" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-14 pt-28 text-center sm:px-6 sm:pb-16 sm:pt-32">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          {/* <Assistant belowSearch={<UserStories dark />} /> */}
          <UserStories />
        </motion.div>
      </div>
    </section>
  );
}
