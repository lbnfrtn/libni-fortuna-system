"use client";
import { useEffect } from "react";

// After a Power Hour payment clears, the buyer should land straight on the
// Calendly booking page — no extra click (Libni, 2026-12-02). We still show a
// one-beat "payment received" confirmation first so they know it worked, then
// forward. The manual button on the page is the fallback if JS is off or the
// redirect is blocked.
export default function AutoBook({ href, delayMs = 1500 }: { href: string; delayMs?: number }) {
  useEffect(() => {
    const t = setTimeout(() => {
      window.location.href = href;
    }, delayMs);
    return () => clearTimeout(t);
  }, [href, delayMs]);
  return null;
}
