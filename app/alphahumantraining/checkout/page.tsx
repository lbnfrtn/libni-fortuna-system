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
function describe(p: OfferPlan): CheckoutPlan {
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
    headline: p.deposit ? `${peso(p.deposit)} deposit` : single ? peso(p.amount) : `${p.count} × ${peso(p.amount)}`,
    detail: p.deposit ? `Then ${p.count} × ${peso(p.amount)}/${unit}` : single ? "One-time payment" : undefined,
    total: single ? undefined : `Total: ${peso(total)}`,
    dueToday: peso(s[0].amountPHP),
    schedule,
    totalPlain: single ? `Total: ${peso(total)}` : `Total: ${peso(total)} over ${s.length} payments`,
  };
}

export default function Checkout() {
  const offer = getOffer(IMMERSIVE_OFFER);
  if (!offer?.plans?.length || !isSellable(offer)) notFound();
  const plans = offer.plans.map(describe);

  return (
    <section className="ah-wrap pt-12 pb-24 md:pt-20 md:pb-32">
      <Link href="/alphahumantraining/trainings/nlp-practitioner" className="ah-eyebrow !text-ah-taupe hover:!text-ah-ink">
        ← The training
      </Link>
      <div className="mt-10 max-w-3xl">
        <Eyebrow>{P.reserve.eyebrow}</Eyebrow>
        <Display as="h1" size="h2" lines={["Immersive NLP", "Practitioner Training"]} className="mt-8" />
        <p className="ah-lede mt-6">{P.reserve.certs}</p>
        <p className="mt-5 font-ah-display text-[12px] font-semibold uppercase tracking-[0.18em] text-ah-bronze">
          {P.cohort.dates} · {P.cohort.place} · {P.cohort.formats}
        </p>
      </div>
      <div className="mt-14 md:mt-16">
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
