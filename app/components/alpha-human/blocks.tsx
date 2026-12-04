import Link from "next/link";
import Image from "next/image";
import { CTA, PRESS, type Training } from "@/config/alpha-human";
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

/** One card per training. Open trainings link to their page; the rest go to the interest list. */
export function TrainingCard({ t, index }: { t: Training; index: number }) {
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
