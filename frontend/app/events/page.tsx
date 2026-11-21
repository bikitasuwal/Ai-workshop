import type { Metadata } from "next";
import EventsView from "./EventsView";

export const metadata: Metadata = { title: "Festivals & Events | Balaju Living Heritage" };

export default function Events() {
  return <EventsView />;
}
