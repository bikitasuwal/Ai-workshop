import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ward No. 16 Online Museum | Balaju Living Heritage" };

/**
 * The 3D online museum of Ward No. 16 (Mhepi Ajima and Nanak Math), built in the HOC project
 * (npm run build:museum-embed) and copied unchanged into public/museum/. It runs inside a frame, so
 * its own styles and scripts never mix with this site's. Its links open the Ward 16 website in a new
 * tab; ?lang=ne in the frame's address starts it in Nepali.
 */
export default function Museum() {
  return (
    <section className="px-4 py-6">
      <iframe
        src="/museum/index.html"
        title="Ward No. 16 Online Museum"
        className="block h-[80svh] min-h-[28rem] w-full rounded-lg border-0"
        allow="autoplay; fullscreen"
      />
    </section>
  );
}
