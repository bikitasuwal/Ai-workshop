"use client";

/**
 * components/discover/HeroHeritageCards.tsx: Netflix-inspired Ward 16 heritage showcase matching the lofi layout:
 *   - Six equal-sized heritage location cards with hover pop/scale animation and bottom-right video play buttons
 *   - Native <dialog> modal video player supporting Ward 16 overview + all 6 heritage videos.
 */

import { useCallback, useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent, type TransitionEvent as ReactTransitionEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import VideoPlayer from "@/components/heritage/museum/VideoPlayer";
import { MUSEUM_TEXT } from "@/lib/museum";

type Bi = { en: string; ne: string };

export type HeroVideoItem = {
  id: string;
  label: Bi;
  video: {
    src: string;
    poster?: string;
    width: number;
    height: number;
    fit: "cover" | "contain";
    title: Bi;
    caption: Bi;
  };
};

type HeroHeritageSite = HeroVideoItem & {
  href: string;
  image: string;
  blurb: Bi;
};

export const WARD_VIDEO: HeroVideoItem = {
  id: "ward-16",
  label: { en: "Ward 16", ne: "वडा १६" },
  video: {
    src: "/videos/kathmandu-ward-16.mp4",
    width: 478,
    height: 850,
    fit: "contain",
    title: { en: "Kathmandu Ward 16 Heritage", ne: "काठमाडौँ वडा नं. १६ सम्पदा" },
    caption: {
      en: "A visual journey through the living heritage of Ward 16, Balaju.",
      ne: "बालाजु वडा नं. १६ को जीवन्त सम्पदाको दृश्य यात्रा।",
    },
  },
};

const FEATURED_SITE: HeroHeritageSite = {
  id: "dhara",
  href: "/dhara",
  image: "/images/22-dhara/hero.jpg",
  label: { en: "22 Dhara (Baisdhara)", ne: "२२ धारा (बैसधारा)" },
  blurb: {
    en: "Twenty-two carved stone water spouts beside the Nagarjun forest — a living centre of bathing, blessing and annual festival.",
    ne: "नागार्जुन वन छेउमा रहेका २२ वटा ढुङ्गेधारा — स्नान, आस्था र वार्षिक पर्वको जीवन्त स्थल।",
  },
  video: {
    src: "/videos/22dhara.mp4",
    poster: "/images/22-dhara/hero.jpg",
    width: 848,
    height: 478,
    fit: "cover",
    title: { en: "22 Dhara (Baisdhara)", ne: "२२ धारा (बैसधारा)" },
    caption: {
      en: "The spouts in motion at Balaju Baisdhara.",
      ne: "बालाजु बाइसधाराका चलायमान धाराहरू।",
    },
  },
};

const GRID_SITES: HeroHeritageSite[] = [
  {
    id: "ajima",
    href: "/ajima",
    image: "/images/pyatho-ajima/hero.jpg",
    label: { en: "Sitala Mai · Pyatho Ajima", ne: "शीतलामाई · प्याठो अजिमा" },
    blurb: {
      en: "Protective mother-goddess shrine in Baisdhara",
      ne: "बाइसधारास्थित संरक्षक मातृदेवीको मन्दिर",
    },
    video: {
      src: "/videos/ajima.mp4",
      poster: "/images/pyatho-ajima/hero.jpg",
      width: 848,
      height: 476,
      fit: "cover",
      title: { en: "Pyatho Ajima (Sitala Mai)", ne: "प्याठो अजिमा (शीतलामाई)" },
      caption: {
        en: "A short clip from the Pyatho Ajima shrine.",
        ne: "प्याठो अजिमा मन्दिरको छोटो भिडियो।",
      },
    },
  },
  {
    id: "nanak-mantha",
    href: "/nanak-mantha",
    image: "/images/nanak-math/album-cover.jpg.jpg",
    label: { en: "Nanak Mantha", ne: "नानक मन्था" },
    blurb: {
      en: "Living Bhu-Samadhi beside the Bishnumati",
      ne: "विष्णुमती किनारको प्राचीन उदासीन मठ",
    },
    video: {
      src: "/videos/nanak-mantha.mp4",
      width: 848,
      height: 478,
      fit: "cover",
      title: { en: "Nanak Mantha", ne: "नानक मन्था" },
      caption: {
        en: "A short video from Prachin Udashin Nanak Matha.",
        ne: "प्राचीन उदासीन नानक मठको छोटो भिडियो।",
      },
    },
  },
  {
    id: "mhepi-ajima",
    href: "/mhepi-ajima",
    image: "/images/mhepi-ajima/album-cover.jpg.jpg",
    label: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" },
    blurb: {
      en: "Northern Ashtamatrika seat on Mhepi hill",
      ne: "म्हेपी थुम्कोमा रहेको अष्टमातृका पीठ",
    },
    video: {
      src: "/videos/mhepi-ajima.mp4",
      width: 848,
      height: 478,
      fit: "cover",
      title: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" },
      caption: {
        en: "A short video from Mhepi Ajima in Naya Bazar.",
        ne: "नयाँ बजारस्थित म्हेपी अजिमाको छोटो भिडियो।",
      },
    },
  },
  {
    id: "siddhi-ganesh",
    href: "/siddhi-ganesh",
    image: "/images/siddhi-ganesh/Siddhi%20Ganesh%201.jpeg",
    label: { en: "Siddhi Ganesh", ne: "सिद्धि गणेश" },
    blurb: {
      en: "Historic Ganesh temple in Sallaghari",
      ne: "सल्लाघारीस्थित ऐतिहासिक गणेश मन्दिर",
    },
    video: {
      src: "/videos/siddhi-ganesh.mp4",
      width: 464,
      height: 832,
      fit: "contain",
      title: { en: "Siddhi Ganesh Temple", ne: "सिद्धि गणेश मन्दिर" },
      caption: {
        en: "A short video from Siddhi Ganesh Temple in Balaju.",
        ne: "बालाजुस्थित सिद्धि गणेश मन्दिरको छोटो भिडियो।",
      },
    },
  },
  {
    id: "koncha-dyo",
    href: "/koncha-dyo",
    image: "/images/koncha-dyo/Koncha%20Dyo1.jpeg",
    label: { en: "Koncha Dyo", ne: "कोँचा द्यो" },
    blurb: {
      en: "Gagro-shaped shrine of prosperity",
      ne: "गाग्रो स्वरूपको परम्परागत मन्दिर",
    },
    video: {
      src: "/videos/koncha-dyo.mp4",
      width: 464,
      height: 832,
      fit: "contain",
      title: { en: "Koncha Dyo", ne: "कोँचा द्यो" },
      caption: {
        en: "A short video from Koncha Dyo in Ward 16.",
        ne: "वडा नं. १६ स्थित कोँचा द्योको छोटो भिडियो।",
      },
    },
  },
];

const HERITAGE_SITES = [FEATURED_SITE, ...GRID_SITES];
const ALL_VIDEOS: HeroVideoItem[] = [WARD_VIDEO, ...HERITAGE_SITES];
const INITIAL_CAROUSEL_INDEX = 1;
const AUTO_ADVANCE_MS = 8000;
const SLIDE_DURATION_MS = 1300;

export default function HeroHeritageCards({
  selectedId,
  onSelectId,
}: {
  selectedId: string | null;
  onSelectId: (id: string | null) => void;
}) {
  const { isNepali } = useLanguage();
  const lang = isNepali ? "ne" : "en";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [carouselIndex, setCarouselIndex] = useState(INITIAL_CAROUSEL_INDEX);
  const [cardStep, setCardStep] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(false);

  const activeItem = selectedId ? ALL_VIDEOS.find((item) => item.id === selectedId) ?? WARD_VIDEO : null;

  const openVideo = useCallback((id: string) => {
    onSelectId(id);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, [onSelectId]);

  const closeModal = useCallback(() => {
    onSelectId(null);
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, [onSelectId]);

  const measureCardStep = useCallback(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const viewportWidth = viewport.getBoundingClientRect().width;
    const visibleCards = window.innerWidth < 640 ? 2 : 3;
    const width = Math.max(0, (viewportWidth - gap * (visibleCards - 1)) / visibleCards);
    setCardWidth(width);
    setCardStep(width + gap);
  }, []);

  useEffect(() => {
    measureCardStep();
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measureCardStep);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [measureCardStep]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCarouselIndex((index) => index + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (transitionEnabled) return;
    const frame = window.requestAnimationFrame(() => setTransitionEnabled(true));
    return () => window.cancelAnimationFrame(frame);
  }, [transitionEnabled]);

  const moveCarousel = (direction: -1 | 1) => {
    setCarouselIndex((index) => index + direction);
  };

  const handleCarouselTransitionEnd = (event: ReactTransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;

    if (carouselIndex === HERITAGE_SITES.length + 1) {
      setTransitionEnabled(false);
      setCarouselIndex(INITIAL_CAROUSEL_INDEX);
    } else if (carouselIndex === 0) {
      setTransitionEnabled(false);
      setCarouselIndex(HERITAGE_SITES.length);
    }
  };

  const pointerStartX = useRef<number | null>(null);

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const startX = pointerStartX.current;
    pointerStartX.current = null;
    if (startX === null) return;
    const delta = event.clientX - startX;
    if (delta <= -50) moveCarousel(1);
    else if (delta >= 50) moveCarousel(-1);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedId) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedId]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const playButtonCls =
    "grid place-items-center rounded-full border-2 border-cream/85 bg-black/55 text-cream backdrop-blur-sm transition duration-300 hover:scale-110 hover:border-marigold hover:bg-marigold hover:text-wood focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold";

  return (
    <section
      aria-label={isNepali ? "वडा १६ का सम्पदा स्थलहरू" : "Heritage sites of Ward 16"}
      className="mx-auto max-w-7xl text-left"
    >
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-marigold">
          {isNepali ? "वडा १६ का प्रमुख सम्पदाहरू" : "Explore Ward 16 Heritage"}
        </h2>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => moveCarousel(-1)}
            aria-label={isNepali ? "अघिल्लो सम्पदा स्थल" : "Previous heritage sites"}
            className="grid h-9 w-9 place-items-center rounded-full border border-cream/25 bg-black/30 text-cream transition hover:border-marigold hover:text-marigold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => moveCarousel(1)}
            aria-label={isNepali ? "अर्को सम्पदा स्थल" : "Next heritage sites"}
            className="grid h-9 w-9 place-items-center rounded-full border border-cream/25 bg-black/30 text-cream transition hover:border-marigold hover:text-marigold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
          <Link
            href="/places"
            className="relative shrink-0 text-[13px] font-semibold text-cream/80 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:text-marigold"
          >
            {isNepali ? "सबै स्थलहरू" : "All 6 places"} →
          </Link>
        </div>
      </div>

      {/* A single non-wrapping track; clones make the circular endpoints seamless. */}
      <div
        ref={viewportRef}
        role="region"
        aria-roledescription={isNepali ? "क्यारोसेल" : "carousel"}
        aria-label={isNepali ? "वडा १६ का सम्पदा स्थलहरू" : "Explore Ward 16 Heritage locations"}
        className="touch-pan-y overflow-hidden"
        onPointerDown={(event) => { pointerStartX.current = event.clientX; }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStartX.current = null; }}
      >
        <div
          ref={trackRef}
          onTransitionEnd={handleCarouselTransitionEnd}
          className={`flex w-max gap-3.5 sm:gap-4 lg:gap-5 ${cardStep > 0 ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: `translate3d(${-carouselIndex * cardStep}px, 0, 0)`,
            transition: transitionEnabled ? `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : "none",
          }}
        >
          {[HERITAGE_SITES[HERITAGE_SITES.length - 1], ...HERITAGE_SITES, HERITAGE_SITES[0]].map((site, trackIndex) => {
            const isClone = trackIndex === 0 || trackIndex === HERITAGE_SITES.length + 1;
            const key = isClone ? `${site.id}-clone-${trackIndex}` : site.id;
            return (
          <motion.article
            key={key}
            aria-hidden={isClone ? true : undefined}
            inert={isClone ? true : undefined}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + Math.min(trackIndex, HERITAGE_SITES.length) * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.05, y: -8 }}
            whileTap={{ scale: 0.97 }}
            className="group relative aspect-[4/5] shrink-0 overflow-hidden rounded-2xl border border-cream/15 bg-[#190f0a] shadow-xl transition-colors duration-300 hover:z-10 hover:border-marigold/75 hover:shadow-[0_24px_42px_-14px_rgba(232,163,23,0.48)]"
            style={{ width: cardWidth }}
          >
            <Image
              src={site.image}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/10"
              aria-hidden
            />

            <Link
              href={site.href}
              className="absolute inset-0 flex flex-col justify-end p-3.5 pr-12 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold sm:p-4 sm:pr-14"
            >
              <h3 className="font-display text-base leading-snug text-cream sm:text-lg">
                {site.label[lang]}
              </h3>
              <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-cream/75">
                {site.blurb[lang]}
              </p>
            </Link>

            {/* Bottom-right circle video play icon */}
            <button
              type="button"
              onClick={() => openVideo(site.id)}
              aria-label={`${isNepali ? "भिडियो चलाउनुहोस्" : "Play video"}: ${site.label[lang]}`}
              className={`${playButtonCls} absolute bottom-3 right-3 z-10 h-9 w-9 sm:bottom-3.5 sm:right-3.5 sm:h-10 sm:w-10`}
            >
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" aria-hidden />
            </button>
          </motion.article>
            );
          })}
        </div>
      </div>

      {/* Native modal dialog for playing heritage videos */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => onSelectId(null)}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(94vw,54rem)] max-h-[92svh] overflow-y-auto rounded-3xl border border-marigold/25 bg-wood p-4 text-cream shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h1 id={titleId} className="font-display text-xl text-cream sm:text-2xl">
            {activeItem ? activeItem.video.title[lang] : WARD_VIDEO.video.title[lang]}
          </h1>
          <button
            type="button"
            onClick={closeModal}
            aria-label={isNepali ? "भिडियो बन्द गर्नुहोस्" : "Close video"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/20 bg-cream/10 text-cream transition hover:bg-marigold hover:text-wood focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {activeItem && (
          <VideoPlayer
            key={activeItem.id}
            src={activeItem.video.src}
            poster={activeItem.video.poster}
            width={activeItem.video.width}
            height={activeItem.video.height}
            fit={activeItem.video.fit}
            title={activeItem.video.title[lang]}
            caption={activeItem.video.caption[lang]}
            text={MUSEUM_TEXT[lang]}
          />
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {ALL_VIDEOS.map((item) => {
            const active = activeItem?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectId(item.id)}
                className={`min-h-[38px] rounded-full border px-3.5 text-xs font-semibold transition ${
                  active
                    ? "border-marigold bg-marigold text-wood"
                    : "border-cream/20 bg-cream/10 text-cream/85 hover:border-marigold/60 hover:text-cream"
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </div>
      </dialog>
    </section>
  );
}
