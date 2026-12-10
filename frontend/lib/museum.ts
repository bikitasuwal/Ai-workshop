/**
 * lib/museum.ts: configuration for the immersive heritage pages (/dhara and /ajima).
 * Everything here points at assets and data that already exist in the project (photos in public/images,
 * clips in public/videos, text in lib/heritageDetailData.ts and lib/content.ts). Nothing is invented.
 */

import type { AlbumId } from "@/lib/gallery";

export type MuseumSiteKey = "22-dhara" | "pyatho-ajima";

export type MuseumConfig = {
  key: MuseumSiteKey;
  place: "dhara" | "ajima";
  album: AlbumId;
  title: string;
  ne: string;
  /** full-bleed hero photograph */
  hero: string;
  /** short film: a clip from the archive (not a documentary: there is none yet) */
  video: { src: string; title: { en: string; ne: string }; caption: { en: string; ne: string } };
  /** the photo the 360 explorer is built from; hotspots from heritageDetailData are positioned on it */
  pano: { src: string; width: number; height: number; hfov: number };
  next: { href: string; name: string; nameNe: string };
  accent: string;
};

export const MUSEUM: Record<MuseumSiteKey, MuseumConfig> = {
  "22-dhara": {
    key: "22-dhara",
    place: "dhara",
    album: "dhara",
    title: "22 Dhara",
    ne: "२२ धारा · बैसधारा",
    hero: "/images/22-dhara/hero.jpg",
    video: {
      src: "/videos/22dhara.mp4",
      title: { en: "The spouts in motion", ne: "चलायमान धाराहरू" },
      caption: { en: "A short clip from the 22 Dhara archive.", ne: "२२ धारा अभिलेखको छोटो क्लिप।" },
    },
    // hfov is an estimate: this is a flat photograph, shown as a partial panorama (see Explore360)
    pano: { src: "/images/22-dhara/architecture-overview.jpg", width: 1920, height: 1197, hfov: 70 },
    next: { href: "/ajima", name: "Pyatho Ajima", nameNe: "प्याठो अजिमा" },
    accent: "#1f4e5f",
  },
  "pyatho-ajima": {
    key: "pyatho-ajima",
    place: "ajima",
    album: "ajima",
    title: "Pyatho Ajima",
    ne: "प्याठो अजिमा",
    hero: "/images/pyatho-ajima/hero.jpg",
    video: {
      src: "/videos/ajima.mp4",
      title: { en: "At the shrine", ne: "मन्दिरमा" },
      caption: { en: "A short clip from the Pyatho Ajima archive.", ne: "प्याठो अजिमा अभिलेखको छोटो क्लिप।" },
    },
    pano: { src: "/images/pyatho-ajima/hero.jpg", width: 1920, height: 1231, hfov: 70 },
    next: { href: "/siddhi-ganesh", name: "Siddhi Ganesh", nameNe: "सिद्धि गणेश मन्दिर" },
    accent: "#8b2e1f",
  },
};

