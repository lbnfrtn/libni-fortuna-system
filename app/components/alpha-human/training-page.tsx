import Link from "next/link";
import Image from "next/image";
import { NEXT_INTAKE, TRAINING_PAGES } from "@/config/alpha-human";
import { ClosingCta, Display, Eyebrow } from "./blocks";
import { IconArrow, IconCheck } from "./icons";

type Item = { title: string; note?: string };

/** Shared layout for a training's own page. */
export function TrainingPage({ slug, curriculum }: { slug: string; curriculum: Item[] }) {
  const p = TRAINING_PAGES[slug];
  return (
    <>
      {/* Head */}
      <section className="ah-wrap pt-14 pb-14 md:pt-24 md:pb-20">
        <div className="ah-rise">
          <Link href="/alphahumantraining/trainings" className="ah-eyebrow !text-ah-taupe hover:!text-ah-ink">
            ← All trainings
          </Link>
        </div>
        <div className="ah-rise ah-rise-2 mt-10">
          <Eyebrow>{p.eyebrow}</Eyebrow>
        </div>
        <Display as="h1" size="h1" lines={p.headline} className="ah-rise ah-rise-2 mt-8 max-w-5xl" />
        <dl className="ah-rise ah-rise-3 mt-12 grid border-y border-ah-sand sm:grid-cols-3">
          {p.meta.map((m, i) => (
            <div key={m.k} className={`py-6 sm:py-7 ${i > 0 ? "border-t border-ah-sand sm:border-t-0 sm:border-l sm:pl-8" : ""}`}>
              <dt className="ah-eyebrow !text-ah-taupe">{m.k}</dt>
              <dd className="mt-2 font-ah-display text-[17px] font-medium">{m.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Overview */}
      <section className="ah-wrap grid items-center gap-12 pb-20 md:grid-cols-2 md:gap-20 md:pb-28">
        <div className="ah-reveal">
          <Eyebrow>Overview</Eyebrow>
          <p className="mt-8 font-ah-display text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.45] font-light">{p.overview}</p>
        </div>
        <div className="ah-reveal relative mx-auto w-full max-w-[560px]">
          <div className="relative w-full overflow-hidden bg-ah-sand" style={{ aspectRatio: p.photo.ratio }}>
            <Image
              src={p.photo.src}
              alt={p.photo.alt}
              fill
              sizes="(min-width: 768px) 560px, 90vw"
              className="object-cover"
              style={{ objectPosition: p.photo.position }}
            />
          </div>
          <span aria-hidden className="absolute -top-4 -right-4 h-24 w-24 border-t border-r border-ah-gold" />
        </div>
      </section>

      {/* Curriculum */}
      <section className="ah-on-ink bg-ah-ink text-ah-cream">
        <div className="ah-wrap ah-sec">
          <Eyebrow>Curriculum</Eyebrow>
          <h2 className="ah-display ah-h2 mt-8 font-light">{p.curriculumTitle}</h2>
          <ol className="mt-14 grid gap-x-16 md:grid-cols-2">
            {curriculum.map((c, i) => (
              <li key={c.title} className="flex gap-6 border-t border-white/12 py-6">
                <span className="w-8 shrink-0 font-ah-display text-[13px] font-semibold tracking-[0.12em] text-ah-soft-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-ah-display text-[18px] font-medium tracking-[-0.005em]">{c.title}</p>
                  {c.note && <p className="mt-1.5 text-[15px] leading-relaxed text-[#bfb6a8]">{c.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Included + next intake */}
      <section className="ah-sec">
        <div className="ah-wrap grid grid-cols-1 gap-14 md:grid-cols-[1.1fr_.9fr] md:gap-20">
          <div>
            <Eyebrow>Included</Eyebrow>
            <ul className="mt-10 space-y-5">
              {p.included.map((x) => (
                <li key={x} className="ah-reveal flex gap-4 border-b border-ah-sand pb-5 text-[17px]">
                  <IconCheck className="mt-1 shrink-0 text-ah-gold" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="ah-reveal self-start bg-ah-sand/55 p-6 sm:p-8 md:p-10">
            <p className="ah-eyebrow">{NEXT_INTAKE.title}</p>
            <p className="mt-5 text-[17px] leading-relaxed text-ah-dark-taupe">{NEXT_INTAKE.body}</p>
            <Link href={`/alphahumantraining/apply?training=${slug}`} className="ah-btn ah-btn-ink mt-8 w-full !whitespace-normal py-3 text-center">
              Ask for the next dates <IconArrow />
            </Link>
          </aside>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
