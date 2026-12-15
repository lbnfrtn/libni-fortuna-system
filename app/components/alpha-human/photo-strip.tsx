"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photo } from "@/config/alpha-human-photos";
import { PhotoButton } from "./lightbox";
import { IconArrow } from "./icons";

/**
 * A row of training photos you can swipe (phone), scroll or step through with the arrows
 * (computer). It runs from the page's left margin out to the screen edge. Tapping a photo
 * opens the full album.
 */
export function PhotoStrip({ ids, tone = "cream" }: { ids: string[]; tone?: "cream" | "ink" }) {
  const ref = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const line = tone === "ink" ? "border-white/20 hover:border-ah-gold hover:text-ah-soft-gold" : "border-ah-taupe/40 hover:border-ah-ink";
  const cap = tone === "ink" ? "text-[#9d9384]" : "text-ah-taupe";

  return (
    <div>
      <ul ref={ref} className="ah-strip flex snap-x snap-mandatory gap-3 overflow-x-auto [--strip-h:250px] md:gap-5 md:[--strip-h:380px]">
        {ids.map((id) => {
          const p = photo(id);
          return (
            <li key={id} className="shrink-0 snap-start" style={{ width: `calc(var(--strip-h) * ${(p.w / p.h).toFixed(4)})` }}>
              <PhotoButton id={id} className="h-[var(--strip-h)] bg-ah-sand">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 680px, 450px" className="object-cover" />
              </PhotoButton>
              <p className={`mt-3 font-ah-display text-[10px] font-semibold uppercase tracking-[0.18em] md:text-[11px] md:tracking-[0.2em] ${cap}`}>
                {p.caption}
              </p>
            </li>
          );
        })}
      </ul>
      <div className="ah-wrap mt-6 flex items-center justify-between gap-4">
        <p className={`font-ah-display text-[11px] font-semibold uppercase tracking-[0.2em] ${cap}`}>
          <span className="md:hidden">Swipe · tap a photo to open</span>
          <span className="hidden md:inline">Tap a photo to open the album</span>
        </p>
        <div className="flex gap-3">
          <button type="button" onClick={() => step(-1)} disabled={atStart} aria-label="Scroll photos back" className={`grid h-11 w-11 place-items-center rounded-full border transition-[colors,opacity] disabled:opacity-30 ${line}`}>
            <IconArrow size={15} className="rotate-180" />
          </button>
          <button type="button" onClick={() => step(1)} disabled={atEnd} aria-label="Scroll photos forward" className={`grid h-11 w-11 place-items-center rounded-full border transition-[colors,opacity] disabled:opacity-30 ${line}`}>
            <IconArrow size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
