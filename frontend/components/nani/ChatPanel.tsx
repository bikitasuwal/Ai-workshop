"use client";

/**
 * The chat window. Visitors cannot type: they tap a topic, then a question, and
 * the prepared answer from lib/nani/faq.json appears in a chat-style transcript.
 * Ported from ward-16-heritage/src/components/ChatPanel.tsx. Answers that link to
 * a site on the 3D map show a live mini MapLibre preview above that link.
 * The chat's links do not prefetch.
 */
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import NaniAvatar from "@/components/nani/NaniAvatar";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { ChatData, ChatEntry, ChatMapPoint, ChatPhoto } from "@/lib/nani/chat-data";
import { NANI_GUIDE_SITES } from "@/lib/nani/chat-data";
import type { Locale } from "@/i18n/config";
import { GPS_DESTINATIONS, type GpsDestination } from "@/lib/map/destinations";

// The live mini map pulls in MapLibre (WebGL, browser-only), so it is a separate
// chunk that loads only when an answer actually shows a "View on 3D Map" link.
const NaniMapPreview = dynamic(() => import("@/components/nani/NaniMapPreview"), {
  ssr: false,
  loading: () => <div className="mt-2 h-40 w-[260px] max-w-full animate-pulse rounded-lg bg-sand" />,
});

/** The 3D map destination behind an answer's "View on 3D Map" link, if it has one. */
function mapDestinationFor(entry: ChatEntry | undefined): GpsDestination | null {
  const href = entry?.links.find((link) => link.href.startsWith("/map/?dest="))?.href;
  if (!href) return null;
  const id = new URLSearchParams(href.slice(href.indexOf("?"))).get("dest");
  return GPS_DESTINATIONS.find((dest) => dest.id === id) ?? null;
}

/** The point to show in the answer's live mini map: an explicit point, or a site destination. */
function mapPointFor(entry: ChatEntry | undefined): ChatMapPoint | null {
  if (entry?.mapPoint) return entry.mapPoint;
  const dest = mapDestinationFor(entry);
  return dest
    ? { lat: dest.lat, lng: dest.lng, name: dest.name, nameNe: dest.nameNe, order: dest.routeOrder }
    : null;
}

/** The photos to show above the answer's links. */
function photosFor(entry: ChatEntry | undefined): ChatPhoto[] {
  return entry?.photos ?? [];
}

export interface ChatPanelProps {
  data: ChatData;
  labels: Dictionary["components"]["nani"];
  lang: Locale;
  /** Ward office contact for the "My question isn't here" reply (phone shown in the page's digits). */
  contact: { phone: string; phoneHref: string; email: string };
  onClose: () => void;
}

interface Message {
  from: "user" | "bot";
  /** A faq entry — resolved to its question/answer in the current language at render time. */
  entryId?: string;
  /** A site slug — resolved to its name in the current language. */
  siteSlug?: string;
  /** A built-in line (greeting, prompts, "isn't here"). */
  preset?: "greeting" | "sitesPrompt" | "topicPrompt" | "didntFind" | "didntFindAnswer";
  /** Show the ward office phone and email links under the text. */
  contact?: boolean;
}

type View =
  | { kind: "topics" }
  | { kind: "site"; site: string }
  | { kind: "not-here" };

