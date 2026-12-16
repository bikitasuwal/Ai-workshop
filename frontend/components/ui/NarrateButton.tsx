"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

type Props = {
  /** Omit text to read the visible text inside the page's main content. */
  text?: string;
  className?: string;
};

type PlaybackState = "idle" | "speaking" | "paused";

function toChunks(text: string, max = 220): string[] {
  const sentences = text.replace(/\s+/g, " ").trim().match(/[^.!?।]+[.!?।]*\s*/g) ?? [text];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if ((current + sentence).length > max && current) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function pickVoice(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | undefined {
  const base = lang.split("-")[0].toLowerCase();
  return (
    voices.find((voice) => voice.lang.toLowerCase() === lang.toLowerCase()) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith(base))
  );
}

export default function NarrateButton({ text, className = "" }: Props) {
  const { isNepali } = useLanguage();
  const [playback, setPlayback] = useState<PlaybackState>("idle");
  const [note, setNote] = useState("");
  const supported = useSyncExternalStore(
    () => () => {},
    () => "speechSynthesis" in window,
    () => false,
  );
  const token = useRef(0);
  const previousSettings = useRef({ isNepali, text });

  const stop = useCallback(() => {
    token.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlayback("idle");
  }, []);

  useEffect(() => {
    if (previousSettings.current.isNepali !== isNepali || previousSettings.current.text !== text) {
      previousSettings.current = { isNepali, text };
      stop();
    }
  }, [isNepali, text, stop]);

  useEffect(
    () => () => {
      token.current += 1;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    },
    [],
  );

  const play = () => {
    if (!supported) return;
    const content = text ?? document.getElementById("main-content")?.innerText ?? "";
    const chunks = toChunks(content);
    if (!chunks.length) {
      setNote(isNepali ? "पढ्न मिल्ने पृष्ठ सामग्री भेटिएन।" : "No visible page content to read.");
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();
    setNote("");

    const requestedLang = isNepali ? "ne-NP" : "en-US";
    const voices = synth.getVoices();
    let voice = pickVoice(voices, requestedLang);
    if (!voice && isNepali) {
      voice = pickVoice(voices, "hi-IN");
      if (voice) {
        setNote("नेपाली आवाज उपलब्ध छैन; हिन्दी आवाज प्रयोग गरिँदैछ।");
      } else {
        setNote("नेपाली आवाज उपलब्ध छैन; उपकरणको पूर्वनिर्धारित आवाज प्रयोग गरिँदैछ।");
      }
    } else if (!voice) {
      setNote("No matching voice is available; using your device's default voice.");
    }

    const mine = ++token.current;
    setPlayback("speaking");
    const speakChunk = (index: number) => {
      if (token.current !== mine) return;
      if (index >= chunks.length) {
        setPlayback("idle");
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = voice?.lang ?? requestedLang;
      if (voice) utterance.voice = voice;
      utterance.rate = 0.95;
      utterance.onend = () => speakChunk(index + 1);
      utterance.onerror = () => {
        if (token.current === mine) {
          setPlayback("idle");
          setNote(isNepali ? "आवाज चलाउन सकिएन।" : "Audio playback could not start.");
        }
      };
      synth.speak(utterance);
    };
    speakChunk(0);
  };

  const pauseResume = () => {
    if (playback === "speaking") {
      window.speechSynthesis.pause();
      setPlayback("paused");
    } else if (playback === "paused") {
      window.speechSynthesis.resume();
      setPlayback("speaking");
    }
  };

  if (!supported) return null;

  const labels = isNepali
    ? { play: "पढ्नुहोस्", pause: "रोक्नुहोस्", resume: "फेरि सुरु", stop: "बन्द गर्नुहोस्" }
    : { play: "Play", pause: "Pause", resume: "Resume", stop: "Stop" };
  const buttonClass =
    "inline-flex min-h-11 items-center justify-center rounded-full border border-brick/40 bg-cream px-3 text-xs font-semibold text-brick transition hover:border-brick disabled:cursor-not-allowed disabled:opacity-50 active:scale-95 sm:px-4 sm:text-sm";

  return (
    <div className={`flex max-w-full flex-col items-start gap-1 ${className}`}>
      <div
        role="group"
        aria-label={isNepali ? "पृष्ठ पढ्ने नियन्त्रण" : "Read aloud controls"}
        className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-wood/15 bg-cream/95 p-2 shadow-lg backdrop-blur-sm sm:gap-2"
      >
        <button type="button" onClick={play} disabled={playback !== "idle"} className={buttonClass}>
          {labels.play}
        </button>
        <button
          type="button"
          onClick={pauseResume}
          disabled={playback === "idle"}
          aria-label={playback === "paused" ? labels.resume : labels.pause}
          className={buttonClass}
        >
          {playback === "paused" ? labels.resume : labels.pause}
        </button>
        <button type="button" onClick={stop} disabled={playback === "idle"} className={buttonClass}>
          {labels.stop}
        </button>
      </div>
      {note && (
        <p role="status" className="max-w-[18rem] rounded-lg bg-cream/95 px-2 py-1 text-[11px] leading-snug text-wood/70 shadow">
          {note}
        </p>
      )}
    </div>
  );
}
