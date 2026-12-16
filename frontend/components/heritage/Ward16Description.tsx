
"use client";

/**
 * components/heritage/Ward16Description.tsx
 *
 * Ward 16 heritage and geographical description.
 * Includes bilingual content, narration, heritage imagery and gallery link.
 */

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "@/components/ui";
import NarrateButton from "@/components/ui/NarrateButton";

interface Ward16DescriptionProps {
  variant?: "home" | "dhara";
}

export default function Ward16Description({
  variant = "home",
}: Ward16DescriptionProps) {
  const { isNepali } = useLanguage();
  const tr = (en: string, ne: string) => (isNepali ? ne : en);

  const intro = tr(
    "Ward No. 16 is the largest ward of Kathmandu Metropolitan City in terms of geographical area. Situated in the northwestern part of Kathmandu, it represents a diverse landscape where historic settlements, traditional neighbourhoods, religious landmarks, green spaces and modern urban development coexist. The ward encompasses well-known localities such as Balaju, Mhepi, Nayabazar, Paknajol and Sorakhutte, each contributing to its distinctive social and cultural identity. Its geographical setting connects densely populated urban neighbourhoods with the greener foothills and forested surroundings of the Nagarjun region.",
    "काठमाडौँ महानगरपालिकाको वडा नं. १६ भौगोलिक क्षेत्रफलका आधारमा महानगरपालिकाको सबैभन्दा ठूलो वडा हो। काठमाडौँको उत्तर-पश्चिमी भागमा अवस्थित यस वडामा ऐतिहासिक बस्ती, परम्परागत टोल, धार्मिक सम्पदा, हरित क्षेत्र र आधुनिक सहरी विकासको सुन्दर संयोजन पाइन्छ। यस वडाभित्र बालाजु, म्हेपी, नयाँबजार, पकनाजोल र सोह्रखुट्टे लगायतका परिचित स्थानहरू पर्दछन्। यी प्रत्येक स्थानले वडाको विशिष्ट सामाजिक तथा सांस्कृतिक पहिचान निर्माण गर्न योगदान पुर्‍याएका छन्। यहाँको भौगोलिक अवस्थिति घना सहरी बस्तीहरूलाई नागार्जुन क्षेत्रका हरियाली फेदी तथा वनजङ्गलसँग जोड्दछ।"
  );

  const natureHead = tr(
    "Natural Landscape and Forests",
    "प्राकृतिक वातावरण र वनजङ्गल"
  );

  const nature = tr(
    "One of the remarkable aspects of this area is its natural environment. The nearby Nagarjun and Raniban forest landscapes, associated with the wider Shivapuri-Nagarjun National Park ecosystem, are known for their rich vegetation, woodland habitats and biodiversity. Oak, pine and rhododendron are among the characteristic trees found in this broader forest landscape. These green spaces contribute to environmental balance, support wildlife habitats and provide opportunities for walking, recreation and nature exploration.",
    "यस क्षेत्रको अर्को उल्लेखनीय विशेषता यसको प्राकृतिक वातावरण हो। नजिकै रहेका नागार्जुन र रानीवनका वन क्षेत्रहरू विस्तृत शिवपुरी–नागार्जुन राष्ट्रिय निकुञ्जको पारिस्थितिक प्रणालीसँग सम्बन्धित छन्। यी वनहरू विभिन्न वनस्पति, प्राकृतिक बासस्थान र जैविक विविधताका लागि परिचित छन्। यस विस्तृत वन क्षेत्रमा बाँझ, सल्ला र लालीगुराँस लगायतका रुखहरू पाइन्छन्। यस्ता हरित क्षेत्रहरूले वातावरणीय सन्तुलन कायम राख्न, वन्यजन्तुको बासस्थान संरक्षण गर्न तथा पदयात्रा र प्रकृति अवलोकनका अवसर प्रदान गर्न महत्त्वपूर्ण भूमिका खेल्छन्।"
  );

  const parkHead = tr(
    "Balaju Park and Water Heritage",
    "बालाजु उद्यान र जलसम्पदा"
  );

  const park = tr(
    "Balaju Park is another significant green space, combining gardens, open areas, historic water features and public recreational facilities. Its most recognised landmark, Balaju Baisdhara (22 Dhara), features historic stone water spouts and remains an important destination for religious observances, traditional gatherings and the annual Baisdhara Mela.",
    "बालाजु उद्यान यस क्षेत्रको अर्को महत्त्वपूर्ण हरित क्षेत्र हो, जहाँ बगैँचा, खुला स्थान, ऐतिहासिक जल संरचना र मनोरञ्जनका सुविधाहरू रहेका छन्। यहाँको प्रसिद्ध सम्पदा बालाजु बाइसधारा (२२ धारा) हो। ऐतिहासिक ढुङ्गेधाराहरूका लागि परिचित यो स्थल धार्मिक गतिविधि, परम्परागत जमघट तथा वार्षिक बाइसधारा मेलाको महत्त्वपूर्ण केन्द्रका रूपमा रहेको छ।"
  );

  const heritageHead = tr(
    "Religious and Cultural Heritage",
    "धार्मिक तथा सांस्कृतिक सम्पदा"
  );

  const heritage = tr(
    "The ward is equally significant for its cultural and religious heritage. Mhepi Temple, Siddhi Ganesh Temple, Sorakhutte Ganeshthan and numerous neighbourhood shrines reflect generations of religious traditions. Traditional Newar courtyards, festivals, jatras, Guthi traditions and community practices further enrich its cultural identity.",
    "धार्मिक तथा सांस्कृतिक सम्पदाका दृष्टिले पनि यस वडाको विशेष महत्त्व छ। म्हेपी मन्दिर, सिद्धि गणेश मन्दिर, सोह्रखुट्टे गणेशस्थान तथा विभिन्न स्थानीय देवस्थलहरूले पुस्तौँदेखिका धार्मिक परम्पराहरूलाई प्रतिबिम्बित गर्दछन्। परम्परागत नेवार चोक, जात्रा, पर्व, गुठी परम्परा तथा सामुदायिक अभ्यासहरूले यहाँको सांस्कृतिक पहिचानलाई अझ समृद्ध बनाएका छन्।"
  );

  const urbanHead = tr(
    "Urban Development and Community Life",
    "सहरी विकास र सामुदायिक जीवन"
  );

  const urban = tr(
    "Alongside its historical and natural character, Ward 16 continues to experience urban transformation through expanding residential settlements, commercial centres, educational institutions and transportation networks. Today, the ward represents a distinctive meeting point of nature, heritage and modern urban life. Protecting its forests, water resources, historic landmarks and traditional communities while promoting sustainable development remains essential to preserving its identity for future generations.",
    "ऐतिहासिक र प्राकृतिक पहिचानसँगै वडा नं. १६ ले निरन्तर सहरी परिवर्तनको अनुभव गरिरहेको छ। विस्तार हुँदै गएका आवासीय बस्ती, व्यापारिक केन्द्र, शैक्षिक संस्था तथा यातायात सञ्जालले यसको आधुनिक विकासलाई प्रतिबिम्बित गर्दछन्। आज यो वडा प्रकृति, सम्पदा र आधुनिक सहरी जीवनबीचको विशिष्ट संगम बनेको छ। वनजङ्गल, जलस्रोत, ऐतिहासिक सम्पदा तथा परम्परागत समुदायहरूको संरक्षण गर्दै दिगो विकासलाई प्रवर्द्धन गर्नु भावी पुस्ताका लागि यसको मौलिक पहिचान जोगाउन आवश्यक छ।"
  );

  const noteHead = tr("22 Dhara in Ward 16", "वडा नं. १६ मा २२ धारा");

  const note = tr(
    "Balaju Baisdhara is one of the most recognised heritage landmarks of Ward 16, connecting the area's traditional water heritage with its religious and cultural identity.",
    "बालाजु बाइसधारा वडा नं. १६ को सबैभन्दा परिचित सम्पदाहरूमध्ये एक हो, जसले यस क्षेत्रको परम्परागत जलसम्पदालाई धार्मिक तथा सांस्कृतिक पहिचानसँग जोड्दछ।"
  );

  const narration = [
    tr("Ward 16.", "वडा नं. १६।"),
    intro,
    natureHead + ".",
    nature,
    parkHead + ".",
    park,
    heritageHead + ".",
    heritage,
    urbanHead + ".",
    urban,
    ...(variant === "dhara" ? [noteHead + ".", note] : []),
  ].join(" ");

  return (
    <section className="space-y-8">
      <Reveal className="space-y-2 text-center">
        <h2 className="font-display text-3xl font-bold text-brick sm:text-4xl">
          {variant === "dhara"
            ? tr(
                "22 Dhara in the Geography & Heritage of Ward 16",
                "वडा नं. १६ को भूगोल र सम्पदामा २२ धारा"
              )
            : tr(
                "A Tapestry of History, Faith and Neighbourhood Life",
                "इतिहास, आस्था र स्थानीय जीवनको संगम · वडा १६"
              )}
        </h2>

        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-wood/80 sm:text-base">
          {variant === "dhara"
            ? tr(
                "Discover the water heritage, cultural significance and surroundings of 22 Dhara.",
                "२२ धाराको जलसम्पदा, सांस्कृतिक महत्त्व र वरपरको वातावरणबारे जान्नुहोस्।"
              )
            : tr(
                "Discover the geography, natural landscapes, heritage and communities of Ward 16.",
                "वडा नं. १६ को भूगोल, प्राकृतिक वातावरण, सम्पदा र समुदायबारे जान्नुहोस्।"
              )}
        </p>
      </Reveal>

      <div className="w-full">
        <Reveal>
          <article className="wood-frame flow-root space-y-4 rounded-3xl bg-paper p-6 text-wood shadow-sm sm:p-8">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 border-b border-wood/15 pb-3">
              <span className="font-display text-xl text-marigold">◈</span>

              <h3 className="font-display text-2xl font-bold text-brick">
                {tr("Ward No. 16", "वडा नं. १६")}
              </h3>

              <span className="font-deva text-lg text-wood/70">
                काठमाडौँ महानगरपालिका
              </span>

              <NarrateButton
                text={narration}
                className="ml-auto self-center"
              />
            </div>

            <figure className="mx-auto w-full max-w-xs sm:float-right sm:mb-3 sm:ml-6 sm:mt-1 sm:w-64 lg:w-72">
              <div className="wood-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-wood shadow-sm">
                <Image
                  src="/images/22-dhara/hero.jpg"
                  alt={tr(
                    "The 22 stone water spouts of Balaju Baisdhara",
                    "बालाजु बैसधाराका २२ वटा ढुङ्गेधाराहरू"
                  )}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 288px"
                />
              </div>

              <figcaption className="mt-2 text-center">
                <Link
                  href="/gallery/dhara"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-teal underline-offset-4 hover:underline"
                >
                  {tr("Explore more photos", "थप तस्बिरहरू हेर्नुहोस्")}
                  <span aria-hidden>→</span>
                </Link>
              </figcaption>
            </figure>

            <p className="text-justify text-sm leading-relaxed text-wood/90 hyphens-auto">
              {intro}
            </p>

            <h4 className="font-display pt-2 text-base font-bold text-brick">
              {natureHead}
            </h4>

            <p className="text-justify text-sm leading-relaxed text-wood/90 hyphens-auto">
              {nature}
            </p>

            <h4 className="font-display pt-2 text-base font-bold text-brick">
              {parkHead}
            </h4>

            <p className="text-justify text-sm leading-relaxed text-wood/90 hyphens-auto">
              {park}
            </p>

            <h4 className="font-display pt-2 text-base font-bold text-brick">
              {heritageHead}
            </h4>

            <p className="text-justify text-sm leading-relaxed text-wood/90 hyphens-auto">
              {heritage}
            </p>

            <h4 className="font-display pt-2 text-base font-bold text-brick">
              {urbanHead}
            </h4>

            <p className="text-justify text-sm leading-relaxed text-wood/90 hyphens-auto">
              {urban}
            </p>

            {variant === "dhara" && (
              <div className="rounded-2xl border border-teal/30 bg-teal/10 p-4 text-xs leading-relaxed text-teal-deep">
                <strong>{noteHead}:</strong> {note}
              </div>
            )}
          </article>
        </Reveal>
      </div>
    </section>
  );
}
