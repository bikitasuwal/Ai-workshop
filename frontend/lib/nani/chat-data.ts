/**
 * lib/nani/chat-data.ts
 *
 * Builds the tap-only chatbot's topics, questions and answers for one language.
 * Ported from ward-16-heritage/src/lib/faq.ts: same content/faq.json, same topic
 * generation ("Visiting {site}" / "About {site}" per site, then the fixed topics),
 * same answer placeholders ({sites} {address} {phone} {email} {team}).
 *
 * Differences from the original: no zod validation, no draft-site filtering,
 * no cover photos and no embedded map (this site has no photo viewer or map
 * for chat answers), and links keep their raw paths (this site has no /en|ne
 * prefix).
 */

import faqFile from "./faq.json";
import mhepiAjimaFaq from "./faq-mhepi-ajima.json";
import nanakMathFaq from "./faq-nanak-math.json";
import konchaDyoFaq from "./faq-koncha-dyo.json";
import siddhiGaneshFaq from "./faq-siddhi-ganesh.json";
import pyathoAjimaFaq from "./faq-pyatho-ajima.json";
import dharaFaq from "./faq-22-dhara.json";
import { media as galleryMedia, type AlbumId } from "@/lib/gallery";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export interface ChatLink {
  href: string;
  label: string;
  external: boolean;
}

export interface ChatTopic {
  id: string;
  label: string;
}

/** A gallery photo shown above an answer's "Read more" link. */
export interface ChatPhoto {
  src: string;
  alt: string;
}

/** A place the chat's live mini map can show above an answer's map link. */
export interface ChatMapPoint {
  lat: number;
  lng: number;
  name: string;
  nameNe: string;
  /** Marker number, when the point is a numbered stop on the full 3D map. */
  order?: number;
}

export interface ChatEntry {
  id: string;
  topic: string | null;
  site: string | null;
  question: string;
  answer: string;
  note: string | null;
  links: ChatLink[];
  /** Set for answers whose map link is not one of the heritage map destinations. */
  mapPoint: ChatMapPoint | null;
  /** Optional cover photo shown above the "Read more" link for site answers. */
  photo: ChatPhoto | null;
}

export interface ChatData {
  topics: ChatTopic[];
  entries: ChatEntry[];
  suggestions: string[];
}

/** The heritage sites the answers are about, in the original site's order. */
const SITES: { slug: string; name: Record<Locale, string> }[] = [
  { slug: "mhepi-ajima", name: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" } },
  {
    slug: "nanak-math",
    name: {
      en: "Living Bhu-Samadhi Site of Mahayogi Shri Brahmaharidas Maharaj",
      ne: "महायोगी श्री ब्रह्महरिदास महाराजको जीवित भू-समाधि स्थल (प्राचीन उदासिन नानक मठ)",
    },
  },
  { slug: "koncha-dyo", name: { en: "Koncha Dyo", ne: "कोंचा द्यो" } },
  { slug: "pyatho-ajima", name: { en: "Pyatho Ajima", ne: "प्याठो अजिमा" } },
  { slug: "siddhi-ganesh", name: { en: "Siddhi Ganesh", ne: "सिद्धि गणेश मन्दिर" } },
  { slug: "22-dhara", name: { en: "22 Dhara", ne: "२२ धारा" } },
];

/** Ward 16 office details used by {address} {phone} {email} {team} placeholders. */
const OFFICE = {
  address: { en: "Balaju, Kathmandu", ne: "बालाजु, काठमाडौं" } as Record<Locale, string>,
  phone: "01-4981653",
  phoneHref: "tel:+97714981653",
  email: "ward16@kathmandu.gov.np",
};
const TEAM: Record<Locale, string> = { en: "Samyojan", ne: "संयोजन" };
const AND_WORD: Record<Locale, string> = { en: "and", ne: "र" };

/** "A, B and C" (or "A, B र C"). */
function joinList(items: string[], and: string): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
}

/** Devanagari digits on Nepali pages; tel: links keep Latin digits. */
function toDevanagariDigits(text: string): string {
  return text.replace(/[0-9]/g, (digit) => String.fromCharCode(0x0966 + Number(digit)));
}

