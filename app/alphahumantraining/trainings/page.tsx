import type { Metadata } from "next";
import { TRAININGS, TRAININGS_PAGE } from "@/config/alpha-human";
import { ClosingCta, PageHead, TrainingCard } from "@/app/components/alpha-human/blocks";

export const metadata: Metadata = {
  title: "Trainings",
  description: "The Immersive NLP Practitioner Training with Hypnotherapy and Time Line Therapy certification, plus Master NLP Practitioner and Speaker Training.",
};

export default function Trainings() {
  return (
    <>
      <PageHead eyebrow={TRAININGS_PAGE.eyebrow} lines={TRAININGS_PAGE.headline} lede={TRAININGS_PAGE.lede} />
      <section className="ah-wrap pb-24 md:pb-32">
        <div className="grid gap-5 md:grid-cols-2">
          {TRAININGS.map((t, i) => (
            <TrainingCard key={t.slug} t={t} index={i} />
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
