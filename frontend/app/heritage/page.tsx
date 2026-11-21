import type { Metadata } from "next";
import HeritageView from "./HeritageView";

export const metadata: Metadata = { title: "Heritage Sites | Balaju Living Heritage" };

export default function Heritage() {
  return <HeritageView />;
}
