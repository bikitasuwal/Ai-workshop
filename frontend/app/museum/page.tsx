import type { Metadata } from "next";
import MuseumExperience from "./MuseumExperience";

export const metadata: Metadata = {
  title: "Ward No. 16 Online Museum | Balaju Living Heritage",
  description: "Explore the Ward No. 16 online museum: a 3D walk through the heritage sites of Balaju, Kathmandu.",
};

/**
 * The 3D online museum of Ward No. 16, ported from the HOC project (final-online-musuem branch)
 * as real source — not the old static bundle. It fills the whole screen: the site's navbar,
 * footer and chatbot are not rendered on this page (see components/layout/SiteChrome).
 */
export default function Museum() {
  return <MuseumExperience />;
}
