/**
 * lib/discover/catalog.ts: the destinations the discovery features know about.
 *
 * Two kinds of entries:
 *  - source "project":   the Balaju sites this archive documents (photos and coordinates from lib/places.ts).
 *  - source "reference": well-known Kathmandu Valley sites added for trip planning. Coordinates are
 *    approximate (good enough to place a pin and open Google Maps), and their photo and summary are
 *    fetched live from Wikipedia (see /api/spots/media). Nothing here is a rating, price or opening hour.
 *
 * Restaurants and hotels are NOT listed by name: we have no verified source for them. They come live
 * from Google Places when GOOGLE_MAPS_API_KEY is set (see /api/nearby); otherwise the UI shows a food
 * guide and opens a Google Maps search instead.
 */

import { places } from "@/lib/places";

export type SpotKind = "heritage" | "attraction";
export type SpotCategory = "Water heritage" | "Shrine" | "Stupa" | "Temple" | "Durbar Square" | "Garden & district";

export type Spot = {
  id: string;
  name: string;
  kind: SpotKind;
  category: SpotCategory;
  area: string;
  blurb: string;
  lat: number;
  lng: number;
  /** local photo (project sites only); reference sites use the Wikipedia image */
  photo?: string;
  /** Wikipedia article title used to fetch a real photo + summary */
  wiki?: string;
  /** internal page, when this site has one */
  href?: string;
  source: "project" | "reference";
  /** true when the coordinate is an estimate, not a surveyed point */
  approximate: boolean;
  /** typical visit length used by the itinerary planner (a planning default, not an official figure) */
  visitMinutes: number;
};

const dhara = places.find((p) => p.id === "dhara")!;
const ajima = places.find((p) => p.id === "ajima")!;

