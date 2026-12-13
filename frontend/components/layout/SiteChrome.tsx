"use client";

/**
 * components/layout/SiteChrome.tsx
 *
 * Wraps the site chrome (navbar, footer, Nani chatbot) around page content.
 * The /museum page is a self-contained full-screen experience (ported from the
 * HOC project's online museum): it has its own control row, language switch and
 * contact popup, so the site chrome is not rendered there.
 */

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/nani/Chatbot";

/** Pages that render without the site chrome. */
const CHROMELESS = new Set(["/museum"]);

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const chromeless = CHROMELESS.has(pathname);

  return (
    <>
      {!chromeless && <Navbar />}
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {!chromeless && <Footer />}
      {!chromeless && <Chatbot />}
    </>
  );
}
