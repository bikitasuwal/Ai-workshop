"use client";

/**
 * components/chat/ChatProvider.tsx: compatibility shim.
 *
 * The old AI chat panel has been replaced by Nani (components/nani/Chatbot.tsx),
 * the tap-only heritage guide from the ward-16-heritage site. This file only keeps
 * the useChat()/ChatContext API alive so existing <AskNudge> and <AskButton>
 * entry points keep working: openChat() fires the same "open-chat" window event
 * that Nani listens for, so those buttons now open her chat.
 */

import { createContext, useContext, type ReactNode } from "react";

/** Where the visitor is. `place` and `section` steered the old AI answers; Nani ignores them. */
export type ChatContext = { place?: "dhara" | "ajima"; section?: string; label?: string };

type Ctl = {
  mode: "closed";
  openChat: (o?: { question?: string; context?: ChatContext }) => void;
  hasConversation: boolean;
};

const ChatCtx = createContext<Ctl>({
  mode: "closed",
  openChat: (o) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-chat", { detail: { question: o?.question } }));
    }
  },
  hasConversation: false,
});

export const useChat = () => useContext(ChatCtx);

/** No provider state is needed any more; kept so old imports of the default export still work. */
export default function ChatProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
