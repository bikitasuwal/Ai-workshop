"use client";

/**
 * Explore360: look around a place with drag / swipe / pinch / +− zoom / fullscreen / gyroscope (Photo Sphere
 * Viewer).
 *
 * HONESTY NOTE: this project has no true 360° (equirectangular, 2:1) capture yet, only ordinary photographs.
 * So the photograph is placed on the sphere at an ESTIMATED field of view (`hfov` in lib/museum.ts) and you can
 * look around inside it: a partial panorama, labelled as such on screen. The moment a real equirectangular JPG
 * is available, set `equirect: true` in the config and the same viewer becomes a full 360° view.
 */

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Compass } from "lucide-react";
import "@photo-sphere-viewer/core/index.css";
import type { Viewer } from "@photo-sphere-viewer/core";
import type { MuseumConfig, MuseumText } from "@/lib/museum";
import AskNudge from "@/components/chat/AskNudge";
import { useLanguage } from "@/i18n/LanguageContext";

type Pano = MuseumConfig["pano"];

/** The photograph sits centred on the sphere and spans `hfov` degrees across. */
function panoData(p: Pano) {
  const fullWidth = Math.round((p.width * 360) / p.hfov);
  const fullHeight = Math.round(fullWidth / 2);
  return {
    isEquirectangular: true as const,
    fullWidth,
    fullHeight,
    croppedWidth: p.width,
    croppedHeight: p.height,
    croppedX: Math.round((fullWidth - p.width) / 2),
    croppedY: Math.round((fullHeight - p.height) / 2),
  };
}

export default function Explore360({ pano, title, caption, text }: { pano: Pano; title: string; caption: string; text: MuseumText }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(false);
  const [error, setError] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);

  useEffect(() => {
    if (!active || !box.current) return;
    let cancelled = false;
    (async () => {
      try {
        const [{ Viewer }, { GyroscopePlugin }] = await Promise.all([
          import("@photo-sphere-viewer/core"),
          import("@photo-sphere-viewer/gyroscope-plugin"),
        ]);
        if (cancelled || !box.current) return;
        const v = new Viewer({
          container: box.current,
          panorama: pano.src,
          panoData: panoData(pano),
          defaultYaw: 0,
          defaultPitch: 0,
          defaultZoomLvl: 0,
          maxFov: Math.round(pano.hfov * 0.62),
          minFov: 20,
          mousewheelCtrlKey: true, // normal page scrolling stays; ctrl + wheel zooms
          touchmoveTwoFingers: false,
          loadingTxt: text.loading,
          navbar: ["zoom", "gyroscope", "fullscreen"],
          plugins: [GyroscopePlugin],
        });
        viewer.current = v;
      } catch (e) {
        console.error("360 explorer failed to start", e);
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
      viewer.current?.destroy();
      viewer.current = null;
    };
    // created once when the visitor asks for it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <section id="explore" className="relative overflow-hidden bg-gradient-to-b from-wood to-[#1b100a] px-4 py-10 text-cream sm:px-6 lg:px-8 lg:py-14">
      <AskNudge id={`${title}-explore`} text={t("nudge.explore", "Ask about the carving and design you can see")} question={`What are the main architectural features of ${title}?`} context={{ place: pano.src.includes("pyatho") ? "ajima" : "dhara", section: "explore", label: `${title} · ${text.look}` }} className="right-4 top-3 sm:right-8" />
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }} className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl sm:text-4xl">{text.look}</h2>
        </motion.div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-black shadow-2xl sm:aspect-auto sm:h-[calc(100svh-14rem)] sm:max-h-[600px] sm:min-h-[340px]">
          {!active && (
            <>
              <motion.img src={pano.src} alt={caption} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" initial={{ scale: 1.06 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: "easeOut" }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" aria-hidden />
              <button type="button" onClick={() => setActive(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-4" aria-label={`${text.enter}: ${title}`}>
                <motion.span whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }} className="relative grid h-24 w-24 place-items-center rounded-full border border-marigold/70 bg-wood/55 text-marigold backdrop-blur">
                  <span className="absolute inset-0 animate-ping rounded-full border border-marigold/40 [animation-duration:2.6s]" aria-hidden />
                  <Compass className="h-10 w-10" strokeWidth={1.4} />
                </motion.span>
                <span className="font-display text-xl sm:text-2xl">{text.enter}</span>
              </button>
            </>
          )}

          <div ref={box} className={`absolute inset-0 ${active ? "" : "pointer-events-none opacity-0"}`} />

          {error && <p role="alert" className="absolute inset-x-4 bottom-4 rounded-xl bg-cream p-3 text-sm text-brick-deep">The viewer could not start on this device.</p>}

        </div>

        <p className="mt-3 text-xs text-cream/50">{text.partial}</p>
      </div>
    </section>
  );
}
