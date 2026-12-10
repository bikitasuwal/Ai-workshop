import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceDetailPage from "@/components/heritage/PlaceDetailPage";
import { ADDITIONAL_HERITAGE_SITES } from "@/lib/additionalHeritage";

export const metadata: Metadata = {
  title: "Prachin Udashin Nanak Matha | Balaju Living Heritage",
  description:
    "Explore the living Bhu-Samadhi site and traditions of Prachin Udashin Nanak Matha.",
};

export default function NanakManthaPage() {
  const site = ADDITIONAL_HERITAGE_SITES.find(
    (item) => item.slug === "nanak-mantha"
  );
  if (!site) notFound();

  return <PlaceDetailPage site={site} />;
}
