"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { IMMERSIVE, IMMERSIVE_CHECKOUT } from "@/config/alpha-human-immersive";
import { IconArrow, IconCheck } from "./icons";
import { Shot } from "./shot";

/** Arrow keys move between tabs (WAI-ARIA tabs pattern). */
function useTabKeys(count: number, set: (i: number) => void, current: number) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (current + step + count) % count;
    set(next);
    refs.current[next]?.focus();
  };
  return { refs, onKeyDown };
}

/** "Where it shows up": five areas of life, one open at a time. */
export function UsesTabs() {
  const { tabs } = IMMERSIVE.uses;
  const [on, setOn] = useState(0);
  const id = useId();
  const { refs, onKeyDown } = useTabKeys(tabs.length, setOn, on);
  return (
    <div className="mt-14 md:mt-16">
      <div
        role="tablist"
        aria-label="Where NLP shows up"
        className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
        onKeyDown={onKeyDown}
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={on === i}
            aria-controls={`${id}-p${i}`}
            tabIndex={on === i ? 0 : -1}
            onClick={() => setOn(i)}
            className={`shrink-0 rounded-full border px-5 py-3 font-ah-display text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
              on === i
                ? "border-ah-gold bg-ah-gold text-ah-ink"
                : "border-white/25 text-ah-cream/85 hover:border-ah-soft-gold hover:text-ah-cream"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tabs.map((t, i) => (
        <div
          key={t.label}
          role="tabpanel"
          id={`${id}-p${i}`}
          aria-labelledby={`${id}-t${i}`}
          hidden={on !== i}
          className="mt-10 grid gap-12 border-t border-white/12 pt-12 md:grid-cols-[1fr_1.1fr] md:gap-20 md:pt-14"
        >
          <div className="ah-fade">
            <h3 className="font-ah-display text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.12] font-light tracking-[-0.015em]">{t.title}</h3>
            <p className="ah-eyebrow mt-10">Sound familiar?</p>
            <p className="mt-4 border-l border-ah-gold pl-5 text-[17px] leading-[1.7] text-[#d9d2c6]">{t.sound}</p>
            <Shot id={t.photo} pos={t.photoPos} aspect="aspect-[16/10]" className="mt-9" />
          </div>
          <div className="ah-fade">
            <p className="ah-eyebrow">With NLP you learn to</p>
            <ul className="mt-6">
              {t.lines.map((l) => (
                <li key={l} className="flex gap-4 border-b border-white/10 py-4 text-[16px] leading-relaxed text-ah-cream/90">
                  <IconCheck className="mt-1 shrink-0 text-ah-gold" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

/** "Three levels. One climb." — the three certifications as ascending steps. */
export function LevelsClimb() {
  const { list } = IMMERSIVE.levels;
  const [on, setOn] = useState(0);
  const id = useId();
  const { refs, onKeyDown } = useTabKeys(list.length, setOn, on);
  return (
    <div className="mt-14 md:mt-20">
      {/* The steps: each level stands a little higher than the one before. */}
      <div role="tablist" aria-label="The three levels" className="grid grid-cols-3 items-end gap-2 sm:gap-3" onKeyDown={onKeyDown}>
        {list.map((l, i) => (
          <button
            key={l.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={on === i}
            aria-controls={`${id}-p${i}`}
            tabIndex={on === i ? 0 : -1}
            onClick={() => setOn(i)}
            className={`group flex flex-col justify-end border p-3.5 text-left transition-colors duration-300 sm:p-6 md:p-7 ${
              ["min-h-[128px] md:min-h-[150px]", "min-h-[156px] md:min-h-[200px]", "min-h-[184px] md:min-h-[250px]"][i]
            } ${on === i ? "border-ah-gold bg-ah-gold text-ah-ink" : "border-white/20 text-ah-cream hover:border-ah-soft-gold"}`}
          >
            <span className={`font-ah-display text-[26px] leading-none font-light sm:text-[40px] ${on === i ? "text-ah-ink" : "text-ah-gold"}`}>
              {l.num}
            </span>
            <span
              className={`mt-4 font-ah-display text-[9px] font-semibold uppercase tracking-[0.2em] sm:text-[10px] ${
                on === i ? "text-ah-ink/70" : "text-ah-soft-gold"
              }`}
            >
              {l.kicker}
            </span>
            <span className="mt-1.5 font-ah-display text-[13px] leading-tight font-semibold sm:text-[19px]">{l.title}</span>
          </button>
        ))}
      </div>

      {list.map((l, i) => (
        <article
          key={l.title}
          role="tabpanel"
          id={`${id}-p${i}`}
          aria-labelledby={`${id}-t${i}`}
          hidden={on !== i}
          className="ah-on-cream bg-ah-cream text-ah-ink"
        >
          <div className="ah-fade grid gap-12 p-6 sm:p-10 md:grid-cols-[.9fr_1.1fr] md:gap-16 md:p-14">
            <div>
              <p className="ah-eyebrow">
                Level {l.num} · {l.kicker}
              </p>
              <h3 className="mt-6 font-ah-display text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.12] font-light tracking-[-0.015em]">
                {l.curTitle}
              </h3>
              <p className="mt-6 text-[17px] leading-[1.75] text-ah-dark-taupe">{l.lede}</p>
              <Shot id={l.photo} pos={l.photoPos} className="mt-8" />
              <div className="bg-ah-ink p-6 text-ah-cream md:p-7">
                <p className="ah-eyebrow !text-ah-soft-gold">You leave able to</p>
                <p className="mt-3 font-ah-display text-[18px] leading-snug font-light">{l.leave}</p>
              </div>
            </div>

            <div>
              {l.modules.length > 0 && (
                <>
                  <p className="ah-eyebrow">Curriculum</p>
                  <p className="mt-4 font-ah-display text-[19px] font-semibold">{l.modulesTitle}</p>
                  <ol className="mt-6">
                    {l.modules.map((m, k) => (
                      <li key={m.t} className="grid grid-cols-[2.4rem_1fr] border-t border-ah-sand py-4">
                        <span className="font-ah-display text-[13px] font-semibold tracking-[0.12em] text-ah-bronze">
                          {String(k + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="block font-ah-display text-[16px] font-semibold">{m.t}</span>
                          <span className="mt-1 block text-[15px] leading-relaxed text-ah-dark-taupe">{m.d}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="ah-eyebrow mt-8 !text-ah-taupe">Woven through every day</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {l.woven.map((w) => (
                      <li key={w} className="border border-ah-sand bg-ah-paper px-3 py-1.5 text-[14px] text-ah-dark-taupe">
                        {w}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {l.moves.length > 0 && (
                <>
                  <p className="ah-eyebrow">Time Line Therapy, in three moves</p>
                  <ol className="mt-6 grid gap-px bg-ah-sand sm:grid-cols-3">
                    {l.moves.map((m, k) => (
                      <li key={m.t} className="bg-ah-paper p-5">
                        <span className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ah-bronze">
                          Move {["one", "two", "three"][k]}
                        </span>
                        <span className="mt-2 block font-ah-display text-[17px] font-semibold">{m.t}</span>
                        <span className="mt-2 block text-[14.5px] leading-relaxed text-ah-dark-taupe">{m.d}</span>
                      </li>
                    ))}
                  </ol>
                </>
              )}

              {l.learn.length > 0 && (
                <>
                  <p className={`ah-eyebrow ${l.moves.length ? "mt-10" : ""}`}>You will learn</p>
                  <ul className="mt-5">
                    {l.learn.map((x) => (
                      <li key={x} className="flex gap-4 border-t border-ah-sand py-3.5 text-[16px] leading-relaxed">
                        <IconCheck className="mt-1 shrink-0 text-ah-gold" />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          <footer className="flex flex-col gap-2 border-t border-ah-sand px-6 py-5 sm:flex-row sm:items-center sm:gap-6 sm:px-10 md:px-14">
            <span className="flex items-center gap-3 font-ah-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ah-bronze">
              <Seal /> Certification
            </span>
            <span className="text-[15px] text-ah-dark-taupe">
              <strong className="font-semibold text-ah-ink">{l.title}.</strong> {l.cert}
            </span>
          </footer>
        </article>
      ))}
    </div>
  );
}

export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <circle cx="12" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="12" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M8.2 15.4 7 21.5l5-2.4 5 2.4-1.2-6.1" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A certification emblem in the Alpha Human language: the brand's arch, in gold foil, with the
 * engraved A mark and an ink plaque carrying the certification. Purely decorative (the name is
 * written out in text next to it), so it is hidden from screen readers.
 */
export function CertEmblem({ label, className = "" }: { label: string; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gold = `g${uid}`, sheen = `s${uid}`, arc = `a${uid}`, clip = `c${uid}`;
  const L = label.toUpperCase();
  const size = L.length <= 4 ? 21 : L.length <= 12 ? 14.5 : 12;
  const track = L.length <= 4 ? 5 : L.length <= 12 ? 3 : 1.8;
  const ARCH = "M14 276 V112 A96 96 0 0 1 206 112 V276 Z";
  return (
    <svg viewBox="0 0 220 290" aria-hidden className={`font-ah-display ${className}`}>
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e9cc" />
          <stop offset=".28" stopColor="#ddb67c" />
          <stop offset=".52" stopColor="#c99a5b" />
          <stop offset=".74" stopColor="#ecd3a4" />
          <stop offset="1" stopColor="#9a6d31" />
        </linearGradient>
        <radialGradient id={sheen} cx=".3" cy=".18" r=".7">
          <stop offset="0" stopColor="#fff8ea" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff8ea" stopOpacity="0" />
        </radialGradient>
        <path id={arc} d="M37 124 A74 74 0 1 1 183 124" />
        <clipPath id={clip}>
          <path d={ARCH} />
        </clipPath>
      </defs>
      <path d={ARCH} fill={`url(#${gold})`} />
      <path d={ARCH} fill={`url(#${sheen})`} />
      <path d={ARCH} fill="none" stroke="#fbefd6" strokeOpacity=".7" strokeWidth="1.2" />
      <path d="M24 266 V112 A86 86 0 0 1 196 112 V266 Z" fill="none" stroke="#5b3f16" strokeOpacity=".5" strokeWidth=".9" />
      <path d="M29 261 V112 A81 81 0 0 1 191 112 V261 Z" fill="none" stroke="#5b3f16" strokeOpacity=".3" strokeWidth=".6" strokeDasharray="1.5 3" />
      <text fill="#4a3414" fontSize="7" fontWeight="600" letterSpacing="1.55">
        <textPath href={`#${arc}`} startOffset="50%" textAnchor="middle">
          ALPHA HUMAN · TRAINING AND COACHING
        </textPath>
      </text>
      <image href="/alphahuman/alpha-human-symbol-engraved.svg" x="88" y="96" width="44" height="51" />
      <text x="110" y="168" textAnchor="middle" fill="#5b3f16" fontSize="8" fontWeight="600" letterSpacing="3.4">CERTIFIED</text>
      <text x="110" y="185" textAnchor="middle" fill="#3a2810" fontSize="11.5" fontWeight="700" letterSpacing="2.4">PRACTITIONER</text>
      <g clipPath={`url(#${clip})`}>
        <rect x="0" y="200" width="220" height="42" fill="#171717" />
        <line x1="0" x2="220" y1="204.5" y2="204.5" stroke="#e4c99d" strokeOpacity=".55" strokeWidth=".7" />
        <line x1="0" x2="220" y1="237.5" y2="237.5" stroke="#e4c99d" strokeOpacity=".55" strokeWidth=".7" />
      </g>
      <text x="110" y={221 + size * 0.36} textAnchor="middle" fill="#e4c99d" fontSize={size} fontWeight="700" letterSpacing={track}>
        {L}
      </text>
      <path d="M110 252 l4 4 -4 4 -4 -4z" fill="#5b3f16" fillOpacity=".55" />
    </svg>
  );
}

/**
 * Phone only: a "Reserve your seat" pill once the hero has scrolled away,
 * tucked out of sight while the reserve card or the closing section is on screen.
 */
export function StickyReserve() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-ah-hero]");
    const quiet = Array.from(document.querySelectorAll("[data-ah-quiet]"));
    if (!hero) return;
    const state = { pastHero: false, quietOn: new Set<Element>() };
    const update = () => setShow(state.pastHero && state.quietOn.size === 0);
    const heroObs = new IntersectionObserver(([e]) => {
      state.pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    const quietObs = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? state.quietOn.add(e.target) : state.quietOn.delete(e.target);
      update();
    });
    heroObs.observe(hero);
    quiet.forEach((q) => quietObs.observe(q));
    return () => {
      heroObs.disconnect();
      quietObs.disconnect();
    };
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center justify-between gap-3 bg-ah-ink py-2.5 pr-2.5 pl-4 shadow-[0_18px_40px_-12px_rgba(23,23,23,.55)]">
        <p className="leading-tight">
          <span className="block font-ah-display text-[9.5px] font-semibold uppercase tracking-[0.22em] text-ah-soft-gold">Next cohort</span>
          <span className="mt-1 block text-[14px] text-ah-cream">{IMMERSIVE.cohort.dates}</span>
        </p>
        <Link href={IMMERSIVE_CHECKOUT} tabIndex={show ? 0 : -1} className="ah-btn ah-btn-gold !min-h-[44px] !px-4 !tracking-[0.14em]">
          Reserve <IconArrow />
        </Link>
      </div>
    </div>
  );
}
