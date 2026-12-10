import type { Metadata } from "next";
import MuseumEmbed from "./MuseumEmbed";

export const metadata: Metadata = { title: "Ward No. 16 Online Museum | Balaju Living Heritage" };

/**
 * The 3D online museum of Ward No. 16 (Mhepi Ajima and Nanak Math), built in the HOC project
 * (npm run build:museum-embed) and copied unchanged into public/museum/. It runs inside a frame, so
 * its own styles and scripts never mix with this site's. Its links open the Ward 16 website in a new
 * tab.
 *
 * Language follows the site's navbar (LanguageContext) via ?lang= passed to the embed.
 * The museum fills the whole screen under the fixed navbar (4rem + its 1px gold line); the page has
 * no footer (Footer.tsx) and does not scroll.
 */
export default function Museum() {
  return <MuseumEmbed />;
}
