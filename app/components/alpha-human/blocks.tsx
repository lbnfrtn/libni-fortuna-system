import Link from "next/link";
import Image from "next/image";
import { CTA, PRESS, type Training } from "@/config/alpha-human";
import { photo } from "@/config/alpha-human-photos";
import { IconArrow } from "./icons";

/** Light line + Bold line, like the ALPHA / HUMAN wordmark. */
export function Display({
  lines,
  as: Tag = "h2",
  size = "h2",
  className = "",
}: {
  lines: [string, string] | string[];
  as?: "h1" | "h2";
  size?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Tag className={`ah-display ah-${size} ${className}`}>
      <span className="ah-lt">{lines[0]}</span>
      <span className="ah-bd">{lines[1]}</span>
    </Tag>
  );
}

export function Eyebrow({ children, rule = true }: { children: React.ReactNode; rule?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      {rule && <span className="ah-rule !w-8" />}
      <p className="ah-eyebrow">{children}</p>
    </div>
  );
}

export function ArrowLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const inner = (
    <>
      {children} <IconArrow />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="ah-link-arrow">
      {inner}
    </a>
  ) : (
    <Link href={href} className="ah-link-arrow">
      {inner}
    </Link>
  );
}

/** The open training, full width in ink, above the interest-list cards. */
export function FeaturedTrainingCard({ t }: { t: Training }) {
  const ph = t.photo ? photo(t.photo) : null;
  return (
    <Link
      href={t.href ?? `/alphahumantraining/apply?training=${t.slug}`}
      className="ah-reveal ah-on-ink group relative grid gap-10 overflow-hidden bg-ah-ink p-7 text-ah-cream transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(23,23,23,.6)] md:col-span-full md:grid-cols-[1.25fr_.75fr] md:gap-16 md:p-12"
    >
      <Image
        src="/alphahuman/alpha-human-symbol-gold.svg"
        alt=""
        aria-hidden
        width={271}
        height={312}
        className="pointer-events-none absolute -right-16 -bottom-24 w-[300px] opacity-[0.06]"
      />
      {ph && (
        <div className="relative -mx-7 -mt-7 -mb-4 aspect-[16/9] overflow-hidden md:col-span-2 md:-mx-12 md:-mt-12 md:-mb-6 md:aspect-[21/8]">
          <Image
            src={ph.src}
            alt={ph.alt}
            fill
            sizes="(min-width: 1200px) 1120px, 100vw"
            className="object-cover object-[50%_42%] transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
          />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ah-ink via-ah-ink/5 to-transparent" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-ah-ink" />
        </div>
      )}
      <div className="relative">
        <div className="flex items-center gap-5">
          <span className="font-ah-display text-[44px] leading-none font-light text-ah-gold">01</span>
          <span className="font-ah-display text-[10px] font-semibold uppercase tracking-[0.22em] text-ah-soft-gold">{t.kicker}</span>
        </div>
        <h3 className="mt-9 font-ah-display text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.015em]">{t.name}</h3>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#d9d2c6]">{t.summary}</p>
      </div>
      <div className="relative flex flex-col justify-end">
        {t.facts && (
          <ul className="border-t border-white/15">
            {t.facts.map((f) => (
              <li key={f} className="border-b border-white/15 py-3.5 text-[15px] text-ah-cream/90">
                {f}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-8 inline-flex items-center gap-3 font-ah-display text-[12px] font-semibold uppercase tracking-[0.2em] text-ah-gold">
          See the training
          <IconArrow className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/** One card per training. Open trainings link to their page; the rest go to the interest list. */
export function TrainingCard({ t, index }: { t: Training; index: number }) {
  if (t.open && index === 0) return <FeaturedTrainingCard t={t} />;
  const href = t.href ?? `/alphahumantraining/apply?training=${t.slug}`;
  return (
    <Link
      href={href}
      className="ah-reveal group relative flex h-full flex-col border border-ah-sand bg-ah-paper p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-ah-gold hover:shadow-[0_24px_48px_-28px_rgba(23,23,23,.35)] md:p-9"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-ah-display text-[44px] leading-none font-light text-ah-gold">{String(index + 1).padStart(2, "0")}</span>
        <span
          className={`mt-1 font-ah-display text-[10px] font-semibold uppercase tracking-[0.22em] ${
            t.open ? "text-ah-bronze" : "text-ah-taupe"
          }`}
        >
          {t.open ? t.kicker : "Next intake to be announced"}
        </span>
      </div>
      <h3 className="ah-h3 mt-10">{t.name}</h3>
      <p className="mt-4 text-[16px] leading-relaxed text-ah-dark-taupe">{t.summary}</p>
      {t.badge && <p className="mt-5 border-l-2 border-ah-gold pl-3 text-[14px] text-ah-ink">{t.badge}</p>}
      {t.facts && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {t.facts.map((f) => (
            <li key={f} className="bg-ah-cream px-3 py-1.5 text-[13px] text-ah-dark-taupe">
              {f}
            </li>
          ))}
        </ul>
      )}
      <span className="mt-auto inline-flex items-center gap-3 pt-10 font-ah-display text-[12px] font-semibold uppercase tracking-[0.2em]">
        {t.open ? "See the training" : "Join the interest list"}
        <IconArrow className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function PressRow({ title = "As featured in" }: { title?: string }) {
  return (
    <section className="border-y border-ah-sand bg-ah-cream py-12 md:py-14" aria-label={title}>
      <div className="ah-wrap">
        <p className="ah-eyebrow mb-8 text-center !text-ah-taupe">{title}</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-14">
          {PRESS.map((p) => (
            <li key={p.file}>
              <Image
                src={`/logos/${p.file}.png`}
                alt={p.name}
                width={240}
                height={80}
                className="ah-press-logo w-auto"
                style={{ height: p.h }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="ah-on-ink relative overflow-hidden bg-ah-ink text-ah-cream">
      <Image
        src="/alphahuman/alpha-human-symbol-gold.svg"
        alt=""
        width={271}
        height={312}
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-24 w-[420px] opacity-[0.07] md:w-[560px]"
      />
      <div className="ah-wrap ah-sec relative">
        <div className="max-w-3xl">
          <Eyebrow>Apply</Eyebrow>
          <Display lines={CTA.headline} className="mt-8" />
          <p className="ah-lede mt-8 max-w-xl">{CTA.lede}</p>
          <div className="mt-11 flex flex-wrap gap-4">
            <Link href="/alphahumantraining/apply" className="ah-btn ah-btn-gold">
              Apply or ask <IconArrow />
            </Link>
            <Link href="/alphahumantraining/trainings" className="ah-btn ah-btn-line">
              See the trainings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Page header on cream for inner pages. */
export function PageHead({
  eyebrow,
  lines,
  lede,
  children,
}: {
  eyebrow: string;
  lines: [string, string] | string[];
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="ah-wrap pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="ah-rise">
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <Display as="h1" size="h1" lines={lines} className="ah-rise ah-rise-2 mt-8 max-w-5xl" />
      {lede && <p className="ah-lede ah-rise ah-rise-3 mt-8 max-w-2xl">{lede}</p>}
      {children}
    </section>
  );
}
