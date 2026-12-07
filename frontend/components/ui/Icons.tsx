/**
 * components/ui/Icons.tsx: small line icons (inline SVG, they take the text colour) used instead of emoji.
 * Usage: <Icon name="pin" className="h-4 w-4" />
 */

const PATHS = {
  // fork and knife
  food: (
    <>
      <path d="M6 3v6a3 3 0 0 0 6 0V3" />
      <path d="M9 3v18" />
      <path d="M18 21V3c-2.2 1.6-3.5 4.4-3.5 8H18" />
    </>
  ),
  // tiered temple roof
  temple: (
    <>
      <path d="M12 2v3" />
      <path d="M9 9h6l-1.2-4h-3.6z" />
      <path d="M6.5 13.5h11L16 9H8z" />
      <path d="M4 18h16l-2.2-4.5H6.2z" />
      <path d="M7 18v3M17 18v3M5 21h14" />
    </>
  ),
  // oil lamp (diya) with flame
  lamp: (
    <>
      <path d="M12 3c2.4 2.4 3 4.3 0 7-3-2.7-2.4-4.6 0-7z" />
      <path d="M3.5 13h17c0 4-3.6 7-8.5 7s-8.5-3-8.5-7z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  spark: <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M7 17L17 7M9 7h8v8" />,
} as const;

export type IconName = keyof typeof PATHS;

/** Raw markup for the same icons, for places that build DOM by hand (Leaflet map pins). */
export const ICON_MARKUP: Record<"food" | "star", string> = {
  food: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v6a3 3 0 0 0 6 0V3"/><path d="M9 3v18"/><path d="M18 21V3c-2.2 1.6-3.5 4.4-3.5 8H18"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
};

export default function Icon({ name, className = "h-5 w-5", strokeWidth = 1.8 }: { name: IconName; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
