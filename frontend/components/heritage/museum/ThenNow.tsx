"use client";

/**
 * ThenNow (the page's opening): a before-and-after comparison slider, with nothing on it but the photographs,
 * the THEN / NOW labels and a play / pause button in the bottom corner.
 * The historical photograph (THEN) and the present-day photograph (NOW) lie on top of each other, split by a
 * vertical divider that glides from one end to the other and back. The visitor can grab it (or press anywhere)
 * and drag, use the arrow keys, or pause it; after letting go it rests a moment, then drifts on again unless paused.
 * Photographs come from lib/heritageDetailData.ts; none are invented.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type AnimationPlaybackControls } from "motion/react";
import { ChevronsLeftRight, Pause, Play } from "lucide-react";
import type { ComparisonData } from "@/lib/heritageDetailData";
import type { MuseumText } from "@/lib/museum";

const MIN = 0; // the divider travels the full width, end to end
const MAX = 100;
const CENTRE = (MIN + MAX) / 2;
const AMP = (MAX - MIN) / 2;
const CYCLE_S = 18; // one full sweep there and back
const REST_MS = 2800; // pause after the visitor lets go

const clamp = (v: number) => Math.min(MAX, Math.max(MIN, v));

export default function ThenNow({ data, title, isNepali, text }: { data: ComparisonData; title: string; isNepali: boolean; text: MuseumText }) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();

  const [playing, setPlaying] = useState(!reduce); // the visitor's own play / pause choice
  const [holding, setHolding] = useState(false); // finger or mouse is on the slider, or just left it
  const [dragging, setDragging] = useState(false);
  const [pct, setPct] = useState(CENTRE); // whole-percent position, for screen readers
  const rest = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glide = useRef<AnimationPlaybackControls | null>(null);

  const pos = useMotionValue(CENTRE); // divider position, % from the left. Left of it: THEN. Right of it: NOW.
  const clip = useTransform(pos, (p) => `inset(0 ${100 - p}% 0 0)`);
  const left = useTransform(pos, (p) => `${p}%`);
  const thenLabel = useTransform(pos, [MIN, 16], [0, 1]);
  const nowLabel = useTransform(pos, [84, MAX], [1, 0]);
  useMotionValueEvent(pos, "change", (p) => setPct(Math.round(p)));

  const auto = playing && inView && !holding && !dragging;

  // the sweep: a sine wave, started from wherever the divider currently is
  useEffect(() => {
    if (!auto) return;
    let phase = Math.asin(Math.min(1, Math.max(-1, (pos.get() - CENTRE) / AMP)));
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      phase += ((now - last) / 1000) * ((2 * Math.PI) / CYCLE_S);
      last = now;
      pos.set(CENTRE + AMP * Math.sin(phase));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto, pos]);

  useEffect(() => () => { if (rest.current) clearTimeout(rest.current); }, []);

  const toX = useCallback((clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    if (!r) return CENTRE;
    return clamp(((clientX - r.left) / r.width) * 100);
  }, []);

  const glideTo = (target: number) => {
    glide.current?.stop();
    glide.current = animate(pos, clamp(target), { type: "spring", stiffness: 160, damping: 22 });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    track.current?.setPointerCapture(e.pointerId);
    if (rest.current) clearTimeout(rest.current);
    setDragging(true);
    setHolding(true);
    glideTo(toX(e.clientX)); // jumps smoothly to where you pressed, then follows the pointer
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    glide.current?.stop();
    pos.set(toX(e.clientX));
  };
  const release = () => {
    if (!dragging) return;
    setDragging(false);
    rest.current = setTimeout(() => setHolding(false), REST_MS);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 15 : 5;
    let t: number | null = null;
    if (e.key === "ArrowLeft") t = pos.get() - step;
    else if (e.key === "ArrowRight") t = pos.get() + step;
    else if (e.key === "Home") t = MIN;
    else if (e.key === "End") t = MAX;
    if (t === null) return;
    e.preventDefault();
    setHolding(true);
    if (rest.current) clearTimeout(rest.current);
    rest.current = setTimeout(() => setHolding(false), REST_MS);
    glideTo(t);
  };

  const L = (o: { en: string; ne: string }) => (isNepali ? o.ne : o.en);
  const before = data.before;
  const after = data.after;

  return (
    <section ref={ref} id="then-now" aria-label={`${title}: ${text.thenNow}`} className="relative h-[88svh] min-h-[540px] max-h-[820px] select-none overflow-hidden bg-black text-cream">
      <h1 className="sr-only">{title}</h1>

      {/* the interactive area: NOW underneath, THEN on top, clipped by the divider */}
      <div
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        className={`absolute inset-0 touch-pan-y ${dragging ? "cursor-grabbing" : "cursor-ew-resize"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after.src} alt={L(after.caption)} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={before.src} alt={L(before.caption)} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        </motion.div>

        {/* the divider */}
        <motion.div style={{ left }} className="pointer-events-none absolute inset-y-0 z-10 w-0">
          <span className="absolute inset-y-0 -left-px w-[2px] bg-cream shadow-[0_0_18px_rgba(0,0,0,0.6)]" aria-hidden />
          <div
            role="slider"
            tabIndex={0}
            aria-label={text.compare}
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-valuetext={`${text.then} ${pct}% · ${text.now} ${100 - pct}%`}
            onKeyDown={onKey}
            className="pointer-events-auto absolute left-0 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-cream bg-wood/70 text-cream shadow-2xl backdrop-blur transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold active:scale-95"
          >
            <ChevronsLeftRight className="h-6 w-6" />
          </div>
        </motion.div>
      </div>

      {/* THEN / NOW labels: each fades out as the divider reaches its edge */}
      <motion.p style={{ opacity: thenLabel }} className="pointer-events-none absolute left-4 top-20 z-20 rounded-full bg-black/55 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.25em] text-marigold backdrop-blur sm:left-8">
        {text.then}
      </motion.p>
      <motion.p style={{ opacity: nowLabel }} className="pointer-events-none absolute right-4 top-20 z-20 rounded-full bg-marigold px-4 py-1.5 text-sm font-bold uppercase tracking-[0.25em] text-wood sm:right-8">
        {text.now}
      </motion.p>

      {/* play / pause, bottom corner */}
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-pressed={!playing}
        aria-label={playing ? text.pause : text.play}
        className="absolute bottom-5 right-4 z-20 grid h-12 w-12 place-items-center rounded-full border border-cream/40 bg-black/50 text-cream backdrop-blur transition hover:bg-cream hover:text-wood active:scale-90 sm:bottom-6 sm:right-8"
      >
        {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
      </button>
    </section>
  );
}
