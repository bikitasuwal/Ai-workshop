import type { Metadata } from "next";
import FoodView from "./FoodView";

export const metadata: Metadata = { title: "Foods & Restaurants | Balaju Living Heritage" };

export default function Food() {
  return <FoodView />;
}
