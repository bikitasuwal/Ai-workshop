import type { Metadata } from "next";
import PlacesView from "./PlacesView";

export const metadata: Metadata = {
  title: "Places — Balaju Living Heritage",
  description:
    "Explore six documented heritage places in Ward 16, Balaju, Kathmandu.",
};

export default function Places() {
  return <PlacesView />;
}
