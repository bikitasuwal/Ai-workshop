"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import data from "@/lib/museum/museum-data.json";
import Gallery from "@/components/museum/Gallery";
import MuseumErrorBoundary from "@/components/museum/MuseumErrorBoundary";
import { MUSEUM_COMPACT_QUERY, REDUCED_MOTION_QUERY, useMediaQuery } from "@/lib/museum/breakpoints";
import { useWebGL } from "@/lib/museum/webgl";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXHIBIT_START_POSE, type ExhibitInput, type WorldPose } from "@/lib/museum/museum-world";
import type { Locale } from "@/lib/museum/types";
import { alegreya, alegreyaSans, inter, jetbrains, mukta, playfair } from "./fonts";
import "./museum.css";

// The 3D layer (Three.js) is code-split away from the initial bundle.
const MuseumCanvas = dynamic(() => import("@/components/museum/MuseumCanvas"), { ssr: false, loading: () => null });

/**
 * The Ward No. 16 online museum as a standalone page (ported from the HOC project's home page):
 * an entrance hall with the ward map and logo, signboards for the two wings of sites, then a
 * wing per heritage site. Read About plaques link to each site's existing page.
 */
export default function MuseumExperience() {
  const { language } = useLanguage();
  const lang = language as Locale;
  const exhibit = data[lang];
  const exhibitInput = {
    ...exhibit.exhibit,
    ...(exhibit.exhibit.readAbout ? { readAbout: { ...exhibit.exhibit.readAbout, aboutHref: "/about" } } : {}),
  } as ExhibitInput;

  const stageRef = useRef<HTMLDivElement>(null);
  const poseRef = useRef<WorldPose>({ ...EXHIBIT_START_POSE });
  const webgl = useWebGL();
  const compact = useMediaQuery(MUSEUM_COMPACT_QUERY);
  const reduced = useMediaQuery(REDUCED_MOTION_QUERY);
  const [started, setStarted] = useState(false);
  const [introGone, setIntroGone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const useCanvas = webgl && !failed;
  const phase = started ? "explore" : "intro";

  const fail = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);
  const onReady = useCallback(() => setReady(true), []);

  function start() {
    setStarted(true);
    stageRef.current?.focus({ preventScroll: true });
    window.setTimeout(() => setIntroGone(true), reduced ? 0 : 700);
  }

  const fontVars = `${mukta.variable} ${inter.variable} ${playfair.variable} ${jetbrains.variable} ${alegreya.variable} ${alegreyaSans.variable}`;

  return (
    <div className={`museum-fonts ${fontVars} gallery-page museum-shell is-home${started && !useCanvas ? " is-fallback" : ""}`}>
      <div ref={stageRef} tabIndex={-1} className="museum-stage">
        {useCanvas ? (
          <MuseumErrorBoundary onError={fail}>
            <MuseumCanvas
              key={lang}
              photos={exhibit.photos}
              sites={exhibit.sites}
              filter="all"
              lang={lang}
              enabled
              reducedMotion={reduced}
              activeIndex={activeIndex}
              compact={compact}
              labels={{
                help: exhibit.galleryLabels.museumHelp,
                forward: exhibit.galleryLabels.museumForward,
                back: exhibit.galleryLabels.museumBack,
                left: exhibit.galleryLabels.museumTurnLeft,
                right: exhibit.galleryLabels.museumTurnRight,
                close: exhibit.galleryLabels.lightbox.Close,
                videoPlay: exhibit.galleryLabels.videoPlay,
                videoPause: exhibit.galleryLabels.videoPause,
                narration: {
                  listen: exhibit.galleryLabels.narrationListen,
                  pause: exhibit.galleryLabels.narrationPause,
                  label: exhibit.galleryLabels.narrationLabel,
                  pauseLabel: exhibit.galleryLabels.narrationPauseLabel,
                  progress: exhibit.galleryLabels.narrationProgress,
                },
                previous: exhibit.galleryLabels.lightbox.Previous,
                next: exhibit.galleryLabels.lightbox.Next,
                hint: exhibit.labels.hint,
                aboutWard: exhibit.labels.aboutWard,
                readMore: exhibit.labels.readMore,
              }}
              credit={exhibit.credit}
              poseRef={poseRef}
              focusNonce={0}
              onReady={onReady}
              onActiveIndex={setActiveIndex}
              onFail={fail}
              exhibit={exhibitInput}
              phase={phase}
            />
          </MuseumErrorBoundary>
        ) : (
          <div className="museum-poster" aria-hidden="true" />
        )}
        {useCanvas && !ready && (
          <div className="museum-loading" aria-hidden="true">
            <span className="museum-loading-mark" />
          </div>
        )}
      </div>

      {/* Exit: a small pill, top right, back to the homepage. */}
      <Link href="/" className="museum-exit" aria-label={exhibit.labels.exit}>
        {exhibit.labels.exit}
      </Link>

      <main id="main-content" tabIndex={-1} className="museum-main-home">
        {/* The title stays in the page (for screen readers) after the intro has faded away. */}
        <div className={`museum-intro${started ? " is-leaving" : ""}${introGone ? " is-gone" : ""}`}>
          <h1 className="museum-title">{exhibit.labels.title}</h1>
          {!introGone && (
            <button type="button" className="museum-start" disabled={started} onClick={start}>
              {exhibit.labels.start}
            </button>
          )}
        </div>
        {started && !useCanvas && (
          <div className="museum-fallback">
            <Gallery lang={lang} photos={exhibit.photos} sites={exhibit.sites} credit={exhibit.credit} year={exhibit.year} labels={exhibit.galleryLabels} />
          </div>
        )}
      </main>
    </div>
  );
}
