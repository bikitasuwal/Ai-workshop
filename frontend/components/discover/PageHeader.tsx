/** components/discover/PageHeader.tsx: the photo banner at the top of the discovery pages. */

export default function PageHeader({ eyebrow, title, sub, image }: { eyebrow: string; title: string; sub: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-wood px-4 pb-14 pt-32 text-cream sm:px-6 sm:pb-20 sm:pt-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wood via-wood/60 to-wood/40" />
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold">{eyebrow}</p>
        <h1 className="font-display mt-3 text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-cream/80 sm:text-lg">{sub}</p>
      </div>
    </section>
  );
}
