/**
 * augment-museum-gallery.mjs
 *
 * One-off: fills each museum wing with the site's own gallery photos (lib/gallery.ts)
 * and wires real links now that destinations are known.
 *
 * - Appends gallery photos (type "photo", site albums only — "visitors" skipped) to
 *   lib/museum/museum-data.json for both languages, using the gallery caption as alt text.
 * - Adds `href` to each entry of `sites` (the site's own page) and `exhibit.wings`.
 * - Adds `labels.exit` (the exit-museum button) in EN and NE.
 *
 * Run from frontend/:  node scripts/augment-museum-gallery.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { imageSize } from "image-size";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const gallerySrc = readFileSync(join(root, "lib/gallery.ts"), "utf8");
const dataPath = join(root, "lib/museum/museum-data.json");
const data = JSON.parse(readFileSync(dataPath, "utf8"));

/** Ai-workshop gallery album → museum site slug. */
const ALBUM_TO_SITE = {
  dhara: "22-dhara",
  ajima: "pyatho-ajima",
  "nanak-math": "nanak-math",
  "mhepi-ajima": "mhepi-ajima",
  "siddhi-ganesh": "siddhi-ganesh",
  "koncha-dyo": "koncha-dyo",
};

/** Site slug → its page on this site (same mapping as the Nani chatbot). */
const SITE_HREF = {
  "mhepi-ajima": "/mhepi-ajima",
  "nanak-math": "/nanak-mantha",
  "koncha-dyo": "/koncha-dyo",
  "22-dhara": "/dhara",
  "pyatho-ajima": "/ajima",
  "siddhi-ganesh": "/siddhi-ganesh",
};

const EXIT_LABEL = { en: "Exit Museum", ne: "संग्रहालयबाट बाहिरिनुहोस्" };

// ---- Extract MediaItem entries from lib/gallery.ts -------------------------------
// Object literals start with `{ id: "…"`; brace-match to the entry's closing brace,
// then pull each field with its own pattern (field order/format varies).
const items = [];
const startRe = /\{\s*id:\s*"/g;
let sm;
while ((sm = startRe.exec(gallerySrc))) {
  let depth = 0;
  let end = -1;
  for (let i = sm.index; i < gallerySrc.length; i++) {
    const ch = gallerySrc[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  if (end === -1) continue;
  const block = gallerySrc.slice(sm.index, end + 1);
  const field = (name) => block.match(new RegExp(`${name}:\\s*"((?:[^"\\\\]|\\\\.)*)"`))?.[1];
  const caption = block.match(/caption:\s*\{([\s\S]*?)\}/)?.[1] ?? "";
  const capEn = caption.match(/en:\s*"((?:[^"\\]|\\.)*)"/)?.[1];
  const capNe = caption.match(/ne:\s*"((?:[^"\\]|\\.)*)"/)?.[1];
  if (!field("album") || !field("type") || !field("src") || capEn === undefined || capNe === undefined) continue;
  items.push({
    id: field("id"),
    album: field("album"),
    type: field("type"),
    src: field("src"),
    en: capEn,
    ne: capNe,
    placeholder: /placeholder:\s*true/.test(block),
  });
  startRe.lastIndex = end + 1;
}
console.log(`gallery items parsed: ${items.length}`);

const unescape = (s) => s.replace(/\\"/g, '"').replace(/\\n/g, "\n");

// ---- Append gallery photos -------------------------------------------------------
let added = 0;
for (const lang of ["en", "ne"]) {
  const photos = data[lang].photos;
  const have = new Set(photos.map((p) => p.thumb.src));
  for (const item of items) {
    if (item.type !== "photo" || item.placeholder) continue;
    const site = ALBUM_TO_SITE[item.album];
    if (!site || have.has(item.src)) continue;
    const file = join(root, "public", item.src);
    let width = 0;
    let height = 0;
    try {
      const size = imageSize(readFileSync(file));
      width = size.width;
      height = size.height;
    } catch (err) {
      console.warn(`skip ${item.src}: ${err.message}`);
      continue;
    }
    photos.push({
      site,
      alt: unescape(item[lang]),
      thumb: { src: item.src, width, height, srcSet: `${item.src} ${width}w` },
      full: [{ src: item.src, width, height }],
    });
    have.add(item.src);
    added++;
  }
}
console.log(`photos appended (per language): ${added}`);

// ---- Real links ------------------------------------------------------------------
for (const lang of ["en", "ne"]) {
  for (const site of data[lang].sites) {
    if (SITE_HREF[site.slug]) site.href = SITE_HREF[site.slug];
  }
  for (const wing of data[lang].exhibit.wings) {
    if (SITE_HREF[wing.slug]) wing.href = SITE_HREF[wing.slug];
  }
  data[lang].labels.exit = EXIT_LABEL[lang];
}

writeFileSync(dataPath, JSON.stringify(data));
console.log("museum-data.json updated");