interface FaqFile {
  siteTopics: { kind: string; label: Record<Locale, string> }[];
  topics: { id: string; label: Record<Locale, string> }[];
  suggestions: string[];
  entries: {
    id: string;
    site: string | null;
    topic: string | null;
    priority: number;
    directions?: boolean;
    q_en: string;
    q_ne: string;
    a_en: string;
    a_ne: string;
    link?: string | null;
    /** Optional custom label for the "Read more" link (per language). */
    linkLabel?: Record<Locale, string>;
    /** Optional map point for answers like the ward office that have no heritage map marker. */
    mapPoint?: { lat: number; lng: number; name: Record<Locale, string>; order?: number } | null;
  }[];
}

// faq.json holds the shared topics/suggestions and site-less entries; each
// site's questions and answers live in their own faq-<site>.json file.
const faq = {
  ...faqFile,
  entries: [
    ...(faqFile as FaqFile).entries,
    ...(mhepiAjimaFaq as { entries: FaqFile["entries"] }).entries,
    ...(nanakMathFaq as { entries: FaqFile["entries"] }).entries,
    ...(konchaDyoFaq as { entries: FaqFile["entries"] }).entries,
    ...(siddhiGaneshFaq as { entries: FaqFile["entries"] }).entries,
    ...(pyathoAjimaFaq as { entries: FaqFile["entries"] }).entries,
    ...(dharaFaq as { entries: FaqFile["entries"] }).entries,
  ],
} as FaqFile;
const SITE_KINDS = new Set(faq.siteTopics.map((topic) => topic.kind));

/**
 * The six places shown on the chat's opening screen ("What do you want to know
 * about"). `active` sites have prepared answers in faq.json (`site` slug); the
 * rest are placeholders — their buttons render but do nothing for now.
 */
/** Each site's own page — "Read more" in an answer leads here. /contact/ links stay as they are. */
const SITE_PAGES: Record<string, string> = {
  "mhepi-ajima": "/mhepi-ajima",
  "nanak-math": "/nanak-mantha",
  "koncha-dyo": "/koncha-dyo",
  "22-dhara": "/dhara",
  "pyatho-ajima": "/ajima",
  "siddhi-ganesh": "/siddhi-ganesh",
};

/** Each site's marker id on the /map page — "View on 3D Map" opens it focused there. */
const MAP_IDS: Record<string, string> = {
  "mhepi-ajima": "gps-mhepi-ajima",
  "nanak-math": "gps-nanak-math",
  "koncha-dyo": "gps-koncha-dyo",
  "22-dhara": "gps-balaju-22-dhara",
  "pyatho-ajima": "gps-pyatho-ajima",
  "siddhi-ganesh": "gps-siddhi-ganesh",
};

/** Map site slug to gallery album ID. */
const SITE_ALBUM: Record<string, AlbumId> = {
  "mhepi-ajima": "mhepi-ajima",
  "nanak-math": "nanak-math",
  "koncha-dyo": "koncha-dyo",
  "22-dhara": "dhara",
  "pyatho-ajima": "ajima",
  "siddhi-ganesh": "siddhi-ganesh",
};

/** Get photos for a site's gallery album (cyclic assignment for questions). */
function photosForSite(siteSlug: string): ChatPhoto[] {
  const albumId = SITE_ALBUM[siteSlug];
  if (!albumId) return [];
  return galleryMedia
    .filter((item) => item.album === albumId && item.type === "photo")
    .map((item) => ({ src: item.src, alt: item.caption.en }));
}

