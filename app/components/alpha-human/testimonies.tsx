"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TESTIMONIES, TESTIMONIES_INTRO as T, clock, type Testimony } from "@/config/alpha-human-testimonies";
import { IMMERSIVE as P } from "@/config/alpha-human-immersive";
import { Display, Eyebrow } from "./blocks";
import { IconArrow, IconCheck, IconClose } from "./icons";

// Graduates' video testimonies (config/alpha-human-testimonies.ts). Each card shows the poster,
// their words and a short write-up; tapping it plays the video full screen (Vimeo player, loaded
// only on tap). Swipe row on phones, grid on computers; the last tile points to the next cohort.

function PlayMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className="translate-x-[1px]">
      <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
    </svg>
  );
}

export function Testimonies({ cta }: { cta: { href: string; label: string } }) {
  const [open, setOpen] = useState<Testimony | null>(null);

  return (
    <section className="ah-on-ink ah-sec bg-ah-ink text-ah-cream">
      <div className="ah-wrap grid gap-8 md:grid-cols-[1fr_1fr] md:items-end md:gap-16">
        <div>
          <Eyebrow>{T.eyebrow}</Eyebrow>
          <Display lines={T.title} className="mt-8" />
        </div>
        <p className="max-w-xl text-[16px] leading-[1.75] text-[#bfb6a8] md:justify-self-end">{T.lede}</p>
      </div>

      <ul className="ah-vids mt-14 md:mt-20">
        {TESTIMONIES.map((t) => (
          <li key={t.vimeo} className="ah-reveal">
            <button
              type="button"
              onClick={() => setOpen(t)}
              aria-label={`Play ${t.name}'s video, ${clock(t.seconds)}`}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#0d0d0d] text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- Vimeo's own poster */}
              <img
                src={t.poster}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                style={{ objectPosition: t.focus ?? "50% 45%" }}
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
              <span className="absolute top-4 right-4 rounded-full bg-black/45 px-2.5 py-1 font-ah-display text-[11px] font-semibold tracking-[0.14em] text-ah-cream backdrop-blur-sm">
                {clock(t.seconds)}
              </span>
              <span
                aria-hidden
                className="absolute right-5 bottom-5 grid h-14 w-14 place-items-center rounded-full border border-white/60 bg-black/25 text-ah-cream backdrop-blur-sm transition-colors duration-300 group-hover:border-ah-gold group-hover:bg-ah-gold group-hover:text-ah-ink"
              >
                <PlayMark />
              </span>
              <span className="absolute right-24 bottom-5 left-5">
                <span className="block font-ah-display text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ah-soft-gold">{t.theme}</span>
                <span className="mt-1.5 block font-ah-display text-[26px] leading-none font-semibold">{t.name}</span>
              </span>
            </button>
            <p className="mt-5 flex items-center gap-2.5 font-ah-display text-[12px] leading-snug font-semibold tracking-[0.02em] text-ah-soft-gold md:text-[12.5px]">
              <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ah-gold text-ah-ink">
                <IconCheck size={12} />
              </span>
              {T.credential}
            </p>
            {t.quote && (
              <blockquote className="mt-4 mb-3.5 font-ah-display text-[18px] leading-[1.45] font-light md:text-[19px]">
                <span aria-hidden className="mr-0.5 text-ah-gold">“</span>
                {t.quote}
                <span aria-hidden className="text-ah-gold">”</span>
              </blockquote>
            )}
            <p className={`${t.quote ? "" : "mt-4 "}text-[14.5px] leading-relaxed text-[#9d9384]`}>{t.story}</p>
          </li>
        ))}

        <li className="ah-reveal md:max-lg:col-span-2">
          <div className="flex h-full min-h-[22rem] flex-col justify-between border border-white/12 p-7 md:h-auto md:min-h-[18rem] md:p-9 lg:aspect-[4/5] lg:min-h-0">
            <div>
              <p className="ah-eyebrow">Next cohort</p>
              <p className="mt-5 font-ah-display text-[clamp(1.6rem,2.4vw,2rem)] leading-tight font-semibold">{P.cohort.dates}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#bfb6a8]">
                {P.cohort.place}
                <br />
                {P.cohort.formats}
              </p>
            </div>
            <div>
              <p className="max-w-[26ch] text-[15px] leading-relaxed text-[#bfb6a8]">{P.cohort.seats}.</p>
              <Link href={cta.href} className="ah-btn ah-btn-gold mt-6">
                {cta.label} <IconArrow />
              </Link>
            </div>
          </div>
        </li>
      </ul>
      <p className="ah-wrap mt-6 font-ah-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9d9384] md:hidden">
        Swipe for more · tap to watch
      </p>

      {open && <VideoPlayer t={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function VideoPlayer({ t, onClose }: { t: Testimony; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) closeRef.current?.focus();
  }, [mounted]);

  useEffect(() => {
    setMounted(true);
    const back = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      back?.focus?.();
    };
  }, [onClose]);

  if (!mounted) return null;
  const ratio = t.w / t.h;
  const src = `https://player.vimeo.com/video/${t.vimeo}?autoplay=1&title=0&byline=0&portrait=0&dnt=1&color=c99a5b`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t.name}'s video`}
      className="ah-lightbox fixed inset-0 z-[80] flex flex-col bg-[#121212] text-ah-cream"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ah-soft-gold">
          {t.name} · {t.theme}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-ah-gold hover:text-ah-soft-gold"
        >
          <IconClose size={18} />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-5 pb-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div
          className="relative bg-black"
          style={{ aspectRatio: `${t.w} / ${t.h}`, width: `min(calc(100vw - 40px), calc((100dvh - 120px) * ${ratio.toFixed(4)}), 1100px)` }}
        >
          <iframe
            src={src}
            title={`${t.name}'s testimony`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    </div>,
    // Inside the Alpha Human wrapper so it keeps the section's fonts and colours.
    document.querySelector(".ah") ?? document.body,
  );
}
