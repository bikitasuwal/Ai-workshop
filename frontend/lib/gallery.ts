/**
 * lib/gallery.ts: authentic gallery albums and media items.
 *
 * Curated photos use static paths under public/images; the Dhara video is under
 * public/media. Captions are bilingual and photos display at their natural scale.
 */

export type Bi = { en: string; ne: string };
export type AlbumId = "dhara" | "ajima" | "nanak-math" | "mhepi-ajima" | "siddhi-ganesh" | "koncha-dyo" | "visitors";

export type Album = {
  id: AlbumId;
  title: Bi;
  blurb: Bi;
  /** cover image (none = a drawn cover) */
  cover?: string;
  tone: "teal" | "brick" | "wood" | "marigold";
};

export type MediaItem = {
  id: string;
  album: AlbumId;
  type: "photo" | "video";
  src: string;
  poster?: string;
  caption: Bi;
  /** which part of the picture to show: x/y are percentages, zoom 1 = whole picture */
  crop: { x: number; y: number; zoom: number };
  duration?: string;
  /** show the whole picture uncropped (visitor photos & authentic photos) */
  natural?: boolean;
  placeholder: boolean;
};

export const ALBUM_IDS: AlbumId[] = ["dhara", "ajima", "nanak-math", "mhepi-ajima", "siddhi-ganesh", "koncha-dyo", "visitors"];

export const albums: Album[] = [
  {
    id: "dhara",
    title: { en: "22 Dhara", ne: "२२ धारा" },
    blurb: { en: "The 22 stone spouts and sacred water complex", ne: "२२ ढुङ्गेधारा र ऐतिहासिक जल परिसर" },
    cover: "/images/22-dhara/hero.jpg",
    tone: "teal",
  },
  {
    id: "ajima",
    title: { en: "Pyatho Ajima", ne: "प्याठो अजिमा" },
    blurb: { en: "The mother-goddess shrine and courtyard", ne: "मातृदेवी मन्दिर र प्रांगण" },
    cover: "/images/pyatho-ajima/hero.jpg",
    tone: "brick",
  },
  {
    id: "nanak-math",
    title: { en: "Nanak Math", ne: "नानक मठ" },
    blurb: { en: "Photos of Nanak Math", ne: "नानक मठका तस्बिरहरू" },
    cover: "/images/nanak-math/album-cover.jpg.jpg",
    tone: "wood",
  },
  {
    id: "mhepi-ajima",
    title: { en: "Mhepi Ajima", ne: "म्हेपी अजिमा" },
    blurb: { en: "Photos of Mhepi Ajima", ne: "म्हेपी अजिमाका तस्बिरहरू" },
    cover: "/images/mhepi-ajima/album-cover.jpg.jpg",
    tone: "brick",
  },
  {
    id: "siddhi-ganesh",
    title: { en: "Siddhi Ganesh", ne: "सिद्धि गणेश मन्दिर" },
    blurb: { en: "Photos of Siddhi Ganesh Temple", ne: "सिद्धि गणेश मन्दिरका तस्बिरहरू" },
    cover: "/images/siddhi-ganesh/Siddhi Ganesh 1.jpeg",
    tone: "marigold",
  },
  {
    id: "koncha-dyo",
    title: { en: "Koncha Dyo", ne: "कोचा द्यः" },
    blurb: { en: "Photos of Koncha Dyo", ne: "कोचा द्यःका तस्बिरहरू" },
    cover: "/images/koncha-dyo/Koncha Dyo1.jpeg",
    tone: "teal",
  },
  {
    id: "visitors",
    title: { en: "From visitors", ne: "आगन्तुकबाट" },
    blurb: { en: "Approved photos from visitors", ne: "स्वीकृत आगन्तुक तस्बिरहरू" },
    tone: "marigold",
  },
];

const centerCrop = { x: 50, y: 50, zoom: 1 };

