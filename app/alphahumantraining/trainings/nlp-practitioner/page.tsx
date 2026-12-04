import type { Metadata } from "next";
import { NLP_MODULES } from "@/config/alpha-human";
import { TrainingPage } from "@/app/components/alpha-human/training-page";

export const metadata: Metadata = {
  title: "Integrated NLP Practitioner",
  description: "Integrated NLP Practitioner certification training with Libni Fortuna: 20 modules, 161 recorded lessons.",
};

export default function NlpPractitioner() {
  return <TrainingPage slug="nlp-practitioner" curriculum={NLP_MODULES.map((title) => ({ title }))} />;
}
