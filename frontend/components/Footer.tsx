"use client";

/**
 * components/Footer.tsx: the dark site footer, kept to what a visitor needs:
 * who we are (name, one line, partner logo), where to go (the site's pages), the two heritage places, and a single
 * short note on respect, then the copyright bar. Every word comes from the i18n dictionaries (English and Nepali).
 */

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { places } from "@/lib/places";
import { useLanguage } from "@/i18n/LanguageContext";

const SITE_LINKS = [
  { href: "/", key: "home" },
  { href: "/places", key: "heritage" },
  { href: "/food", key: "food" },
  { href: "/stories", key: "stories" },
  { href: "/gallery", key: "gallery" },
  { href: "/museum", key: "museum" },
  { href: "/about", key: "about" },
  { href: "/sources", key: "sources" },
] as const;

const head = "text-[12px] font-semibold uppercase tracking-[0.28em] text-marigold";
const link = "inline-flex min-h-[34px] items-center text-[15px] text-cream/75 transition-colors hover:text-marigold";

export default function Footer() {
  const path = usePathname();
  const { t, isNepali } = useLanguage();
  // No footer on the admin pages, nor under the 3D museum (it fills the screen).
  if (path.startsWith("/admin") || path.startsWith("/museum")) return null;

  return (
    <footer className="bg-wood text-cream/80" aria-label={t("components.footer.label", "Site footer")}>
      <div className="h-px bg-gradient-to-r from-transparent via-marigold/50 to-transparent" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-5">
            <p className={head}>{t("home.hero.eyebrow")}</p>
            <Link href="/" className="font-display mt-3 inline-block text-3xl text-cream transition-colors hover:text-marigold">
              {t("common.siteTitle", "बालाजु सम्पदा")}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">{t("components.footer.intro")}</p>
            {/* Kathmandu Ward 16 and RatnaInTech partner logos (white backgrounds, so they sit on white tiles) */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-xl bg-white px-2.5 py-1.5 shadow-sm">
                <Image
                  src="/media/logo-ward16.png"
                  alt="Kathmandu Metropolitan City Ward 16"
                  width={359}
                  height={409}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div className="inline-flex h-12 items-center rounded-xl bg-white px-3 py-2 shadow-sm">
                <Image
                  src="/media/logo-ratnaintech.png"
                  alt="RatnaInTech"
                  width={1132}
                  height={243}
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <nav aria-label={t("components.footer.explore", "Explore")} className="lg:col-span-4 lg:col-start-7">
            <p className={head}>{t("components.footer.explore", "Explore")}</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 space-y-0.5 [&>li]:contents">
              {SITE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>{t(`nav.${l.key}`, l.key)}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("components.footer.sites", "Heritage sites")} className="lg:col-span-2">
            <p className={head}>{t("components.footer.sites", "Heritage sites")}</p>
            <ul className="mt-3 space-y-0.5">
              {places.map((p) => (
                <li key={p.id}>
                  <Link href={p.href} className={link}>{isNepali ? p.ne : p.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-cream/60">{t("components.footer.respectShort")}</p>
          <div className="mt-4 flex flex-col items-start justify-between gap-2 text-xs text-cream/55 sm:flex-row sm:items-center">
            <p>{t("components.footer.copyright", "© Balaju Living Heritage. A community archive.")}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex min-h-[44px] items-center gap-2 uppercase tracking-[0.18em] transition-colors hover:text-marigold"
            >
              {t("components.footer.backToTop", "Back to top")} <span aria-hidden>↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
