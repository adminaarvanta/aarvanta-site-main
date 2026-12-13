"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Floating gold chat button, hidden on the contact page itself. */
export default function ChatBubble() {
  const pathname = usePathname() ?? "/";
  if (pathname.replace(/\/$/, "") === "/contact") return null;
  return (
    <Link href="/contact" className="cx-chat" aria-label="Chat with us">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M4 3h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3.5V14H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      </svg>
    </Link>
  );
}
