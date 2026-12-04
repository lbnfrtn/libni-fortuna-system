import type { Metadata } from "next";
import Image from "next/image";
import { APPLY } from "@/config/alpha-human";
import { ApplyFormWithPreset } from "@/app/components/alpha-human/apply-form";
import { Display, Eyebrow } from "@/app/components/alpha-human/blocks";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply for an Alpha Human training, or ask a question.",
};

export default function Apply() {
  return (
    <section className="ah-wrap grid gap-14 pt-14 pb-24 md:grid-cols-[.85fr_1.15fr] md:gap-20 md:pt-24 md:pb-32">
      <div>
        <div className="ah-rise">
          <Eyebrow>{APPLY.eyebrow}</Eyebrow>
        </div>
        <Display as="h1" size="h2" lines={APPLY.headline} className="ah-rise ah-rise-2 mt-8" />
        <p className="ah-lede ah-rise ah-rise-3 mt-8 max-w-md">{APPLY.lede}</p>
        <div className="ah-rise ah-rise-4 relative mt-12 hidden w-full max-w-[340px] md:block">
          <div className="ah-arch relative aspect-[57/108] w-full bg-ah-sand">
            <Image
              src="/photos/liberate-libni-warm.jpg"
              alt="Libni Fortuna, smiling"
              fill
              sizes="340px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <div className="ah-rise ah-rise-3">
        <ApplyFormWithPreset />
      </div>
    </section>
  );
}
