"use client";

/**
 * components/discover/CategoryCards.tsx: the three big doors into the site: Food, Heritage, Festivals.
 * Heritage is the widest card (it is the core content).
 *
 * Interaction (same on all three cards):
 *  - mouse: the card lifts and tilts in 3D toward the pointer, the photo zooms and drifts, a gold glow follows
 *    the cursor, a brick gradient fades in, the shadow shifts with the tilt and an "Explore Now" button rises in.
 *  - touch (no hover): no tilt. The card in the middle of the screen is "active" (lift, zoom, gradient) and the
 *    button is always visible; pressing a card squeezes it slightly.
 *  - keyboard focus gets the same active look plus a visible focus ring.
 * Everything uses springs. With "reduce motion" on, tilt and zoom are switched off.
 */

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useLanguage } from "@/i18n/LanguageContext";

const subscribeHover = (cb: () => void) => {
  const mq = window.matchMedia("(hover: none), (pointer: coarse)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** true on phones and tablets with no hover (touch-first devices) */
const useTouchOnly = () => useSyncExternalStore(subscribeHover, () => window.matchMedia("(hover: none), (pointer: coarse)").matches, () => false);

const SPRING = { stiffness: 170, damping: 17, mass: 0.6 };

type Cat = { href: string; title: string; sub: string; image: string; span: string; pos: string };

function Card({ c, index, explore }: { c: Cat; index: number; explore: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const touchOnly = useTouchOnly();
  const centered = useInView(ref, { margin: "-30% 0px -30% 0px" });

  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [pressed, setPressed] = useState(false);
  const active = touchOnly ? centered || pressed : hover || focus;

  // pointer position inside the card, 0..1
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const tilt = reduce || touchOnly ? 0 : 7;
  const rotateX = useSpring(useTransform(my, [0, 1], [tilt, -tilt]), SPRING);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-tilt, tilt]), SPRING);
  const driftX = useSpring(useTransform(mx, [0, 1], [reduce ? 0 : 12, reduce ? 0 : -12]), SPRING);
  const driftY = useSpring(useTransform(my, [0, 1], [reduce ? 0 : 12, reduce ? 0 : -12]), SPRING);
  // the shadow slides away from the light, so it follows the tilt
  const shadowX = useTransform(mx, [0, 1], [26, -26]);
  const shadowY = useTransform(my, [0, 1], [46, 30]);
  const shadow = useMotionTemplate`${shadowX}px ${shadowY}px 60px -18px rgba(59,36,22,0.55)`;
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, rgba(232,163,23,0.38), transparent 62%)`;

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const leave = () => {
    setHover(false);
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      className={c.span}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
    >
      <motion.div
        className="h-full rounded-[2rem]"
        style={{ rotateX, rotateY, boxShadow: shadow, transformStyle: "preserve-3d" }}
        animate={{ scale: pressed ? 0.98 : active ? 1.035 : 1, y: active && !pressed ? -10 : 0 }}
        transition={{ type: "spring", ...SPRING }}
      >
        <Link
          ref={ref}
          href={c.href}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerMove={move}
          onPointerLeave={leave}
          onPointerDown={(e) => e.pointerType !== "mouse" && setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerCancel={() => setPressed(false)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="group relative block h-[24rem] overflow-hidden rounded-[2rem] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold md:h-[27rem]"
        >
          <motion.img
            src={c.image}
            alt=""
            loading="lazy"
            className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] max-w-none object-cover"
            style={{ x: driftX, y: driftY, objectPosition: c.pos }}
            animate={{ scale: active && !reduce ? 1.12 : 1 }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
          />
          {/* resting gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-wood via-wood/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-wood/90 to-transparent" />
          {/* animated gradient: warm brick wash that fades in, plus a gold glow that follows the cursor */}
          <motion.div className="absolute inset-0 bg-gradient-to-t from-brick/85 via-brick/25 to-transparent" animate={{ opacity: active ? 1 : 0 }} transition={{ duration: 0.5 }} />
          {!touchOnly && <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glow }} animate={{ opacity: hover ? 1 : 0 }} transition={{ duration: 0.4 }} />}

          <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
            {/* every title block is two lines tall and bottom-aligned, so the descriptions start at the same height on all three cards */}
            <h3 className="font-display flex min-h-[3.4rem] items-end text-2xl leading-[1.15]">{c.title}</h3>
            <span className="mt-3 block h-px w-10 bg-marigold" aria-hidden />
            <p className="mt-3 line-clamp-2 min-h-[2.8rem] text-[15px] leading-snug text-cream/90">{c.sub}</p>
            <motion.span
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-marigold px-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-wood shadow-lg"
              animate={{ opacity: touchOnly || active ? 1 : 0, y: touchOnly || active ? 0 : 16, scale: active ? 1 : 0.96 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              {explore} <span aria-hidden>→</span>
            </motion.span>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function CategoryCards() {
  const { t } = useLanguage();
  const cats: Cat[] = [
    { href: "/food", title: t("home.cards.foodTitle", "Foods & Restaurants"), sub: t("home.cards.foodSub", "Where to eat near the heritage places, with maps and directions."), image: "/images/culture/community.jpg", span: "md:col-span-1", pos: "50% 45%" },
    { href: "/places", title: t("home.cards.heritageTitle", "Heritage Sites"), sub: t("home.cards.heritageSub", "The heritage places of Ward 16, Balaju, with their stories, photographs and maps."), image: "/images/22-dhara/hero.jpg", span: "md:col-span-2", pos: "50% 40%" },
    { href: "/dhara#festivals", title: t("home.cards.festivalTitle", "Festivals & Events"), sub: t("home.cards.festivalSub", "Local festivals, recorded dates and venues."), image: "/images/culture/festivals.jpg", span: "md:col-span-1", pos: "50% 22%" },
  ];
  const explore = t("home.cards.explore", "Explore Now");

  return (
    <div className="grid gap-5 md:grid-cols-4 md:gap-7">
      {cats.map((c, i) => (
        <Card key={c.href} c={c} index={i} explore={explore} />
      ))}
    </div>
  );
}
