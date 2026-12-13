import type { Locale } from "@/lib/museum/types";

export interface MuseumReadMoreItem {
  title: string;
  description?: string;
}

export interface MuseumReadMoreSection {
  heading: string;
  paragraphs?: string[];
  items?: MuseumReadMoreItem[];
}

export interface MuseumReadMoreContent {
  title: string;
  subtitle?: string;
  sections: MuseumReadMoreSection[];
}

type Bilingual = { en: string; ne: string };

function localized(value: Bilingual, lang: Locale): string {
  return value[lang];
}

/** Load the page's full text only when Read More is opened; imagery/videos remain in the museum. */
export async function getMuseumReadMoreContent(site: string, lang: Locale): Promise<MuseumReadMoreContent | null> {
  if (site === "ward") {
    const dictionary = lang === "ne"
      ? (await import("@/i18n/dictionaries/ne")).ne
      : (await import("@/i18n/dictionaries/en")).en;
    return {
      title: lang === "ne" ? "वडा नं. १६" : "Ward No. 16",
      subtitle: dictionary.home.about.lede,
      sections: [
        {
          heading: `${dictionary.home.overview.headingLead} ${dictionary.home.overview.headingAccent}`,
          paragraphs: [dictionary.home.overview.p1],
        },
        {
          heading: dictionary.home.about.highlightsTitle,
          paragraphs: [dictionary.home.about.areas, dictionary.home.about.sites, dictionary.home.about.culture],
        },
      ],
    };
  }

  const [heritage, detailed, gallery] = await Promise.all([
    import("@/lib/additionalHeritage"),
    import("@/lib/heritageDetailData"),
    import("@/lib/gallery"),
  ]);
  const additionalSlug = site === "nanak-math" ? "nanak-mantha" : site;
  const additional = heritage.ADDITIONAL_HERITAGE_SITES.find((entry) => entry.slug === additionalSlug);

  if (additional) {
    const albumBySlug: Record<string, (typeof gallery.ALBUM_IDS)[number]> = {
      "mhepi-ajima": "mhepi-ajima",
      "nanak-mantha": "nanak-math",
      "siddhi-ganesh": "siddhi-ganesh",
      "koncha-dyo": "koncha-dyo",
    };
    const photos = gallery.mediaFor(albumBySlug[additional.slug]).filter((item) => item.type === "photo" && !item.placeholder);
    const sections: MuseumReadMoreSection[] = [
      { heading: lang === "ne" ? "कथा" : "The story", paragraphs: [localized(additional.intro, lang)] },
      ...additional.sections.map((section) => ({
        heading: localized(section.heading, lang),
        paragraphs: section.paragraphs.map((paragraph) => localized(paragraph, lang)),
      })),
    ];
    if (additional.video) {
      sections.push({
        heading: lang === "ne" ? "भिडियो" : "Video",
        paragraphs: [localized(additional.video.title, lang), localized(additional.video.caption, lang)],
      });
    }
    if (additional.facts.length) {
      sections.push({
        heading: lang === "ne" ? "प्रश्नोत्तर" : "Questions and answers",
        items: additional.facts.map((fact) => ({ title: localized(fact.question, lang), description: localized(fact.answer, lang) })),
      });
    }
    if (photos.length) {
      sections.push({
        heading: lang === "ne" ? "तस्बिरहरू" : "Photographs",
        paragraphs: photos.map((photo) => localized(photo.caption, lang)),
      });
    }
    sections.push({
      heading: lang === "ne" ? "थप सम्पदा" : "More heritage",
      paragraphs: [
        ...heritage.ADDITIONAL_HERITAGE_SITES.filter((entry) => entry.slug !== additional.slug).map((entry) => localized(entry.name, lang)),
        ...(additional.next ? [localized(additional.next.name, lang)] : []),
      ],
    });
    return {
      title: localized(additional.title, lang),
      subtitle: localized(additional.subtitle, lang),
      sections,
    };
  }

  const siteKey = site === "22-dhara" || site === "pyatho-ajima" ? site : null;
  if (!siteKey) return null;
  const detail = detailed.HERITAGE_SITES_DATA[siteKey];
  const museum = (await import("@/lib/museum")).MUSEUM[siteKey];
  const text = (await import("@/lib/museum")).MUSEUM_TEXT[lang];
  const dictionary = lang === "ne"
    ? (await import("@/i18n/dictionaries/ne")).ne
    : (await import("@/i18n/dictionaries/en")).en;
  const { byPlace, sources } = await import("@/lib/content");
  const { FESTIVALS_DATA } = await import("@/lib/festivalCalendarData");
  const photos = gallery.mediaFor(museum.album).filter((item) => item.type === "photo" && !item.placeholder);
  const placeName = lang === "ne" ? museum.ne : museum.title;
  const sections: MuseumReadMoreSection[] = [
    {
      heading: localized(detail.comparison.title, lang),
      paragraphs: [localized(detail.comparison.subtitle, lang), localized(detail.comparison.historicalNotes, lang), localized(detail.comparison.before.caption, lang), localized(detail.comparison.after.caption, lang)],
    },
    { heading: text.story, paragraphs: [localized(detail.history.summary, lang)] },
    {
      heading: text.background,
      items: detail.history.chronicles.map((event) => ({
        title: localized(event.heading, lang),
        description: localized(event.text, lang),
      })),
    },
    {
      heading: text.significance,
      items: detail.culturalSignificance.map((entry) => ({
        title: localized(entry.title, lang),
        description: localized(entry.description, lang),
      })),
    },
    {
      heading: lang === "ne" ? "भिडियो" : "Video",
      paragraphs: [localized(museum.video.title, lang), localized(museum.video.caption, lang)],
    },
    {
      heading: text.didYouKnow,
      items: byPlace(museum.place).map((fact) => {
        const translation = dictionary.facts[fact.id];
        const refs = fact.sources.map((key) => sources[key]?.title).filter((value): value is string => Boolean(value));
        return {
          title: translation?.title ?? fact.title,
          description: [translation?.text ?? fact.text, ...refs].join("\n\n"),
        };
      }),
    },
    {
      heading: lang === "ne" ? "वरपर हेर्नुहोस्" : "Look around",
      paragraphs: [localized(detail.hotspots.title, lang), localized(detail.hotspots.subtitle, lang)],
      items: detail.hotspots.items.map((item) => ({
        title: `${item.number}. ${localized(item.title, lang)}`,
        description: [localized(item.element, lang), localized(item.description, lang), localized(item.significance, lang)].join("\n\n"),
      })),
    },
    {
      heading: text.festivals,
      paragraphs: [text.festivalNote],
      items: FESTIVALS_DATA
        .filter((festival) => festival.category === museum.place || festival.link === `/${museum.place}`)
        .sort((a, b) => Number(b.category === museum.place) - Number(a.category === museum.place))
        .map((festival) => ({
          title: `${localized(festival.name, lang)} · ${localized(festival.bsDate, lang)}`,
          description: [localized(festival.placeName, lang), localized(festival.description, lang), ...festival.rituals.map((ritual) => localized(ritual, lang)), localized(festival.significance, lang)].join("\n\n"),
        })),
    },
    ...(photos.length ? [{ heading: text.photographs, paragraphs: photos.map((photo) => localized(photo.caption, lang)) }] : []),
    { heading: text.continueTo, paragraphs: [lang === "ne" ? museum.next.nameNe : museum.next.name] },
  ];

  return { title: placeName, sections };
}
