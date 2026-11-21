/* eslint-disable @next/next/no-img-element */
"use client";

import { Reveal } from "@/components/ui";

/** Full-width photo with a caption, used to break up long runs of text. */
export default function PhotoBand({
  src,
  alt,
  caption,
  position = "50% 50%",
}: {
  src: string;
  alt: string;
  caption: string;
  position?: string;
}) {
  return (
    <Reveal>
      <figure className="group relative -mx-4 overflow-hidden sm:mx-0 sm:rounded-3xl">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ objectPosition: position }}
          className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-80 lg:h-96"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wood/75 via-transparent to-transparent" aria-hidden />
        <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm font-medium text-cream sm:p-7 sm:text-base">
          {caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}