export const NANI_GUIDE_SITES: { slug: string; label: Record<Locale, string>; active: boolean }[] = [
  { slug: "mhepi-ajima", label: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" }, active: true },
  { slug: "nanak-math", label: { en: "Nanak Math", ne: "नानक मठ" }, active: true },
  { slug: "22-dhara", label: { en: "22 Dhara", ne: "२२ धारा" }, active: true },
  { slug: "pyatho-ajima", label: { en: "Pyatho Ajima", ne: "प्याठो अजिमा" }, active: true },
  { slug: "siddhi-ganesh", label: { en: "Siddhi Ganesh", ne: "सिद्धि गणेश मन्दिर" }, active: true },
  { slug: "koncha-dyo", label: { en: "Koncha Dyo", ne: "कोंचा द्यो" }, active: true },
];

export function getNaniChatData(lang: Locale, labels: Dictionary["components"]["nani"]): ChatData {
  const fill = (text: string) =>
    text
      .replaceAll("{sites}", joinList(SITES.map((site) => site.name[lang]), AND_WORD[lang]))
      .replaceAll("{address}", OFFICE.address[lang])
      .replaceAll("{phone}", lang === "ne" ? toDevanagariDigits(OFFICE.phone) : OFFICE.phone)
      .replaceAll("{email}", OFFICE.email)
      .replaceAll("{team}", TEAM[lang]);

  // Topic order: each site's own topics (in site order), then the fixed ones.
  const allTopics: ChatTopic[] = [
    ...SITES.flatMap((site) =>
      faq.siteTopics.map((topic) => ({
        id: `${site.slug}-${topic.kind}`,
        label: topic.label[lang].replace("{site}", site.name[lang]),
      })),
    ),
    ...faq.topics.map((topic) => ({ id: topic.id, label: topic.label[lang] })),
  ];
  const topicIdOf = (site: string | null, topic: string | null) =>
    topic === null ? null : SITE_KINDS.has(topic) ? `${site}-${topic}` : topic;
  const topicOrder = (id: string | null) =>
    id === null ? allTopics.length : allTopics.findIndex((topic) => topic.id === id);

  // Build photo lists per site for cyclic assignment.
  const sitePhotos: Record<string, ChatPhoto[]> = {};
  SITES.forEach((site) => {
    sitePhotos[site.slug] = photosForSite(site.slug);
  });

  const entries: ChatEntry[] = faq.entries.map((entry) => {
    const links: ChatLink[] = [];
    if (entry.directions && entry.site) {
      const dest = MAP_IDS[entry.site] ?? entry.site;
      links.push({ href: `/map/?dest=${dest}`, label: labels.viewOnMap, external: false });
    }
    // Site answers always link to that site's own page — the old per-question
    // paths (/heritage/…, /contact/, /places) are dead ends on this site, and
    // "we don't know" answers already show the ward phone inline via {phone}.
    const sitePage = entry.site ? SITE_PAGES[entry.site] : undefined;
    const linkHref = sitePage ?? entry.link;
    if (linkHref) {
      links.push({ href: linkHref, label: entry.linkLabel?.[lang] ?? labels.readMore, external: false });
    }
    const topic = topicIdOf(entry.site, entry.topic);
    const mapPoint: ChatMapPoint | null = entry.mapPoint
      ? {
          lat: entry.mapPoint.lat,
          lng: entry.mapPoint.lng,
          name: entry.mapPoint.name[lang],
          nameNe: entry.mapPoint.name.ne,
          order: entry.mapPoint.order,
        }
      : null;
    // Assign photo cyclically based on entry index within the site's entries.
    let photo: ChatPhoto | null = null;
    if (entry.site && sitePhotos[entry.site] && sitePhotos[entry.site].length > 0) {
      const siteEntries = faq.entries.filter((e) => e.site === entry.site);
      const entryIndex = siteEntries.findIndex((e) => e.id === entry.id);
      const photos = sitePhotos[entry.site];
      photo = photos[entryIndex % photos.length];
    }
    return {
      id: entry.id,
      topic,
      site: entry.site,
      question: lang === "ne" ? entry.q_ne : entry.q_en,
      answer: fill(lang === "ne" ? entry.a_ne : entry.a_en),
      note: null,
      links,
      mapPoint,
      photo,
    };
  });
  const priority = new Map(faq.entries.map((entry) => [entry.id, entry.priority]));
  entries.sort(
    (a, b) => topicOrder(a.topic) - topicOrder(b.topic) || (priority.get(a.id) ?? 0) - (priority.get(b.id) ?? 0),
  );

  const topics = allTopics.filter((topic) => entries.some((entry) => entry.topic === topic.id));
  const suggestions = faq.suggestions.filter((id) => entries.some((entry) => entry.id === id));

  return { topics, entries, suggestions };
}

/** Ward office contact for the "My question isn't here" reply. */
export function getNaniContact(lang: Locale) {
  return {
    phone: lang === "ne" ? toDevanagariDigits(OFFICE.phone) : OFFICE.phone,
    phoneHref: OFFICE.phoneHref,
    email: OFFICE.email,
  };
}
