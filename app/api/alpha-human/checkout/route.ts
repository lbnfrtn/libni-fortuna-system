import { NextResponse } from "next/server";
import { z } from "zod";
import { getOffer } from "@/config/offers";
import { AH_FORMATS, IMMERSIVE_OFFER } from "@/config/alpha-human-immersive";
import { checkoutWithPlan, intakeLead } from "@/lib/lead";
import { notifyTeam } from "@/lib/notify";
import { rateLimit, clientIp } from "@/lib/ratelimit";
import { peso } from "@/lib/util";

export const runtime = "nodejs";

// Alpha Human checkout (libni.co/alphahumantraining/checkout): pick one of Libni's payment
// plans, leave your details, go straight to the secure Xendit payment page. Plans and amounts
// live in config/offers.ts (offer "alpha-human-nlp").

const schema = z.object({
  plan: z.string().min(1).max(40),
  format: z.enum(AH_FORMATS, { errorMap: () => ({ message: "Please choose how you will join." }) }),
  name: z.string().trim().min(1, "Please add your name.").max(120),
  email: z.string().trim().email("Please check your email address.").max(200),
  phone: z.string().trim().min(5, "Please add your WhatsApp or mobile number.").max(40),
  consent: z.literal(true, { errorMap: () => ({ message: "Please tick the box so we can contact you about your seat." }) }),
  source: z.string().max(120).optional(),
});

export async function POST(req: Request) {
  if (!rateLimit(`ah-checkout:${clientIp(req)}`, 6, 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a minute and try again." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Please check the form." }, { status: 400 });
  const d = parsed.data;

  const offer = getOffer(IMMERSIVE_OFFER);
  const plan = offer?.plans?.find((p) => p.id === d.plan);
  if (!offer || !plan) return NextResponse.json({ error: "Please choose a payment option." }, { status: 400 });

  const lead = {
    name: d.name, email: d.email, phone: d.phone, offerSlug: offer.slug, track: "consumer" as const,
    answers: { "Payment option": plan.label, "Joining": d.format },
    consent: true as const, source: d.source || "alphahumantraining",
  };
  try {
    const r = await intakeLead(lead);
    if (r.waitlisted) return NextResponse.json({ error: "Seats aren't open for payment right now. Please write to hello@libni.co." }, { status: 400 });
  } catch (e) {
    console.error("[alpha-human/checkout] could not record lead", e);
    return NextResponse.json({ error: "Sorry, that didn't go through. Please try again in a moment." }, { status: 500 });
  }
  const pay = await checkoutWithPlan(lead, plan.id);
  // Libni hears about every checkout, not only the paid ones (markPaid sends the "you got paid" alert).
  const contact = { name: d.name, email: d.email, phone: d.phone };
  const detail = { client: d.name, training: offer.name, plan: plan.label, joining: d.format };
  if (!pay) {
    await notifyTeam("Checkout problem: please send this person a payment link", detail, contact);
    return NextResponse.json({ error: "We couldn't open the payment page just now. We'll email you your link personally." }, { status: 500 });
  }
  await notifyTeam("Checkout started, not paid yet", { ...detail, "first payment": peso(pay.amount), total: peso(pay.total) }, contact);
  return NextResponse.json({ ok: true, link: pay.link || pay.manualPayUrl });
}