/** Interface text for the museum pages, in both languages. Heritage content itself comes from the data files. */
export const MUSEUM_TEXT = {
  en: {
    scroll: "Scroll",
    story: "The story",
    readMore: "Read more",
    readLess: "Show less",
    background: "Historical background",
    festivals: "Festivals",
    festivalNote: "Dates are as recorded in this archive and follow the lunar calendar. Please confirm with the local committee before you go.",
    whatHappens: "What happens",
    significance: "Cultural significance",
    photographs: "From the archive",
    explorePhotos: "Explore all photos",
    photos: "photos",
    prev: "Previous",
    next: "Next",
    close: "Close",
    thenNow: "Then & Now",
    then: "Then",
    now: "Now",
    compare: "Compare then and now: move the divider",
    compareHint: "Drag to compare",
    play: "Play slideshow",
    pause: "Pause slideshow",
    context: "Context",
    source: "Source",
    look: "Look around",
    enter: "Enter the explorer",
    loading: "Loading…",
    drag: "Drag to look around · pinch or use +/− to zoom · tap a number to learn more",
    partial: "Photo-based panorama: one photograph on the sphere. A true 360° capture will replace it when one is available.",
    didYouKnow: "Did you know?",
    tapToReveal: "Tap a card to reveal",
    watch: "Watch",
    playVideo: "Play video",
    pauseVideo: "Pause video",
    mute: "Mute",
    unmute: "Unmute",
    volume: "Volume",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    captions: "Captions",
    noCaptions: "No captions are available for this clip",
    seek: "Seek",
    continueTo: "Continue to",
    sources: "References & archival sources",
    sourcesLabel: "Sources:",
    photoOf: "Photo",
    of: "of",
    hotspot: "Hotspot",
    viewerError: "The viewer could not start on this device.",
  },
  ne: {
    scroll: "तल हेर्नुहोस्",
    story: "कथा",
    readMore: "थप पढ्नुहोस्",
    readLess: "कम देखाउनुहोस्",
    background: "ऐतिहासिक पृष्ठभूमि",
    festivals: "चाडपर्व",
    festivalNote: "मितिहरू यस अभिलेखमा भएअनुसार हुन् र चन्द्र पात्रोमा आधारित छन्। जानुअघि स्थानीय समितिसँग पक्का गर्नुहोस्।",
    whatHappens: "के हुन्छ",
    significance: "सांस्कृतिक महत्त्व",
    photographs: "अभिलेखबाट",
    explorePhotos: "सबै तस्बिर हेर्नुहोस्",
    photos: "तस्बिर",
    prev: "अघिल्लो",
    next: "अर्को",
    close: "बन्द गर्नुहोस्",
    thenNow: "विगत र वर्तमान",
    then: "विगत",
    now: "वर्तमान",
    compare: "विगत र वर्तमान तुलना: रेखा सार्नुहोस्",
    compareHint: "तुलना गर्न तान्नुहोस्",
    play: "स्लाइडशो चलाउनुहोस्",
    pause: "स्लाइडशो रोक्नुहोस्",
    context: "सन्दर्भ",
    source: "स्रोत",
    look: "वरपर हेर्नुहोस्",
    enter: "अन्वेषक खोल्नुहोस्",
    loading: "लोड हुँदै…",
    drag: "तान्दै वरपर हेर्नुहोस् · जुम गर्न पिन्च वा +/− · थप जान्न नम्बर थिच्नुहोस्",
    partial: "तस्बिरमा आधारित पैनोरामा: एउटा तस्बिर गोलामा राखिएको छ। वास्तविक ३६०° तस्बिर उपलब्ध भएपछि यसको ठाउँ लिनेछ।",
    didYouKnow: "के तपाईंलाई थाहा छ?",
    tapToReveal: "खोल्न कार्ड थिच्नुहोस्",
    watch: "हेर्नुहोस्",
    playVideo: "भिडियो चलाउनुहोस्",
    pauseVideo: "भिडियो रोक्नुहोस्",
    mute: "आवाज बन्द",
    unmute: "आवाज खोल्नुहोस्",
    volume: "आवाज",
    fullscreen: "पूर्ण स्क्रिन",
    exitFullscreen: "पूर्ण स्क्रिनबाट बाहिर",
    captions: "उपशीर्षक",
    noCaptions: "यस क्लिपमा उपशीर्षक उपलब्ध छैन",
    seek: "अगाडि/पछाडि",
    continueTo: "अर्को हेर्नुहोस्",
    sources: "प्रमाणित ऐतिहासिक स्रोत तथा सन्दर्भ सामग्री",
    sourcesLabel: "स्रोत:",
    photoOf: "तस्बिर",
    of: "मध्ये",
    hotspot: "हटस्पट",
    viewerError: "यस उपकरणमा दर्शक सुरु हुन सकेन।",
  },
} as const;

export type MuseumText = { [K in keyof (typeof MUSEUM_TEXT)["en"]]: string };
