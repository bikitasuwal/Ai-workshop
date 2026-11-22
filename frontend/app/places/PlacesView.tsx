"use client";

/**
 * app/places/PlacesView.tsx — client body of /places.
 * Six compact photo cards, four per row on wide screens, three on laptops: the two documented places (each opens its own page,
 * /dhara and /ajima) and four "coming soon" places that have no page yet.
 * The server wrapper (page.tsx) owns the `metadata` export.
 */

import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/components/ui/PageLayout";
import { Reveal } from "@/components/ui";
import { places } from "@/lib/places";
import { useLanguage } from "@/i18n/LanguageContext";

/** Places that are planned but not documented yet: a name and a placeholder, nothing to open. */
const COMING_SOON = [
  { en: "Mephi Temple", ne: "म्हेपी मन्दिर" },
  { en: "Nanak Mantha", ne: "नानक मन्था" },
  { en: "Siddhi Ganesh Temple", ne: "सिद्धि गणेश मन्दिर" },
  { en: "Koncha Dyo", ne: "कोन्छा द्यो" },
];

export default function PlacesView() {
  const { t, isNepali } = useLanguage();

  return (
    <PageLayout variant="default">
      <h1 className="sr-only">{isNepali ? "सम्पदा स्थलहरू" : "Heritage places of Ward 16"}</h1>
      <Reveal>
        <p className="mx-auto max-w-xl text-center text-wood/80">{t("pages.places.intro")}</p>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
        {places.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <Link
              href={p.href}
              className="wood-frame group relative flex h-full flex-col overflow-hidden rounded-2xl bg-cream transition-shadow hover:shadow-lg active:scale-[0.99]"
            >
              {/* Photo */}
              <div className="relative aspect-[3/2] overflow-hidden bg-wood">
                <Image
                  src={p.photo}
                  alt={t(`placeCopy.${p.id}.photoAlt`, p.photoAlt)}
                  fill
                  priority
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood/70 via-transparent to-wood/20" aria-hidden />
              </div>

              {/* Text */}
              <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <p className="font-deva text-[11px] font-semibold text-vermilion">{p.neLong}</p>
                <h2 className="font-display mt-0.5 text-base leading-snug text-wood sm:text-lg">{isNepali ? p.ne : p.name}</h2>
                <div className="my-2 h-px w-8 bg-marigold" aria-hidden />
                <p className="line-clamp-2 flex-1 text-[13px] leading-[1.55] text-wood/80">
                  {t(`placeCopy.${p.id}.summary`, p.summary)}
                </p>
                <span className="mt-2 inline-flex min-h-[36px] items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.18em] text-brick transition-colors group-hover:text-brick-deep">
                  {t("components.placeCard.discover", "Discover")} <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}

        {COMING_SOON.map((nm, i) => {
          const name = isNepali ? nm.ne : nm.en;
          return (
          <Reveal key={nm.en} delay={(places.length + i) * 0.08}>
            {/* not a link: these places have no page yet */}
            <div className="wood-frame relative flex h-full flex-col overflow-hidden rounded-2xl bg-cream" aria-label={`${name}, ${t("pages.places.comingSoon", "Coming soon")}`}>
              <div className="relative aspect-[3/2] overflow-hidden bg-wood">
                {/* plain brand background: no picture yet */}
                <div className="absolute inset-0 bg-gradient-to-br from-brick to-wood" aria-hidden />
                <div className="lattice absolute inset-0 opacity-[0.12]" aria-hidden />
                <span className="absolute left-2 top-2 bg-marigold px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-wood">
                  {t("pages.places.comingSoon", "Coming soon")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <h2 className="font-display text-base leading-snug text-wood sm:text-lg">{name}</h2>
                <div className="my-2 h-px w-8 bg-marigold" aria-hidden />
                <p className="line-clamp-2 flex-1 text-[13px] leading-[1.55] text-wood/60">{t("pages.places.comingSoonBody", "Photographs and the story of this place are on the way.")}</p>
              </div>
            </div>
          </Reveal>
          );
        })}
      </div>
    </PageLayout>
  );
}
