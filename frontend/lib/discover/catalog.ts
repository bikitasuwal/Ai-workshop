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

export const spotById = (id: string) => SPOTS.find((s) => s.id === id);
export const HERITAGE_CATEGORIES = Array.from(new Set(SPOTS.map((s) => s.category)));

/** Default start of the planner and the "home base" of this archive. */
export const BASE = { name: "22 Dhara, Balaju", lat: dhara.lat, lng: dhara.lng };

/** Story frames: local photographs of the Balaju sites. */
export type StoryFrame = { image?: string; caption: string };
export type Story = { id: string; title: string; spotId: string; cover?: string; frames: StoryFrame[] };

export const LOCAL_STORIES: Story[] = [
  {
    id: "s-dhara", title: "22 Dhara", spotId: "dhara", cover: "/images/22-dhara/spouts-row.jpg",
    frames: [
      { image: "/images/22-dhara/hero.jpg", caption: "Twenty-two stone spouts beside the Nagarjun forest." },
      { image: "/images/22-dhara/makara-carving.jpg", caption: "Makara carvings guard the water." },
      { image: "/images/22-dhara/heritage-garden.jpg", caption: "The park complex around the spouts." },
      { image: "/images/22-dhara/baisdhara-mela.jpg", caption: "The Baisdhara fair brings bathers and devotees." },
    ],
  },
  {
    id: "s-ajima", title: "Pyatho Ajima", spotId: "ajima", cover: "/images/pyatho-ajima/temple-front.jpg",
    frames: [
      { image: "/images/pyatho-ajima/hero.jpg", caption: "A protective mother-goddess shrine in the park." },
      { image: "/images/pyatho-ajima/timber-struts.jpg", caption: "Carved timber struts under the tiered roof." },
      { image: "/images/pyatho-ajima/ritual-worship.jpg", caption: "Daily worship at the shrine." },
    ],
  },
  {
    id: "s-festivals", title: "Festivals", spotId: "dhara", cover: "/images/culture/festivals.jpg",
    frames: [
      { image: "/images/culture/festivals.jpg", caption: "Lamps, water and worship mark the festival calendar." },
      { image: "/images/culture/community.jpg", caption: "Community gatherings keep traditions alive." },
    ],
  },
  {
    id: "s-craft", title: "Newar craft", spotId: "ajima", cover: "/images/culture/architecture.jpg",
    frames: [{ image: "/images/culture/architecture.jpg", caption: "Brick, timber and carved detail: the Newar building tradition." }],
  },
];

/** Reference sites that get a story built from their live Wikipedia photo and summary. */
export const WIKI_STORY_SPOTS = ["swayambhunath", "boudhanath", "pashupatinath", "patan-durbar", "bhaktapur-durbar", "kathmandu-durbar"];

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
