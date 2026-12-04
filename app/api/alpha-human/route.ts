import { NextResponse } from "next/server";
import { rateLimit, clientIp } from "@/lib/ratelimit";
import { logLead } from "@/lib/leadlog";
import { sendMail } from "@/lib/mail";
import { ownerEmail } from "@/lib/notify";
import { ahLeadEntry, ahOwnerEmail, checkAhEnquiry } from "@/lib/alphaHuman";

export const runtime = "nodejs";

// Alpha Human Training "Apply or ask a question" form (libni.co/alphahumantraining/apply).
export async function POST(req: Request) {
  if (!rateLimit(`alpha-human:${clientIp(req)}`, 5, 60 * 60_000)) {
    return NextResponse.json({ ok: false, error: "We already have your messages. Please try again in an hour." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Please check the form." }, { status: 400 });
  }
  const c = checkAhEnquiry(body);
  if ("bot" in c) return NextResponse.json({ ok: true });
  if ("error" in c) return NextResponse.json({ ok: false, error: c.error }, { status: 400 });

  try {
    await logLead(ahLeadEntry(c.data));
  } catch (e) {
    console.error("[alpha-human] could not record enquiry", e);
    return NextResponse.json({ ok: false, error: "Sorry — that didn't go through. Please try again in a moment." }, { status: 500 });
  }
  // The enquiry is saved, so an email hiccup never costs the person their thank-you.
  const mail = ahOwnerEmail(c.data);
  const sent = await sendMail({ to: ownerEmail(), subject: mail.subject, text: mail.text, replyTo: c.data.email }).catch(
    (e: unknown) => ({ ok: false, error: String(e) }),
  );
  console.log(`[alpha-human] enquiry recorded (${c.data.training}); email ${sent.ok ? "sent" : `failed: ${"error" in sent ? sent.error : ""}`}`);
  return NextResponse.json({ ok: true });
}
