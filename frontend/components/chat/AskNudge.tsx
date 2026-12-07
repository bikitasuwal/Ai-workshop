"use client";

/**
 * components/chat/AskNudge.tsx: a small guide icon that belongs to one section of a page.
 *
 * It is the temple icon from the brand mark in a small round button, always quietly there: nothing pops up, nothing
 * is timed, nothing is announced; there is one per page. Its label is always visible beside it and says what it would ask the guide,
 * for example "Ask our guide how this place has changed". Pressing it opens the guide with `question` and the
 * section's context (or, with `href`, goes to that page instead, e.g. the Food page).
 * Put it inside a `relative` section and place it with `className` (or pass `inline` to let it sit in the page flow);
 * `tip` says which side the label opens on ("left" for icons near the right edge, "right" for icons near the left).
 */

import Link from "next/link";
import PagodaLogo from "@/components/ui/PagodaLogo";
import { useChat, type ChatContext } from "./ChatProvider";

export default function AskNudge({ id, text, question, context, href, inline = false, tip = "left", className = "" }: { id: string; text: string; question?: string; context: ChatContext; href?: string; inline?: boolean; tip?: "left" | "right"; className?: string }) {
  const { openChat } = useChat();

  const icon = (
    <span className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-marigold bg-brick shadow-lg transition duration-200 group-hover:scale-110 group-hover:bg-brick-deep group-focus-visible:scale-110">
      <PagodaLogo className="h-7 w-7" />
    </span>
  );
  const label = (
    <span
      role="tooltip"
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full bg-wood px-3.5 py-2 text-[12px] font-semibold leading-tight text-cream shadow-xl ring-1 ring-marigold/40 sm:whitespace-nowrap sm:text-[13px] ${tip === "left" ? "right-full mr-3" : "left-full ml-3"} w-max max-w-[11.5rem] sm:max-w-none`}
    >
      {text}
    </span>
  );
  const common = "group relative inline-flex rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold";

  return (
    <div data-nudge={id} className={`${inline ? "relative" : "absolute z-30"} ${className}`}>
      {href ? (
        <Link href={href} aria-label={text} className={common}>{icon}{label}</Link>
      ) : (
        <button type="button" aria-label={text} onClick={() => openChat({ question, context })} className={common}>{icon}{label}</button>
      )}
    </div>
  );
}
