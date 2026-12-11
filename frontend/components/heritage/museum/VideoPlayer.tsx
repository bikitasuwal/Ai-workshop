"use client";

/**
 * VideoPlayer: a short film with its own controls: play/pause, seek, mute + volume, fullscreen, captions.
 * It never autoplays and never starts with sound: the visitor presses play. Captions: the button is live only when
 * caption tracks (.vtt) are supplied via `tracks`; none exist for the current clips, so it shows as unavailable
 * rather than pretending.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Captions, Maximize, Minimize, Pause, Play, Volume1, Volume2, VolumeX } from "lucide-react";
import type { MuseumText } from "@/lib/museum";

export type CaptionTrack = { src: string; srcLang: string; label: string };

const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

export default function VideoPlayer({
  src,
  poster,
  width = 1280,
  height = 720,
  fit = "cover",
  title,
  caption,
  tracks = [],
  text,
}: {
  src: string;
  poster?: string;
  width?: number;
  height?: number;
  fit?: "cover" | "contain";
  title: string;
  caption: string;
  tracks?: CaptionTrack[];
  text: MuseumText;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [fs, setFs] = useState(false);
  const [cc, setCc] = useState(false);
  const [chrome, setChrome] = useState(true);

  const toggle = useCallback(() => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  const wake = useCallback(() => {
    setChrome(true);
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(() => { if (video.current && !video.current.paused) setChrome(false); }, 2600);
  }, []);

  useEffect(() => () => { if (idle.current) clearTimeout(idle.current); }, []);
  useEffect(() => {
    const on = () => setFs(document.fullscreenElement === box.current);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  const setVol = (x: number) => {
    const v = video.current;
    if (!v) return;
    v.volume = x;
    v.muted = x === 0;
    setVolume(x);
    setMuted(x === 0);
  };
  const toggleMute = () => {
    const v = video.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    if (!next && v.volume === 0) setVol(0.6);
    setMuted(next);
  };
  const toggleFs = () => {
    const el = box.current;
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else v?.webkitEnterFullscreen?.(); // iPhone Safari
  };
  const toggleCc = () => {
    const v = video.current;
    if (!v || !tracks.length) return;
    const next = !cc;
    for (const tr of Array.from(v.textTracks)) tr.mode = next ? "showing" : "hidden";
    setCc(next);
  };

  const VolIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const btn = "grid h-10 w-10 place-items-center rounded-full text-cream transition hover:bg-cream/15 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <div
      ref={box}
      tabIndex={0}
      onMouseMove={wake}
      onTouchStart={wake}
      onKeyDown={(e) => { if (e.key === " " && e.target === box.current) { e.preventDefault(); toggle(); } }}
      className="group relative mx-auto aspect-video max-h-[68svh] w-full overflow-hidden rounded-3xl bg-black shadow-2xl outline-none focus-visible:ring-4 focus-visible:ring-marigold"
      role="region"
      aria-label={title}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        width={width}
        height={height}
        preload="metadata"
        playsInline
        crossOrigin={tracks.length ? "anonymous" : undefined}
        className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
        onClick={toggle}
        onPlay={() => { setPlaying(true); wake(); }}
        onPause={() => { setPlaying(false); setChrome(true); }}
        onEnded={() => { setPlaying(false); setChrome(true); }}
        onLoadedMetadata={(e) => { setDuration(e.currentTarget.duration); e.currentTarget.volume = 0.8; }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onVolumeChange={(e) => { setMuted(e.currentTarget.muted); setVolume(e.currentTarget.volume); }}
      >
        {tracks.map((t) => <track key={t.src} kind="captions" src={t.src} srcLang={t.srcLang} label={t.label} />)}
      </video>

      {/* big play button until the film has started */}
      <AnimatePresence>
        {!playing && (
          <motion.button
            type="button"
            onClick={toggle}
            aria-label={text.playVideo}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-marigold text-wood shadow-2xl hover:scale-105 sm:h-24 sm:w-24"
          >
            <Play className="ml-1 h-9 w-9 fill-current" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* title strip (when paused) */}
      <AnimatePresence>
        {!playing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-5 text-cream sm:p-7">
            <p className="font-display text-xl sm:text-2xl">{title}</p>
            <p className="mt-1 text-xs text-cream/70 sm:text-sm">{caption}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* control bar */}
      <motion.div animate={{ opacity: chrome ? 1 : 0, y: chrome ? 0 : 14 }} transition={{ duration: 0.3 }} className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-10 sm:px-5" style={{ pointerEvents: chrome ? "auto" : "none" }}>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={time}
          onChange={(e) => { if (video.current) video.current.currentTime = Number(e.target.value); setTime(Number(e.target.value)); }}
          aria-label={text.seek}
          className="video-range mb-1 h-1.5 w-full cursor-pointer"
          style={{ ["--p" as string]: `${duration ? (time / duration) * 100 : 0}%` }}
        />
        <div className="flex items-center gap-1 text-cream">
          <button type="button" onClick={toggle} aria-label={playing ? text.pauseVideo : text.playVideo} className={btn}>
            {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
          </button>
          <button type="button" onClick={toggleMute} aria-label={muted ? text.unmute : text.mute} className={btn}>
            <VolIcon className="h-5 w-5" />
          </button>
          <input type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume} onChange={(e) => setVol(Number(e.target.value))} aria-label={text.volume} className="video-range hidden h-1.5 w-20 cursor-pointer sm:block" style={{ ["--p" as string]: `${(muted ? 0 : volume) * 100}%` }} />
          <span className="ml-2 text-xs tabular-nums text-cream/80">{fmt(time)} / {fmt(duration)}</span>
          <span className="ml-auto" />
          <button type="button" onClick={toggleCc} disabled={!tracks.length} aria-pressed={cc} aria-label={tracks.length ? text.captions : text.noCaptions} title={tracks.length ? text.captions : text.noCaptions} className={`${btn} ${cc ? "text-marigold" : ""}`}>
            <Captions className="h-5 w-5" />
          </button>
          <button type="button" onClick={toggleFs} aria-label={fs ? text.exitFullscreen : text.fullscreen} className={btn}>
            {fs ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