export const SPOTS: Spot[] = [
  {
    id: "dhara", name: "22 Dhara (Baisdhara)", kind: "heritage", category: "Water heritage", area: "Balaju",
    blurb: dhara.summary, lat: dhara.lat, lng: dhara.lng, photo: "/images/22-dhara/hero.jpg", href: "/dhara",
    source: "project", approximate: dhara.approximate, visitMinutes: 60,
  },
  {
    id: "ajima", name: "Pyatho Ajima", kind: "heritage", category: "Shrine", area: "Balaju",
    blurb: ajima.summary, lat: ajima.lat, lng: ajima.lng, photo: "/images/pyatho-ajima/hero.jpg", href: "/ajima",
    source: "project", approximate: true, visitMinutes: 40,
  },
  {
    id: "siddhi-ganesh", name: "Siddhi Ganesh Temple", kind: "heritage", category: "Temple", area: "Sallaghari, Sorakhutte",
    blurb: "Neighbourhood Ganesh shrine in Sorakhutte, Ward 16, a centre for daily worship and festivals.",
    lat: 27.7188696, lng: 85.3104511, photo: "/images/map/siddhi-ganesh-photo.jpg", href: "/siddhi-ganesh",
    source: "project", approximate: false, visitMinutes: 30,
  },
  {
    id: "koncha-dyo", name: "Koncha Dyo", kind: "heritage", category: "Shrine", area: "Sorakhutte",
    blurb: "Upper courtyard shrine above Siddhi Ganesh, linked in local oral tradition with prosperity and married life.",
    lat: 27.7199, lng: 85.3106, photo: "/images/map/koncha-dyo-photo.jpg", href: "/koncha-dyo",
    source: "project", approximate: true, visitMinutes: 25,
  },
  {
    id: "mhepi-ajima", name: "Mhepi Ajima", kind: "heritage", category: "Shrine", area: "Mhepi, Naya Bazar",
    blurb: "The northern Ashtamatrika seat on a wooded hill in Naya Bazar, honoured by both Buddhists and Hindus.",
    lat: 27.7274733, lng: 85.3085223, photo: "/images/map/mhepi-ajima-photo.jpg", href: "/mhepi-ajima",
    source: "project", approximate: false, visitMinutes: 35,
  },
  {
    id: "nanak-mantha", name: "Nanak Mantha", kind: "heritage", category: "Temple", area: "Naya Bazar, Balaju",
    blurb: "Ancient Udashin matha beside the Bishnumati River, known as a living Bhu-Samadhi site.",
    lat: 27.7257958, lng: 85.306675, photo: "/images/map/nanak-math-photo.jpg", href: "/nanak-mantha",
    source: "project", approximate: false, visitMinutes: 40,
  },
  {
    id: "swayambhunath", name: "Swayambhunath", kind: "heritage", category: "Stupa", area: "Kathmandu (west)",
    blurb: "Hilltop stupa complex above the valley, a UNESCO World Heritage Site.",
    lat: 27.7149, lng: 85.2904, wiki: "Swayambhunath", source: "reference", approximate: true, visitMinutes: 90,
  },
  {
    id: "kathmandu-durbar", name: "Kathmandu Durbar Square", kind: "heritage", category: "Durbar Square", area: "Kathmandu (centre)",
    blurb: "The historic royal palace square of old Kathmandu, a UNESCO World Heritage Site.",
    lat: 27.7048, lng: 85.3076, wiki: "Kathmandu Durbar Square", source: "reference", approximate: true, visitMinutes: 90,
  },
  {
    id: "pashupatinath", name: "Pashupatinath Temple", kind: "heritage", category: "Temple", area: "Kathmandu (east)",
    blurb: "Hindu temple complex on the Bagmati river, a UNESCO World Heritage Site.",
    lat: 27.7105, lng: 85.3488, wiki: "Pashupatinath Temple", source: "reference", approximate: true, visitMinutes: 90,
  },
  {
    id: "boudhanath", name: "Boudhanath Stupa", kind: "heritage", category: "Stupa", area: "Kathmandu (east)",
    blurb: "One of the largest stupas in the world, a centre of Tibetan Buddhism, a UNESCO World Heritage Site.",
    lat: 27.7215, lng: 85.362, wiki: "Boudhanath", source: "reference", approximate: true, visitMinutes: 75,
  },
  {
    id: "patan-durbar", name: "Patan Durbar Square", kind: "heritage", category: "Durbar Square", area: "Lalitpur",
    blurb: "Newar palace square in Lalitpur, famed for its temples and carved woodwork, a UNESCO World Heritage Site.",
    lat: 27.6727, lng: 85.325, wiki: "Patan Durbar Square", source: "reference", approximate: true, visitMinutes: 90,
  },
  {
    id: "bhaktapur-durbar", name: "Bhaktapur Durbar Square", kind: "heritage", category: "Durbar Square", area: "Bhaktapur",
    blurb: "Medieval royal square of Bhaktapur, a UNESCO World Heritage Site.",
    lat: 27.6722, lng: 85.4298, wiki: "Bhaktapur Durbar Square", source: "reference", approximate: true, visitMinutes: 120,
  },
  {
    id: "changu-narayan", name: "Changu Narayan", kind: "heritage", category: "Temple", area: "Bhaktapur hills",
    blurb: "An ancient hilltop Vishnu temple near Bhaktapur, a UNESCO World Heritage Site.",
    lat: 27.716, lng: 85.4283, wiki: "Changu Narayan", source: "reference", approximate: true, visitMinutes: 75,
  },
  {
    id: "budhanilkantha", name: "Budhanilkantha Temple", kind: "heritage", category: "Temple", area: "Kathmandu (north)",
    blurb: "Home of a large reclining Vishnu statue, north of Balaju on the way to Shivapuri.",
    lat: 27.7783, lng: 85.3633, wiki: "Budhanilkantha Temple", source: "reference", approximate: true, visitMinutes: 45,
  },
  {
    id: "garden-of-dreams", name: "Garden of Dreams", kind: "attraction", category: "Garden & district", area: "Kaiser Mahal, Kathmandu",
    blurb: "A restored neo-classical walled garden near Thamel, a quiet stop between sights.",
    lat: 27.7126, lng: 85.317, wiki: "Garden of Dreams", source: "reference", approximate: true, visitMinutes: 60,
  },
  {
    id: "thamel", name: "Thamel", kind: "attraction", category: "Garden & district", area: "Kathmandu",
    blurb: "The busy visitor district of Kathmandu, full of cafés, shops and guesthouses.",
    lat: 27.7154, lng: 85.3123, wiki: "Thamel", source: "reference", approximate: true, visitMinutes: 90,
  },
];

