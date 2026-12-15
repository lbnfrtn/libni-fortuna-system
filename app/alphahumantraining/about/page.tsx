import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT, CHANNELS } from "@/config/alpha-human";
import { ArrowLink, ClosingCta, Display, Eyebrow, PressRow } from "@/app/components/alpha-human/blocks";
import { IconPlay } from "@/app/components/alpha-human/icons";
import { PhotoStrip } from "@/app/components/alpha-human/photo-strip";

export const metadata: Metadata = {
  title: "About Libni",
  description:
    "Libni Fortuna: Life Strategist, TEDx Speaker, U.S.-Certified Master Practitioner of NLP and Certified Hypnotherapist.",
};

const STAGES = [
  { src: "/photos/stage-goalgetters.jpg", alt: "Libni teaching at Goal-Getters Academy" },
  { src: "/photos/stage-retreat.jpg", alt: "Libni leading a retreat circle outdoors" },
  { src: "/photos/stage-dove.jpg", alt: "Libni speaking at a Dove event" },
];

export default function About() {
  return (
    <>
      {/* Head */}
      <section className="ah-wrap grid items-end gap-12 pt-14 pb-20 md:grid-cols-[1.1fr_.9fr] md:gap-16 md:pt-24 md:pb-28">
        <div className="md:pb-16">
          <div className="ah-rise">
            <Eyebrow>About</Eyebrow>
          </div>
          <Display as="h1" size="h1" lines={["Libni", "Fortuna"]} className="ah-rise ah-rise-2 mt-8" />
          <ul className="ah-rise ah-rise-3 mt-9 flex flex-col gap-3 font-ah-display text-[12px] font-semibold uppercase tracking-[0.22em] text-ah-bronze">
            {ABOUT.roles.map((r) => (
              <li key={r} className="flex items-center gap-4">
                <span className="ah-rule !w-6" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="ah-rise ah-rise-3 relative mx-auto w-full max-w-[460px] md:justify-self-end">
          <div className="ah-arch relative aspect-[77/108] w-full bg-ah-ink">
            <Image
              src="/photos/liberate-libni-dark.jpg"
              alt="Portrait of Libni Fortuna"
              fill
              priority
              sizes="(min-width: 768px) 460px, 90vw"
              className="object-cover"
            />
          </div>
          <span aria-hidden className="absolute -right-4 -bottom-4 left-4 top-4 -z-10 ah-arch border border-ah-gold/50" />
        </div>
      </section>

      {/* Bio */}
      <section className="border-t border-ah-sand">
        <div className="ah-wrap ah-sec grid gap-14 md:grid-cols-[.8fr_1.2fr] md:gap-24">
          <div>
            <div className="md:sticky md:top-32">
              <Eyebrow>Her story</Eyebrow>
              <blockquote className="mt-10">
                <span aria-hidden className="block font-ah-display text-[80px] leading-[0.6] font-light text-ah-gold">
                  “
                </span>
                <p className="mt-2 font-ah-display text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.3] font-light tracking-[-0.01em]">
                  {ABOUT.quote}
                </p>
              </blockquote>
            </div>
          </div>
          <div className="space-y-7 text-[17px] leading-[1.8] text-ah-dark-taupe">
            {ABOUT.bio.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[19px] text-ah-ink" : ""}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* In the training room — swipe, tap to open the album */}
      <section className="ah-sec border-t border-ah-sand">
        <div className="ah-wrap flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Eyebrow>In the training room</Eyebrow>
          <ArrowLink href="/alphahumantraining/trainings/nlp-practitioner">See the training</ArrowLink>
        </div>
        <div className="mt-10 md:mt-12">
          <PhotoStrip ids={["libni-teaching", "room", "day-teaching", "demonstration", "graduation-online", "graduates"]} />
        </div>
      </section>

      {/* Science */}
      <section className="bg-ah-sand/45">
        <div className="ah-wrap ah-sec">
          <Eyebrow>What she draws on</Eyebrow>
          <h2 className="ah-display ah-h2 mt-8 max-w-3xl font-light">{ABOUT.scienceTitle}</h2>
          <ul className="mt-12 flex flex-wrap gap-3">
            {ABOUT.science.map((s) => (
              <li key={s} className="ah-reveal border border-ah-taupe/30 bg-ah-cream px-5 py-3 font-ah-display text-[14px] font-medium">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stage */}
      <section className="ah-on-ink bg-ah-ink text-ah-cream">
        <div className="ah-wrap ah-sec grid items-center gap-14 md:grid-cols-[.8fr_1.2fr] md:gap-20">
          <div className="ah-reveal relative mx-auto w-full max-w-[420px]">
            <div className="relative aspect-[773/1080] w-full overflow-hidden">
              <Image
                src="/photos/stage-tedx.jpg"
                alt="Libni on the TEDx stage"
                fill
                sizes="(min-width: 768px) 420px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <Eyebrow>On stage</Eyebrow>
            <Display lines={ABOUT.stageHeadline} className="mt-8" />
            <a
              href={CHANNELS.tedx}
              target="_blank"
              rel="noopener noreferrer"
              className="ah-btn ah-btn-gold mt-10"
            >
              <IconPlay /> Watch her TEDx talk
            </a>
            <ul className="mt-14 grid grid-cols-3 gap-3">
              {STAGES.map((s) => (
                <li key={s.src} className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 220px, 30vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PressRow />
      <ClosingCta />
    </>
  );
}
