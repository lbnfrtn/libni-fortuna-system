import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOffer, isSellable } from "@/config/offers";
import { AH_FORMATS, IMMERSIVE as P, IMMERSIVE_OFFER } from "@/config/alpha-human-immersive";
import { buildPlanSchedule, planTotal } from "@/lib/orders";
import { peso } from "@/lib/util";
import type { OfferPlan } from "@/lib/types";
import { Display, Eyebrow } from "@/app/components/alpha-human/blocks";
import { CheckoutForm, type CheckoutPlan } from "@/app/components/alpha-human/checkout-form";

export const dynamic = "force-dynamic"; // payment dates are counted from today

export const metadata: Metadata = {
  title: "Reserve your seat · Immersive NLP Practitioner Training",
  description: "Choose how you would like to pay and reserve your seat in the Immersive NLP Practitioner Training, January 18–24, 2027.",
};

const date = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Her four options, shown the way she wrote them, plus the real dates for this buyer. */
function describe(p: OfferPlan, best: boolean): CheckoutPlan {
  const total = planTotal(p);
  const unit = p.every === "week" ? "week" : "month";
  const s = buildPlanSchedule(p);
  const later = s.slice(1);
  const schedule = [`Today: ${peso(s[0].amountPHP)}`];
  if (later.length === 1) schedule.push(`Then ${peso(later[0].amountPHP)} on ${date(later[0].dueDate)}`);
  else if (later.length > 1)
    schedule.push(`Then ${later.length} × ${peso(p.amount)} every ${unit}, ${date(later[0].dueDate)} to ${date(later[later.length - 1].dueDate)}`);
  const single = !p.deposit && p.count === 1;
  return {
    id: p.id,
    label: p.label,
    price: peso(p.deposit ?? p.amount),
    priceNote: p.deposit ? "Deposit" : single ? "One payment" : "Per payment",
    detail: p.deposit ? `then ${p.count} × ${peso(p.amount)}/${unit}` : single ? undefined : `${p.count} ${unit}ly payments`,
    total: peso(total),
    cta: single ? "Pay in full" : p.label.replace(/ payment$/i, ""),
    best,
    dueToday: peso(s[0].amountPHP),
    schedule,
    totalPlain: single ? `Total: ${peso(total)}` : `Total: ${peso(total)} over ${s.length} payments`,
  };
}

export default function Checkout() {
  const offer = getOffer(IMMERSIVE_OFFER);
  if (!offer?.plans?.length || !isSellable(offer)) notFound();
  const lowest = Math.min(...offer.plans.map(planTotal));
  const plans = offer.plans.map((p) => describe(p, offer.plans!.length > 1 && planTotal(p) === lowest));

  return (
    <section className="ah-wrap pt-12 pb-24 md:pt-20 md:pb-32">
      <Link href="/alphahumantraining/trainings/nlp-practitioner" className="ah-eyebrow !text-ah-taupe hover:!text-ah-ink">
        ← The training
      </Link>
      <div className="mx-auto mt-10 max-w-3xl text-center md:mt-6">
        <div className="flex justify-center">
          <Eyebrow>{P.reserve.eyebrow}</Eyebrow>
        </div>
        <Display as="h1" size="h2" lines={["Immersive NLP", "Practitioner Training"]} className="mt-8" />
        <p className="ah-lede mx-auto mt-6 max-w-2xl">{P.reserve.certs}</p>
        <p className="mt-5 font-ah-display text-[12px] font-semibold uppercase tracking-[0.18em] text-ah-taupe">
          <span className="block sm:inline">{P.cohort.place}</span>
          <span className="hidden sm:inline"> · </span>
          <span className="mt-1 block sm:mt-0 sm:inline">{P.cohort.formats}</span>
        </p>
        <p className="mt-10 inline-flex rounded-full border border-ah-sand bg-ah-paper px-6 py-2.5 font-ah-display text-[13px] font-semibold uppercase tracking-[0.2em] text-ah-ink">
          {P.cohort.dates}
        </p>
      </div>
      <div className="mt-12 md:mt-14">
        <CheckoutForm
          plans={plans}
          formats={AH_FORMATS}
          training={P.name}
          when={`${P.cohort.dates} · ${P.cohort.hours}`}
          mailto={P.close.mailto}
        />
      </div>
    </section>
  );
}
