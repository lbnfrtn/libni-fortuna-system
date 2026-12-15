"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { TRAINING_PHOTOS, photo } from "@/config/alpha-human-photos";
import { IconArrow, IconClose } from "./icons";

// Tap any training photo → it opens full screen; swipe / arrows / ← → go through the whole album
// (config/alpha-human-photos.ts), Esc or tapping outside closes. One <Lightbox /> lives in the
// Alpha Human layout; photos anywhere open it with <PhotoButton id="…">.

const EVENT = "ah-photo";

export function openPhoto(id: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: id }));
}

/** Wraps a photo so tapping it opens the album at that photo. Gives a gentle hover zoom. */
export function PhotoButton({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={() => openPhoto(id)} aria-label={`Open photo: ${photo(id).caption}`} className={`ah-zoom ${className}`}>
      {children}
      <span aria-hidden className="ah-zoom-chip">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}

export function Lightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const n = TRAINING_PHOTOS.length;

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback((step: number) => setIndex((i) => (i === null ? i : (i + step + n) % n)), [n]);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const i = TRAINING_PHOTOS.findIndex((p) => p.id === (e as CustomEvent<string>).detail);
      if (i < 0) return;
      returnTo.current = document.activeElement as HTMLElement | null;
      setIndex(i);
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      returnTo.current?.focus?.();
    };
  }, [open, close, go]);

  if (index === null) return null;
  const ph = TRAINING_PHOTOS[index];
  const next = TRAINING_PHOTOS[(index + 1) % n];
  const prevPh = TRAINING_PHOTOS[(index - 1 + n) % n];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Training photos"
      className="ah-lightbox fixed inset-0 z-[80] flex flex-col bg-[#121212] text-ah-cream"
      onClick={(e) => e.target === e.currentTarget && close()}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
      }}
    >
      <div className="flex items-center justify-between px-5 pt-4 md:px-8 md:pt-6">
        <p className="font-ah-display text-[11px] font-semibold tracking-[0.24em] text-[#9d9384]" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close photos"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-ah-gold hover:text-ah-soft-gold"
        >
          <IconClose size={18} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 md:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
        <Image
          key={ph.id}
          src={ph.src}
          alt={ph.alt}
          width={ph.w}
          height={ph.h}
          sizes="(min-width: 768px) 80vw, 100vw"
          priority
          className="ah-lightbox-img h-auto max-h-full w-auto max-w-full object-contain"
          style={{ maxHeight: "calc(100dvh - 170px)" }}
        />
        {/* Warm the neighbours so swiping feels instant. */}
        <div aria-hidden className="hidden">
          <Image src={next.src} alt="" width={next.w} height={next.h} sizes="(min-width: 768px) 80vw, 100vw" />
          <Image src={prevPh.src} alt="" width={prevPh.w} height={prevPh.h} sizes="(min-width: 768px) 80vw, 100vw" />
        </div>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="absolute left-4 hidden h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/30 transition-colors hover:border-ah-gold hover:text-ah-soft-gold md:grid"
        >
          <IconArrow size={16} className="rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className="absolute right-4 hidden h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/30 transition-colors hover:border-ah-gold hover:text-ah-soft-gold md:grid"
        >
          <IconArrow size={16} />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 pb-6 md:justify-center md:px-8 md:pb-8">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 md:hidden">
          <IconArrow size={15} className="rotate-180" />
        </button>
        <p className="text-center font-ah-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ah-soft-gold md:text-[12px]">{ph.caption}</p>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 md:hidden">
          <IconArrow size={15} />
        </button>
      </div>
    </div>
  );
}