// ---- 22 Dhara authentic media -------------------------------------------------------------
const dharaMedia: MediaItem[] = [
  {
    id: "dhara-hero",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/hero.jpg",
    caption: {
      en: "22 Dhara Spouts Complex Overview",
      ne: "२२ धारा जल परिसरको अवलोकन",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-spouts-row",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/spouts-row.jpg",
    caption: {
      en: "Linear alignment of the 22 stone spouts",
      ne: "२२ वटा ढुङ्गेधाराको लहर",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-vibrant-spouts",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/vibrant-spouts.jpg",
    caption: {
      en: "Continuous spring water flowing from sacred hitis",
      ne: "ढुङ्गेधाराबाट अविरल बग्ने प्राकृतिक मूलको पानी",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-spouts-detail",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/spouts-detail.jpg",
    caption: {
      en: "Detail of stone spouts and drainage basin",
      ne: "ढुङ्गेधाराको निकास र जलप्रणालीको विवरण",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-makara-carving",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/makara-carving.jpg",
    caption: {
      en: "Intricate Makara (Hitimanga) aquatic beast stone carving",
      ne: "मकर (हितिमंगः) को कलात्मक ढुङ्गे बुट्टा",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-architecture-overview",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/architecture-overview.jpg",
    caption: {
      en: "Architectural layout of the sunken hiti-gah courtyard",
      ne: "हिति-गाः (गहिरो ढुङ्गे चोक) को वास्तुकला संरचना",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-baisdhara-mela",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/baisdhara-mela.jpg",
    caption: {
      en: "Baisdhara Mela festival gathering and ritual bathing",
      ne: "बाइसधारा मेलामा भेला भएका भक्तजन र स्नान",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-heritage-garden",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/heritage-garden.jpg",
    caption: {
      en: "Surrounding historic Balaju heritage gardens and ponds",
      ne: "ऐतिहासिक बालाजु सम्पदा बगैँचा र पोखरी",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-historic-archival",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/historic-archival.jpg",
    caption: {
      en: "Archival record of pilgrims and bathers at Baisdhara",
      ne: "२२ धारा तीर्थयात्राको ऐतिहासिक अभिलेख तस्बिर",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-comparison-historic",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/comparison-historic.jpg",
    caption: {
      en: "Historic black & white archival photograph of the spouts",
      ne: "बालाजु धाराको ऐतिहासिक पुरानो श्यामश्वेत तस्बिर",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-comparison-contemporary",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/comparison-contemporary.jpg",
    caption: {
      en: "Contemporary restored layout of 22 Dhara",
      ne: "२२ धाराको हालको समकालीन स्वरूप",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-360-gardens",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/360-gardens.jpg",
    caption: {
      en: "Panoramic garden vista overlooking Nagarjun foothills",
      ne: "नागार्जुन फेदीतर्फ फैलिएको बगैँचाको विस्तृत दृश्य",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-360-spouts",
    album: "dhara",
    type: "photo",
    src: "/images/22-dhara/360-spouts.jpg",
    caption: {
      en: "Wide panoramic view across the water spouts courtyard",
      ne: "ढुङ्गेधारा परिसरको विस्तृत ३६०° परिदृश्य",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "dhara-video-walk",
    album: "dhara",
    type: "video",
    src: "/media/spouts-walk.mp4",
    poster: "/media/spouts-walk-poster.jpg",
    caption: {
      en: "Video walkthrough alongside the 22 spouts",
      ne: "२२ धारा परिसरको भिडियो यात्रा",
    },
    crop: centerCrop,
    duration: "0:15",
    natural: true,
    placeholder: false,
  },
];

// ---- Pyatho Ajima authentic media ------------------------------------------------------
const ajimaMedia: MediaItem[] = [
  {
    id: "ajima-hero",
    album: "ajima",
    type: "photo",
    src: "/images/pyatho-ajima/hero.jpg",
    caption: {
      en: "Pyatho Ajima shrine and pagoda facade",
      ne: "प्याठो अजिमा मन्दिरको मुख्य स्वरूप",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "ajima-temple-front",
    album: "ajima",
    type: "photo",
    src: "/images/pyatho-ajima/temple-front.jpg",
    caption: {
      en: "Front threshold and entrance to the sanctum",
      ne: "मन्दिरको मूल प्रवेश द्वार र प्रांगण",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "ajima-ritual-worship",
    album: "ajima",
    type: "photo",
    src: "/images/pyatho-ajima/ritual-worship.jpg",
    caption: {
      en: "Devotees making morning offerings and performing rituals",
      ne: "नित्यपूजा र अनुष्ठानमा सहभागी भक्तजनहरू",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "ajima-360-threshold",
    album: "ajima",
    type: "photo",
    src: "/images/pyatho-ajima/360-threshold.jpg",
    caption: {
      en: "Threshold view toward the inner sanctum",
      ne: "गर्भगृह प्रवेशको ३६०° दृश्य",
    },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
];

// ---- Nanak Math authentic media ----------------------------------------------------------
const nanakMathMedia: MediaItem[] = [
  {
    id: "nanak-math-img-20261104-100008",
    album: "nanak-math",
    type: "photo",
    src: "/images/nanak-math/IMG_20261104_100008.jpg",
    caption: { en: "Nanak Math photo 2", ne: "नानक मठको तस्बिर २" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "nanak-math-img-20261104-100029",
    album: "nanak-math",
    type: "photo",
    src: "/images/nanak-math/IMG_20261104_100029.jpg",
    caption: { en: "Nanak Math photo 3", ne: "नानक मठको तस्बिर ३" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "nanak-math-img-20261104-100819",
    album: "nanak-math",
    type: "photo",
    src: "/images/nanak-math/IMG_20261104_100819.jpg",
    caption: { en: "Nanak Math photo 5", ne: "नानक मठको तस्बिर ५" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "nanak-math-img-20261104-100859",
    album: "nanak-math",
    type: "photo",
    src: "/images/nanak-math/IMG_20261104_100859.jpg",
    caption: { en: "Nanak Math photo 6", ne: "नानक मठको तस्बिर ६" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "nanak-math-img-20261104-101117",
    album: "nanak-math",
    type: "photo",
    src: "/images/nanak-math/IMG_20261104_101117.jpg",
    caption: { en: "Nanak Math photo 7", ne: "नानक मठको तस्बिर ७" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "nanak-math-wa-0043",
    album: "nanak-math",
    type: "photo",
    src: "/images/nanak-math/IMG-20261104-WA0043.jpg",
    caption: { en: "Nanak Math photo 13", ne: "नानक मठको तस्बिर १३" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "nanak-math-wa-0061",
    album: "nanak-math",
    type: "photo",
    src: "/images/nanak-math/IMG-20261104-WA0061.jpg",
    caption: { en: "Nanak Math photo 14", ne: "नानक मठको तस्बिर १४" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
];

// ---- Mhepi Ajima authentic media ---------------------------------------------------------
const mhepiAjimaMedia: MediaItem[] = [
  {
    id: "mhepi-ajima-20261104-083828",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/20261104_083828.jpg",
    caption: { en: "Mhepi Ajima photo 2", ne: "म्हेपी अजिमाको तस्बिर २" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-20261104-084128",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/20261104_084128.jpg",
    caption: { en: "Mhepi Ajima photo 3", ne: "म्हेपी अजिमाको तस्बिर ३" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-20261104-090246",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/20261104_090246.jpg",
    caption: { en: "Mhepi Ajima photo 4", ne: "म्हेपी अजिमाको तस्बिर ४" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-20261104-090746",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/20261104_090746.jpg",
    caption: { en: "Mhepi Ajima photo 5", ne: "म्हेपी अजिमाको तस्बिर ५" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-20261104-090818",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/20261104_090818.jpg",
    caption: { en: "Mhepi Ajima photo 6", ne: "म्हेपी अजिमाको तस्बिर ६" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-img-20261104-075855",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/IMG_20261104_075855.jpg",
    caption: { en: "Mhepi Ajima photo 7", ne: "म्हेपी अजिमाको तस्बिर ७" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-img-20261104-084307",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/IMG_20261104_084307.jpg",
    caption: { en: "Mhepi Ajima photo 8", ne: "म्हेपी अजिमाको तस्बिर ८" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-img-20261104-084335",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/IMG_20261104_084335.jpg",
    caption: { en: "Mhepi Ajima photo 9", ne: "म्हेपी अजिमाको तस्बिर ९" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-img-20261104-084617",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/IMG_20261104_084617.jpg",
    caption: { en: "Mhepi Ajima photo 10", ne: "म्हेपी अजिमाको तस्बिर १०" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "mhepi-ajima-img-20261104-090021",
    album: "mhepi-ajima",
    type: "photo",
    src: "/images/mhepi-ajima/IMG_20261104_090021.jpg",
    caption: { en: "Mhepi Ajima photo 11", ne: "म्हेपी अजिमाको तस्बिर ११" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
];

// ---- Siddhi Ganesh authentic media -------------------------------------------------------
const siddhiGaneshMedia: MediaItem[] = [
  {
    id: "siddhi-ganesh-1",
    album: "siddhi-ganesh",
    type: "photo",
    src: "/images/siddhi-ganesh/Siddhi Ganesh 1.jpeg",
    caption: { en: "Siddhi Ganesh Temple photo 1", ne: "सिद्धि गणेश मन्दिरको तस्बिर १" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "siddhi-ganesh-2",
    album: "siddhi-ganesh",
    type: "photo",
    src: "/images/siddhi-ganesh/Siddhi Ganesh 2.jpeg",
    caption: { en: "Siddhi Ganesh Temple photo 2", ne: "सिद्धि गणेश मन्दिरको तस्बिर २" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "siddhi-ganesh-3",
    album: "siddhi-ganesh",
    type: "photo",
    src: "/images/siddhi-ganesh/2.jpeg",
    caption: { en: "Siddhi Ganesh Temple photo 3", ne: "सिद्धि गणेश मन्दिरको तस्बिर ३" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "siddhi-ganesh-4",
    album: "siddhi-ganesh",
    type: "photo",
    src: "/images/siddhi-ganesh/3.jpeg",
    caption: { en: "Siddhi Ganesh Temple photo 4", ne: "सिद्धि गणेश मन्दिरको तस्बिर ४" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "siddhi-ganesh-5",
    album: "siddhi-ganesh",
    type: "photo",
    src: "/images/siddhi-ganesh/4.jpeg",
    caption: { en: "Siddhi Ganesh Temple photo 5", ne: "सिद्धि गणेश मन्दिरको तस्बिर ५" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "siddhi-ganesh-6",
    album: "siddhi-ganesh",
    type: "photo",
    src: "/images/siddhi-ganesh/WhatsApp Image 2026-12-10 at 21.59.55.jpeg",
    caption: { en: "Siddhi Ganesh Temple photo 6", ne: "सिद्धि गणेश मन्दिरको तस्बिर ६" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
];

// ---- Koncha Dyo authentic media ----------------------------------------------------------
const konchaDyoMedia: MediaItem[] = [
  {
    id: "koncha-dyo-1",
    album: "koncha-dyo",
    type: "photo",
    src: "/images/koncha-dyo/Koncha Dyo1.jpeg",
    caption: { en: "Koncha Dyo photo 1", ne: "कोचा द्यःको तस्बिर १" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "koncha-dyo-2",
    album: "koncha-dyo",
    type: "photo",
    src: "/images/koncha-dyo/koncha Dyo 2.jpeg",
    caption: { en: "Koncha Dyo photo 2", ne: "कोचा द्यःको तस्बिर २" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "koncha-dyo-3",
    album: "koncha-dyo",
    type: "photo",
    src: "/images/koncha-dyo/IMG_20261211_190252.jpg",
    caption: { en: "Koncha Dyo photo 3", ne: "कोचा द्यःको तस्बिर ३" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "koncha-dyo-4",
    album: "koncha-dyo",
    type: "photo",
    src: "/images/koncha-dyo/IMG-20261211-WA0006.jpg",
    caption: { en: "Koncha Dyo photo 4", ne: "कोचा द्यःको तस्बिर ४" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
  {
    id: "koncha-dyo-6",
    album: "koncha-dyo",
    type: "photo",
    src: "/images/koncha-dyo/IMG-20261211-WA0009.jpg",
    caption: { en: "Koncha Dyo photo 6", ne: "कोचा द्यःको तस्बिर ६" },
    crop: centerCrop,
    natural: true,
    placeholder: false,
  },
];

/** Photos and clips shown in an album, newest first. Visitor photos are loaded live from API. */
export const media: MediaItem[] = [
  ...dharaMedia,
  ...ajimaMedia,
  { id: "ajima-video", album: "ajima", type: "video", src: "/videos/ajima.mp4", poster: albums.find((a) => a.id === "ajima")?.cover, caption: { en: "Pyatho Ajima video", ne: "Pyatho Ajima" }, crop: centerCrop, natural: true, placeholder: false },
  ...nanakMathMedia,
  { id: "nanak-math-video", album: "nanak-math", type: "video", src: "/videos/nanak-mantha.mp4", poster: albums.find((a) => a.id === "nanak-math")?.cover, caption: { en: "Nanak Math video", ne: "Nanak Math" }, crop: centerCrop, natural: true, placeholder: false },
  ...mhepiAjimaMedia,
  { id: "mhepi-ajima-video", album: "mhepi-ajima", type: "video", src: "/videos/mhepi-ajima.mp4", poster: albums.find((a) => a.id === "mhepi-ajima")?.cover, caption: { en: "Mhepi Ajima video", ne: "Mhepi Ajima" }, crop: centerCrop, natural: true, placeholder: false },
  ...siddhiGaneshMedia,
  ...siddhiGaneshMedia.slice(0, 0),
  { id: "siddhi-ganesh-video", album: "siddhi-ganesh", type: "video", src: "/videos/siddhi-ganesh.mp4", poster: albums.find((a) => a.id === "siddhi-ganesh")?.cover, caption: { en: "Siddhi Ganesh video", ne: "Siddhi Ganesh" }, crop: centerCrop, natural: true, placeholder: false },
  ...konchaDyoMedia,
  ...konchaDyoMedia.slice(0, 0),
  { id: "koncha-dyo-video", album: "koncha-dyo", type: "video", src: "/videos/koncha-dyo.mp4", poster: albums.find((a) => a.id === "koncha-dyo")?.cover, caption: { en: "Koncha Dyo video", ne: "Koncha Dyo" }, crop: centerCrop, natural: true, placeholder: false },
];

export const getAlbum = (id: string) => albums.find((a) => a.id === id);
export const mediaFor = (id: AlbumId) => media.filter((m) => m.album === id);
export const countFor = (id: AlbumId) => mediaFor(id).length;
