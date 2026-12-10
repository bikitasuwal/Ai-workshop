
"use client";

/**
 * app/places/PlacesView.tsx — client body of /places.
 * Six documented heritage places, with a detail page for each.
 * The server wrapper (page.tsx) owns the metadata export.
 */

import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/components/ui/PageLayout";
import { Reveal } from "@/components/ui";
import { places } from "@/lib/places";
import { useLanguage } from "@/i18n/LanguageContext";
import { ADDITIONAL_HERITAGE_SITES } from "@/lib/additionalHeritage";

const ADDITIONAL_SITE_COVERS: Record<string, { src: string; alt: string }> = {
  "nanak-mantha": {
    src: "/images/nanak-math/album-cover.jpg.jpg",
    alt: "Nanak Math",
  },
  "koncha-dyo": {
    src: "/images/koncha-dyo/Koncha%20Dyo1.jpeg",
    alt: "Koncha Dyo",
  },
  "siddhi-ganesh": {
    src: "/images/siddhi-ganesh/Siddhi%20Ganesh%201.jpeg",
    alt: "Siddhi Ganesh Temple",
  },
  "mhepi-ajima": {
    src: "/images/mhepi-ajima/album-cover.jpg.jpg",
    alt: "Mhepi Ajima",
  },
};

export default function PlacesView() {
  const { t, isNepali } = useLanguage();

  return (
    <PageLayout variant="default">
      <h1 className="sr-only">
        {isNepali ? "सम्पदा स्थलहरू" : "Heritage places of Ward 16"}
      </h1>

      <Reveal>
        <p className="mx-auto max-w-xl text-center text-wood/80">
          {t("pages.places.intro")}
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
        {/* Existing heritage places */}
        {places.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <Link
              href={p.href}
              className="wood-frame group relative flex h-full flex-col overflow-hidden rounded-2xl bg-cream transition-shadow hover:shadow-lg active:scale-[0.99]"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-wood">
                <Image
                  src={p.photo}
                  alt={t(`placeCopy.${p.id}.photoAlt`, p.photoAlt)}
                  fill
                  priority
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-wood/70 via-transparent to-wood/20"
                  aria-hidden
                />
              </div>

              <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <p className="font-deva text-[11px] font-semibold text-vermilion">
                  {p.neLong}
                </p>
                <h2 className="font-display mt-0.5 text-base leading-snug text-wood sm:text-lg">
                  {isNepali ? p.ne : p.name}
                </h2>
                <div className="my-2 h-px w-8 bg-marigold" aria-hidden />
                <p className="line-clamp-2 flex-1 text-[13px] leading-[1.55] text-wood/80">
                  {t(`placeCopy.${p.id}.summary`, p.summary)}
                </p>
                <span className="mt-2 inline-flex min-h-[36px] items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.18em] text-brick transition-colors group-hover:text-brick-deep">
                  {t("components.placeCard.discover", "Discover")}
                  <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}

        {ADDITIONAL_HERITAGE_SITES.map((site, i) => (
          <Reveal key={site.slug} delay={(places.length + i) * 0.08}>
            <Link
              href={`/${site.slug}`}
              className="wood-frame group relative flex h-full flex-col overflow-hidden rounded-2xl bg-cream transition-shadow hover:shadow-lg active:scale-[0.99]"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-wood">
                <Image
                  src={ADDITIONAL_SITE_COVERS[site.slug].src}
                  alt={ADDITIONAL_SITE_COVERS[site.slug].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-wood/70 via-transparent to-wood/20"
                  aria-hidden
                />
              </div>

              <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <h2 className="font-display text-base leading-snug text-wood sm:text-lg">
                  {isNepali ? site.name.ne : site.name.en}
                </h2>
                <div className="my-2 h-px w-8 bg-marigold" aria-hidden />
                <p className="line-clamp-2 flex-1 text-[13px] leading-[1.55] text-wood/80">
                  {isNepali ? site.intro.ne : site.intro.en}
                </p>
                <span className="mt-2 inline-flex min-h-[36px] items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.18em] text-brick transition-colors group-hover:text-brick-deep">
                  {t("components.placeCard.discover", "Discover")}
                  <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </PageLayout>
  );
}