export default function ChatPanel({ data, labels, lang, contact, onClose }: ChatPanelProps) {
  const greeting: Message = { from: "bot", preset: "greeting" };
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [view, setView] = useState<View>({ kind: "topics" });
  /** The last question tapped — its button hides until another question is tapped. */
  const [askedId, setAskedId] = useState<string | null>(null);
  /** The photo opened in the lightbox, with its answer's photo list for context. */
  const [lightbox, setLightbox] = useState<{ photos: ChatPhoto[]; index: number } | null>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // After every step, move focus to the first new option (the button that was pressed has
  // been replaced) and keep the newest message in view. Block bodies on purpose: effects may
  // only return a cleanup function, and some browsers return a Promise from scrollIntoView.
  useEffect(() => {
    optionsRef.current?.querySelector("button")?.focus();
  }, [view]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  // Escape closes the lightbox first, then the chat.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (lightbox) setLightbox(null);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, lightbox]);

  const say = (...added: Message[]) => setMessages((current) => [...current, ...added]);

  function chooseSite(site: (typeof NANI_GUIDE_SITES)[number]) {
    say({ from: "user", siteSlug: site.slug }, { from: "bot", preset: "topicPrompt", siteSlug: site.slug });
    setAskedId(null);
    setView({ kind: "site", site: site.slug });
  }

  function chooseQuestion(entry: ChatEntry) {
    // Show the answer in the chat but stay on the current view (site questions stay visible).
    say({ from: "user", entryId: entry.id }, { from: "bot", entryId: entry.id });
    // Hide this question's button; the previously hidden one reappears.
    setAskedId(entry.id);
  }

  function showTopics() {
    say({ from: "bot", preset: "sitesPrompt" });
    setView({ kind: "topics" });
  }

  function notHere() {
    say({ from: "user", preset: "didntFind" }, { from: "bot", preset: "didntFindAnswer", contact: true });
    setView({ kind: "not-here" });
  }

  function startOver() {
    setMessages([greeting]);
    setAskedId(null);
    setView({ kind: "topics" });
    // The view may already be "topics", so focus the first topic explicitly.
    requestAnimationFrame(() => optionsRef.current?.querySelector("button")?.focus());
  }

  // The options for the current step.
  let options: { key: string; label: string; onClick: () => void; style?: "nav" | "site" | "full"; disabled?: boolean }[] = [];
  if (view.kind === "topics") {
    // The opening screen: the six places, then the site-less questions. Only the
    // two places with prepared answers are live.
    options = [
      ...NANI_GUIDE_SITES.map((site) => ({
        key: site.slug,
        label: site.label[lang],
        onClick: site.active ? () => chooseSite(site) : () => {},
        style: "site" as const,
        disabled: !site.active,
      })),
      ...data.entries
        .filter((entry) => entry.site === null && entry.id !== askedId)
        .map((entry) => ({ key: entry.id, label: entry.question, onClick: () => chooseQuestion(entry) })),
    ];
  } else if (view.kind === "site") {
    options = [
      ...data.entries
        .filter((entry) => entry.site === view.site && entry.id !== askedId)
        .map((entry) => ({ key: entry.id, label: entry.question, onClick: () => chooseQuestion(entry) })),
      { key: "back", label: labels.back, onClick: () => setView({ kind: "topics" }), style: "nav" as const },
    ];
  } else {
    // not-here view: only way back is to topics
    options = [{ key: "back-to-topics", label: labels.backToTopics, onClick: showTopics, style: "nav" }];
  }
  // "My question isn't here" closes every list (except its own reply, which only offers the way back).
  if (view.kind !== "not-here") {
    options.push({ key: "not-here", label: labels.didntFind, onClick: notHere, style: "full" });
  }

  // All option boxes share one height and corner radius; only the colours differ.
  const optionClass = (style?: "nav" | "site" | "full") =>
    style === "site"
      ? "cursor-pointer w-full rounded-xl bg-crimson px-3 py-2 text-left text-sm font-bold text-white hover:bg-brick disabled:cursor-not-allowed disabled:opacity-70"
      : style === "nav"
        ? "cursor-pointer rounded-xl bg-sand px-3 py-2 text-left text-sm font-bold text-brick ring-1 ring-gold/60 hover:bg-white"
        : style === "full"
          ? "cursor-pointer w-full whitespace-nowrap rounded-xl bg-sand px-3 py-2 text-left text-sm font-bold text-brick ring-1 ring-gold/60 hover:bg-white"
          : "cursor-pointer w-full rounded-xl bg-white px-3 py-2 text-left text-sm text-ink ring-1 ring-gold/60 hover:bg-sand";

  // Messages store references, not text, so a language switch re-translates the whole chat.
  const entryFor = (m: Message) => (m.entryId ? data.entries.find((e) => e.id === m.entryId) : undefined);
  const textFor = (m: Message): string => {
    const entry = entryFor(m);
    if (entry) return m.from === "user" ? entry.question : entry.answer;
    if (m.siteSlug) {
      const site = NANI_GUIDE_SITES.find((s) => s.slug === m.siteSlug);
      if (!site) return "";
      const name = site.label[lang];
      return m.preset === "topicPrompt" ? labels.topicPrompt.replace("{topic}", name) : name;
    }
    switch (m.preset) {
      case "greeting": return labels.greeting;
      case "sitesPrompt": return labels.sitesPrompt;
      case "didntFind": return labels.didntFind;
      case "didntFindAnswer": return labels.didntFindAnswer;
      default: return "";
    }
  };

  return (
    <section
      role="dialog"
      aria-label={labels.dialogLabel}
      // To the LEFT of Nani's round face (bottom-right), bottom-aligned with it and one
      // gap away (1.5rem mobile / 2rem desktop — the same gap it used to leave above her).
      // The height cap keeps its top edge clear of the site header on every page.
      className="fixed right-[calc(max(1rem,env(safe-area-inset-right))_+_3.5rem_+_1.5rem)] bottom-2 z-[90] mb-[env(safe-area-inset-bottom)] flex h-[min(82dvh,calc(100dvh-6rem))] w-[min(24rem,calc(100vw-2rem))] max-w-[calc(100vw-7rem)] flex-col overflow-hidden rounded-xl bg-cream shadow-2xl ring-1 ring-gold/60 md:right-[calc(max(1.5rem,env(safe-area-inset-right))_+_3.5rem_+_2rem)] md:bottom-3 md:h-[min(600px,calc(100dvh-6rem))] md:max-w-[calc(100vw-9rem)]"
    >
      <header className="flex items-center gap-2 bg-crimson px-4 py-2.5 text-white">
        <NaniAvatar size={40} alt={labels.naniAlt} className="size-10 ring-2 ring-white" />
        <h2 className="flex-1 font-sans text-lg font-bold text-white">{labels.title}</h2>
        <button
          type="button"
          onClick={startOver}
          className="cursor-pointer rounded-md px-2 py-1 text-sm font-bold text-white ring-1 ring-white/60 hover:bg-brick focus-visible:outline-white"
        >
          {labels.startOver}
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="cursor-pointer rounded-md p-1 hover:bg-brick focus-visible:outline-white"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>

      {/* aria-live: screen readers announce each new message. */}
      <div aria-live="polite" className="min-h-0 flex-[7] space-y-3 overflow-y-auto px-4 py-3">
        {messages.map((message, index) => {
          const entry = entryFor(message);
          const mapPoint = message.from === "bot" ? mapPointFor(entry) : null;
          const photos = message.from === "bot" ? photosFor(entry) : [];
          return (
          <div key={index} className={message.from === "user" ? "flex justify-end" : "flex items-end justify-start gap-2"}>
            {/* Small static Nani beside her messages. alt="": the sr-only "Nani:" prefix below already names her. */}
            {message.from === "bot" && <NaniAvatar size={28} alt="" className="size-7" />}
            <div
              className={`max-w-[85%] rounded-xl px-3 py-2 whitespace-pre-line ${
                message.from === "user" ? "bg-brick text-white" : "bg-white text-ink shadow-sm ring-1 ring-gold/40"
              }`}
            >
              <span className="sr-only">{message.from === "user" ? labels.you : labels.bot}: </span>
              {textFor(message)}
              {message.contact && (
                <span className="mt-2 block space-y-1 whitespace-normal">
                  <span className="block">
                    {labels.phoneLabel}:{" "}
                    <a href={contact.phoneHref} className="font-bold text-crimson underline underline-offset-4">
                      {contact.phone}
                    </a>
                  </span>
                  <span className="block">
                    {labels.emailLabel}:{" "}
                    <a href={`mailto:${contact.email}`} className="font-bold break-all text-crimson underline underline-offset-4">
                      {contact.email}
                    </a>
                  </span>
                </span>
              )}
              {message.from === "bot" && entry?.note && <span className="mt-1 block text-sm text-ink/80 italic">{entry.note}</span>}
              {/* Live 3D preview above the "View on 3D Map" link. */}
              {mapPoint && (
                <NaniMapPreview
                  point={mapPoint}
                  label={labels.locationMap.replace("{name}", lang === "ne" ? mapPoint.nameNe : mapPoint.name)}
                />
              )}
              {/* Photos above the links; each keeps its own aspect ratio inside an equal-height frame, and tapping one opens the lightbox. */}
              {photos.length > 0 && (
                <div className={photos.length > 1 ? "mt-2 grid grid-cols-3 items-start gap-1.5" : "mt-2"}>
                  {photos.map((photo, photoIndex) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setLightbox({ photos, index: photoIndex })}
                      aria-label={labels.viewPhoto.replace("{name}", photo.alt)}
                      className={
                        photos.length > 1
                          ? "block aspect-[8/5] cursor-pointer overflow-hidden rounded-lg bg-wood/5 ring-1 ring-gold/40 hover:ring-2 hover:ring-brick focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick"
                          : "block w-[260px] max-w-full cursor-pointer overflow-hidden rounded-lg ring-1 ring-gold/40 hover:ring-2 hover:ring-brick focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick"
                      }
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes={photos.length > 1 ? "(max-width: 640px) 30vw, 120px" : "260px"}
                        className={photos.length > 1 ? "h-full w-full object-contain" : "h-auto w-full"}
                      />
                    </button>
                  ))}
                </div>
              )}
              {message.from === "bot" && entry?.links?.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="mt-1 block font-bold text-crimson underline underline-offset-4"
                  >
                    {link.label} <span className="sr-only">{labels.newTab}</span>
                  </a>
                ) : (
                  // prefetch off: the chat must make no network requests while it is used.
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={false}
                    onClick={onClose}
                    className="mt-1 block font-bold text-crimson underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </div>
          </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <div ref={optionsRef} className="flex min-h-0 flex-[3] flex-col overflow-y-auto border-t border-gold/40 bg-cream px-4 py-3">
        {view.kind === "topics" && <p className="mb-2 shrink-0 text-sm font-bold text-brick">{labels.sitesPrompt}</p>}
        <p className="sr-only">{labels.optionsLabel}</p>
        {view.kind === "topics" ? (
          <>
            {/* The six places: 1 per row on mobile, 2 per row on desktop, sized by content. */}
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {options.filter((o) => o.style === "site").map((option) => (
                <li key={option.key}>
                  <button
                    type="button"
                    onClick={option.onClick}
                    disabled={option.disabled}
                    className={optionClass(option.style)}
                  >
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
            {/* Site-less questions (contact, website info…) as normal question buttons. */}
            {options.some((o) => !o.style && o.key !== "not-here") && (
              <ul className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
                {options
                  .filter((o) => !o.style && o.key !== "not-here")
                  .map((option, i, arr) => (
                    <li
                      key={option.key}
                      className={option.label.length > 60 || (arr.length % 2 === 1 && i === arr.length - 1) ? "md:col-span-2" : undefined}
                    >
                      <button type="button" onClick={option.onClick} disabled={option.disabled} className={optionClass(option.style)}>
                        {option.label}
                      </button>
                    </li>
                  ))}
              </ul>
            )}
            {options
              .filter((o) => o.key === "not-here")
              .map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={option.onClick}
                  disabled={option.disabled}
                  className={`${optionClass(option.style)} mt-2`}
                >
                  {option.label}
                </button>
              ))}
          </>
        ) : view.kind === "site" ? (
          <>
            {/* Questions: 2 per row on desktop, 1 per row on mobile; long or odd-last ones span the row. */}
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {options
                .filter((o) => !o.style)
                .map((option, i, arr) => (
                  <li
                    key={option.key}
                    className={option.label.length > 60 || (arr.length % 2 === 1 && i === arr.length - 1) ? "md:col-span-2" : undefined}
                  >
                    <button type="button" onClick={option.onClick} disabled={option.disabled} className={optionClass(option.style)}>
                      {option.label}
                    </button>
                  </li>
                ))}
            </ul>
            <ul className="mt-2 flex flex-col gap-2">
              {options
                .filter((o) => o.style)
                .map((option) => (
                  <li key={option.key}>
                    <button type="button" onClick={option.onClick} disabled={option.disabled} className={optionClass(option.style)}>
                      {option.label}
                    </button>
                  </li>
                ))}
            </ul>
          </>
        ) : (
          <ul className="flex flex-col items-start gap-2">
            {options.map((option) => (
              <li key={option.key} className="w-full">
                <button type="button" onClick={option.onClick} disabled={option.disabled} className={optionClass(option.style)}>
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Full-size photo viewer; a tap outside the photo or the X closes it. */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labels.photoViewer}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={labels.closePhoto}
            className="absolute top-3 right-3 z-10 cursor-pointer rounded-full bg-white/90 p-2 text-ink shadow-lg hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div className="relative h-[80dvh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <Image
              src={lightbox.photos[lightbox.index].src}
              alt={lightbox.photos[lightbox.index].alt}
              fill
              sizes="92vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
