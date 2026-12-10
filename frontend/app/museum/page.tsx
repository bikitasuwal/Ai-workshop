import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ward No. 16 Online Museum | Balaju Living Heritage" };

/**
 * The 3D online museum of Ward No. 16 (Mhepi Ajima and Nanak Math), built in the HOC project
 * (npm run build:museum-embed) and copied unchanged into public/museum/. It runs inside a frame, so
 * its own styles and scripts never mix with this site's. Its links open the Ward 16 website in a new
 * tab; ?lang=ne in the frame's address starts it in Nepali.
 *
 * The museum fills the whole screen under the fixed navbar (4rem + its 1px gold line); the page has
 * no footer (Footer.tsx) and does not scroll.
 */
export default function Museum() {
  return (
    <section className="h-svh pt-[calc(4rem+1px)]">
      <iframe
        src="/museum/index.html"
        title="Ward No. 16 Online Museum"
        className="block h-full w-full border-0"
        allow="autoplay; fullscreen"
      />
    </section>
  );
}
