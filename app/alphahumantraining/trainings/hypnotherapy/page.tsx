import type { Metadata } from "next";
import { HYPNO_TOPICS } from "@/config/alpha-human";
import { TrainingPage } from "@/app/components/alpha-human/training-page";

export const metadata: Metadata = {
  title: "Hypnotherapist Certification",
  description:
    "The Hypnotherapist Certification Training with Libni Fortuna, approved by The American Board of Hypnotherapy.",
};

export default function Hypnotherapy() {
  return <TrainingPage slug="hypnotherapy" curriculum={HYPNO_TOPICS} />;
}
