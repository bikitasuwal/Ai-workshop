import type { Metadata, Viewport } from "next";
import { Yatra_One, Noto_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import ChatProvider from "@/components/chat/ChatProvider";
import SiteChrome from "@/components/layout/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { LanguageProvider } from "@/i18n/LanguageContext";

const yatra = Yatra_One({
  weight: "400",
  subsets: ["latin", "devanagari"],
  variable: "--font-yatra",
  display: "swap",
});
const body = Noto_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const deva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-deva",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Balaju Living Heritage | 22 Dhara & Pyatho Ajima",
  description:
    "A living archive of 22 Dhara (Baisdhara) and Pyatho Ajima in Balaju, Kathmandu: water, worship, Newar art and community.",
  // link previews (WhatsApp, Facebook, X) use the hero photograph
  openGraph: {
    title: "Balaju Living Heritage | 22 Dhara & Pyatho Ajima",
    description: "A living archive of 22 Dhara (Baisdhara) and Pyatho Ajima in Balaju, Kathmandu.",
    images: [{ url: "/images/22-dhara/architecture-overview.jpg", alt: "Balaju Living Heritage" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/images/22-dhara/architecture-overview.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#8b2e1f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${yatra.variable} ${body.variable} ${deva.variable}`}>
      <body>
        <LanguageProvider>
          <ChatProvider>
          {/* Accessibility: skip the navbar and land on the page content */}
          <SkipLink />
          {/* Navbar/footer/chatbot are skipped on chromeless pages (e.g. /museum). */}
          <SiteChrome>{children}</SiteChrome>
          </ChatProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
