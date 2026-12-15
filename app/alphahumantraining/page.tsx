import Link from "next/link";
import Image from "next/image";
import { ABOUT, APP_FEATURES, CREDENTIALS, HOME, TRAININGS } from "@/config/alpha-human";
import { ArrowLink, ClosingCta, Display, Eyebrow, PressRow, TrainingCard } from "@/app/components/alpha-human/blocks";
import { IconArrow } from "@/app/components/alpha-human/icons";
import { PhotoStrip } from "@/app/components/alpha-human/photo-strip";
import { Testimonies } from "@/app/components/alpha-human/testimonies";
import { IMMERSIVE } from "@/config/alpha-human-immersive";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="ah-on-ink relative overflow-hidden bg-ah-ink text-ah-cream">
        <Image
          src="/alphahuman/alpha-human-symbol-gold.svg"
          alt=""
          aria-hidden
          width={271}
          height={312}
          className="pointer-events-none absolute top-10 -left-40 w-[520px] opacity-[0.05]"
        />
        <div className="ah-wrap relative grid items-end gap-12 pt-16 md:grid-cols-[1.15fr_.85fr] md:gap-16 md:pt-24">
          <div className="pb-4 md:pb-28">
            <div className="ah-rise">
              <Eyebrow>{HOME.eyebrow}</Eyebrow>
            </div>
            <Display as="h1" size="h1" lines={HOME.headline} className="ah-rise ah-rise-2 mt-9" />
            <p className="ah-lede ah-rise ah-rise-3 mt-9 max-w-[34rem]">{HOME.lede}</p>
            <div className="ah-rise ah-rise-4 mt-11 flex flex-wrap gap-4">
              <Link href="/alphahumantraining/trainings" className="ah-btn ah-btn-gold">
                Explore the trainings <IconArrow />
              </Link>
              <Link href="/alphahumantraining/apply" className="ah-btn ah-btn-line">
                Apply
              </Link>
            </div>
          </div>

          <figure className="ah-rise ah-rise-3 relative mx-auto w-full max-w-[440px] md:mx-0 md:justify-self-end">
            <div className="ah-arch relative aspect-[2/3] w-full bg-ah-ink-2">
              <Image
                src="/photos/libni-hero.jpg"
                alt="Libni Fortuna"
                fill
                priority
                sizes="(min-width: 768px) 440px, 90vw"
                className="object-cover object-top"
              />
            </div>
            <span aria-hidden className="absolute -top-4 -right-4 bottom-12 left-4 -z-0 ah-arch border border-ah-gold/40" />
            <figcaption className="flex items-center gap-4 py-6">
              <span className="ah-rule !w-8" />
              <span className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.28em] text-ah-soft-gold">
                {HOME.photoCaption}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section aria-label="Credentials" className="border-b border-ah-sand bg-ah-cream">
        <ul className="ah-wrap grid grid-cols-2 md:grid-cols-4">
          {CREDENTIALS.map((c, i) => (
            <li
              key={c.big}
              className={`py-8 md:py-12 ${i % 2 ? "border-l border-ah-sand pl-5" : "pr-5"} ${
                i < 2 ? "border-b border-ah-sand md:border-b-0" : ""
              } md:px-8 ${i === 0 ? "md:pl-0" : "md:border-l md:border-ah-sand"}`}
            >
              <p className="font-ah-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-light tracking-[-0.01em]">{c.big}</p>
              <p className="mt-1 text-[14px] text-ah-taupe">{c.small}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* TRAININGS */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>The trainings</Eyebrow>
              <Display lines={HOME.trainingsHeadline} className="mt-8" />
            </div>
            <ArrowLink href="/alphahumantraining/trainings">All trainings</ArrowLink>
          </div>
          <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
            {TRAININGS.map((t, i) => (
              <TrainingCard key={t.slug} t={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* INSIDE THE TRAINING — swipe, tap to open the album */}
      <section className="ah-sec pt-0 md:pt-0">
        <div className="ah-wrap flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>{IMMERSIVE.inside.eyebrow}</Eyebrow>
            <Display lines={IMMERSIVE.inside.title} className="mt-8" />
          </div>
          <ArrowLink href="/alphahumantraining/trainings/nlp-practitioner">See the training</ArrowLink>
        </div>
        <div className="mt-12 md:mt-16">
          <PhotoStrip ids={["welcome", "day-teaching", "flipchart", "demonstration", "pairs", "online-class", "graduation-group", "graduates", "certificates"]} />
        </div>
      </section>

      {/* TRAINER */}
      <section className="ah-sec bg-ah-sand/45">
        <div className="ah-wrap grid items-center gap-14 md:grid-cols-[.9fr_1.1fr] md:gap-24">
          <div className="ah-reveal relative mx-auto w-full max-w-[460px]">
            <div className="relative aspect-[37/54] w-full overflow-hidden">
              <Image
                src="/photos/libni-portrait.jpg"
                alt="Libni Fortuna seated, in black"
                fill
                sizes="(min-width: 768px) 460px, 90vw"
                className="origin-left scale-[1.04] object-cover"
              />
            </div>
            <span aria-hidden className="absolute -bottom-5 -left-5 h-28 w-28 border-b border-l border-ah-gold" />
          </div>
          <div className="ah-reveal">
            <Eyebrow>Your trainer</Eyebrow>
            <Display lines={["Libni", "Fortuna"]} className="mt-8" />
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 font-ah-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ah-bronze">
              {ABOUT.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="mt-8 text-[17px] leading-[1.75] text-ah-dark-taupe">{ABOUT.intro}</p>
            <blockquote className="mt-10 border-l-2 border-ah-gold pl-6">
              <p className="font-ah-display text-[clamp(1.15rem,2vw,1.4rem)] leading-snug font-light">“{ABOUT.quote}”</p>
            </blockquote>
            <div className="mt-11">
              <ArrowLink href="/alphahumantraining/about">Read her story</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* GRADUATES, IN THEIR OWN WORDS (videos) */}
      <Testimonies cta={{ href: "/alphahumantraining/trainings/nlp-practitioner", label: "See the training" }} />

      {/* APP */}
      <section className="ah-sec">
        <div className="ah-wrap grid gap-14 md:grid-cols-[.85fr_1.15fr] md:gap-24">
          <div>
            <Eyebrow>Between sessions</Eyebrow>
            <Display lines={HOME.appHeadline} className="mt-8" />
            <p className="ah-lede mt-8 max-w-md">{HOME.appLede}</p>
          </div>
          <ol className="grid gap-px bg-ah-sand sm:grid-cols-2">
            {APP_FEATURES.map((f, i) => (
              <li key={f.title} className="ah-reveal bg-ah-cream p-7 md:p-9">
                <span className="font-ah-display text-[13px] font-semibold tracking-[0.2em] text-ah-bronze">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-ah-display text-[19px] font-semibold">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ah-dark-taupe">{f.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PressRow />
      <ClosingCta />
    </>
  );
}
