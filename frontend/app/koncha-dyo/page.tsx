import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceDetailPage from "@/components/heritage/PlaceDetailPage";
import { ADDITIONAL_HERITAGE_SITES } from "@/lib/additionalHeritage";

export const metadata: Metadata = {
  title: "Koncha Dyo | Balaju Living Heritage",
  description:
    "Explore the religious and cultural heritage of Koncha Dyo in Ward 16, Balaju.",
};

export default function KonchaDyoPage() {
  const site = ADDITIONAL_HERITAGE_SITES.find(
    (item) => item.slug === "koncha-dyo"
  );
  if (!site) notFound();

  return <PlaceDetailPage site={site} />;
}