/** Nepali text for the places the home guide covers. */
const NE_SPOT: Record<string, { name: string; area: string; blurb: string; category: string }> = {
  dhara: { name: "२२ धारा (बैसधारा)", area: "बालाजु", category: "जल सम्पदा", blurb: "नागार्जुन वन छेउमा रहेका २२ वटा ढुङ्गेधारा: स्नान, आस्था र चाडपर्वको स्थल।" },
  ajima: { name: "प्याठो अजिमा", area: "बालाजु", category: "मन्दिर", blurb: "संरक्षक मातृदेवीको मन्दिर, दृष्टि लेखन अनुष्ठानको घर।" },
  "siddhi-ganesh": { name: "सिद्धि गणेश मन्दिर", area: "सल्लाघारी, सोह्रखुट्टे", category: "मन्दिर", blurb: "बालाजु सल्लाघारी क्षेत्रमा अवस्थित भगवान् गणेशको जीवन्त मन्दिर।" },
  "koncha-dyo": { name: "कोँचा द्यो", area: "सोह्रखुट्टे", category: "मन्दिर", blurb: "सिद्धि गणेश परिसरनजिकको परम्परागत मन्दिर, समृद्धि र वैवाहिक जीवनसँग जोडिएको।" },
  "mhepi-ajima": { name: "म्हेपी अजिमा", area: "म्हेपी, नयाँबजार", category: "मन्दिर", blurb: "अष्टमातृकाको उत्तरतर्फको पीठ, हिन्दू र बौद्ध दुवै परम्पराको आस्थाको केन्द्र।" },
  "nanak-mantha": { name: "नानक मन्था", area: "नयाँबजार, बालाजु", category: "मन्दिर", blurb: "विष्णुमती किनारको प्राचीन उदासीन मठ, जीवित भू-समाधिस्थल।" },
};
/** A place's name, area, category and short description in the chosen language (English when there is no Nepali text). */
export const spotText = (s: Spot, ne: boolean) => (ne && NE_SPOT[s.id] ? NE_SPOT[s.id] : { name: s.name, area: s.area, category: s.category as string, blurb: s.blurb });

export const spotById = (id: string) => SPOTS.find((s) => s.id === id);
export const HERITAGE_CATEGORIES = Array.from(new Set(SPOTS.map((s) => s.category)));

/** Default start of the planner and the "home base" of this archive. */
export const BASE = { name: "22 Dhara, Balaju", lat: dhara.lat, lng: dhara.lng };

/**
 * The documented heritage places of Ward 16 in this archive (all six heritage sites).
 */
export const HOME_SPOT_IDS = ["dhara", "ajima", "siddhi-ganesh", "koncha-dyo", "mhepi-ajima", "nanak-mantha"];
export const HOME_SPOTS: Spot[] = SPOTS.filter((s) => HOME_SPOT_IDS.includes(s.id));

/** Dishes worth looking for. Descriptions are general knowledge, not claims about any restaurant. */
export const FOOD_GUIDE = [
  { id: "bara", name: "Bara", cuisine: "Newari", blurb: "A pan-fried lentil patty, often topped with egg or minced meat." },
  { id: "chatamari", name: "Chatamari", cuisine: "Newari", blurb: "A thin rice-flour crepe, often called Newari pizza." },
  { id: "choila", name: "Choila", cuisine: "Newari", blurb: "Spiced, grilled buffalo meat served cold, a classic Newar starter." },
  { id: "kwati", name: "Kwati", cuisine: "Newari", blurb: "A soup of mixed sprouted beans." },
  { id: "samay-baji", name: "Samay Baji", cuisine: "Newari", blurb: "A ceremonial platter built around beaten rice with several side dishes." },
  { id: "momo", name: "Momo", cuisine: "Nepali", blurb: "Dumplings, steamed or fried, with a spicy tomato chutney." },
  { id: "dal-bhat", name: "Dal bhat", cuisine: "Nepali", blurb: "Lentil soup, rice and seasonal sides, the everyday Nepali meal." },
  { id: "chiya", name: "Tea & cafés", cuisine: "Cafés", blurb: "Milk tea and coffee houses for a rest between sights." },
] as const;
export const FOOD_CUISINES = ["All", "Newari", "Nepali", "Cafés"] as const;
