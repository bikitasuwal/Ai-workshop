"use client";

/** components/discover/CategoryCards.tsx: the three big doors into the site: Food, Heritage, Festivals. */

import Link from "next/link";
import { motion } from "motion/react";

const CATS = [
  { href: "/food", title: "Foods & Restaurants", sub: "Where to eat near the sights: dishes to try, live maps and directions.", image: "/images/culture/community.jpg", icon: "🍲", cta: "Find food" },
  { href: "/places", title: "Heritage Sites", sub: "The heritage places of Ward 16, Balaju, with their stories, photographs and maps.", image: "/images/22-dhara/hero.jpg", icon: "🛕", cta: "Discover sites" },
  { href: "/festival", title: "Festivals & Events", sub: "Local festivals, recorded dates, venues and how to get there.", image: "/images/culture/festivals.jpg", icon: "🪔", cta: "See festivals" },
];

export default function CategoryCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {CATS.map((c, i) => (
        <motion.div key={c.href} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.08, duration: 0.6 }}>
          <Link href={c.href} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lg transition hover:-translate-y-1 hover:shadow-2xl md:aspect-[3/4]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-wood via-wood/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream/90 text-2xl shadow" aria-hidden>{c.icon}</span>
              <h3 className="font-display mt-4 text-2xl leading-tight">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">{c.sub}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-marigold">
                {c.cta} <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
