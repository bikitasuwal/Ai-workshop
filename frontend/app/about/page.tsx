import type { Metadata } from "next";
import AboutView from "./AboutView";

export const metadata: Metadata = { title: "About us | Balaju Living Heritage" };

export default function About() {
  return <AboutView />;
}
