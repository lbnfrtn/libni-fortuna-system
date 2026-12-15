"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconArrow } from "@/app/components/alpha-human/icons";

// The Alpha Human checkout form. Plans, amounts and dates come from the server page
// (config/offers.ts → offer "alpha-human-nlp"); this only collects the choice and details,
// then sends the buyer straight to the secure Xendit payment page.

export type CheckoutPlan = {
  id: string;
  label: string;
  headline: string;
  detail?: string;
  total?: string;
  dueToday: string;
  /** Plain-language schedule lines, e.g. "Then ₱2,800 every week, 22 Dec 2026 to 15 Jun 2027". */
  schedule: string[];
  totalPlain: string;
};

export function CheckoutForm({
  plans,
  formats,
  training,
  when,
  mailto,
}: {
  plans: CheckoutPlan[];
  formats: readonly string[];
  training: string;
  when: string;
  mailto: string;
}) {
  const [plan, setPlan] = useState(plans[0]?.id ?? "full");
  const [format, setFormat] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [src, setSrc] = useState("");
  const errRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("plan");
    if (p && plans.some((x) => x.id === p)) setPlan(p);
    setSrc(q.get("src") || q.get("utm_source") || "");
  }, [plans]);

  const chosen = useMemo(() => plans.find((p) => p.id === plan) ?? plans[0], [plan, plans]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!format) {
      setErr("Please choose how you will join.");
      requestAnimationFrame(() => errRef.current?.focus());
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const res = await fetch("/api/alpha-human/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          format,
          name: String(f.get("name") || ""),
          email: String(f.get("email") || ""),
          phone: String(f.get("phone") || ""),
          consent: f.get("consent") === "on",
          source: src || undefined,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok || !j.link) throw new Error(j.error || "Something went wrong. Please try again.");
      window.location.href = j.link; // the secure Xendit payment page
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong. Please try again.");
      setBusy(false);
      requestAnimationFrame(() => errRef.current?.focus());
    }
  }

  const summary = (
    <div className="ah-on-ink bg-ah-ink p-7 text-ah-cream sm:p-9">
      <p className="ah-eyebrow">Your order</p>
      <p className="mt-5 font-ah-display text-[19px] leading-snug font-semibold">{training}</p>
      <p className="mt-1.5 text-[14px] text-[#bfb6a8]">{when}</p>
      <div className="mt-6 border-t border-white/12 pt-5">
        <p className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#bfb6a8]">{chosen.label}</p>
        <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-[#d9d2c6]">
          {chosen.schedule.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-3 text-[14px] text-[#bfb6a8]">{chosen.totalPlain}</p>
      </div>
      <div className="mt-6 flex items-baseline justify-between border-t border-white/12 pt-5">
        <span className="font-ah-display text-[12px] font-semibold uppercase tracking-[0.2em]">Due today</span>
        <span className="font-ah-display text-[clamp(1.6rem,3vw,2rem)] font-semibold text-ah-soft-gold">{chosen.dueToday}</span>
      </div>
    </div>
  );

  return (
    <div className="grid gap-12 md:grid-cols-[1.15fr_.85fr] md:gap-16">
      <form onSubmit={onSubmit} className="space-y-12">
        <fieldset>
          <legend className="ah-label">1 · Choose how you would like to pay</legend>
          <div className="mt-1 grid gap-3 sm:grid-cols-2">
            {plans.map((p) => {
              const on = plan === p.id;
              return (
                <label
                  key={p.id}
                  className={`flex cursor-pointer flex-col border px-5 py-5 transition-colors ${
                    on ? "border-ah-ink bg-ah-ink text-ah-cream" : "border-ah-sand bg-ah-paper hover:border-ah-gold"
                  }`}
                >
                  <input type="radio" name="plan" value={p.id} checked={on} onChange={() => setPlan(p.id)} className="sr-only" />
                  <span className={`font-ah-display text-[11px] font-semibold uppercase tracking-[0.2em] ${on ? "text-ah-soft-gold" : "text-ah-bronze"}`}>
                    {p.label}
                  </span>
                  <span className="mt-3 font-ah-display text-[21px] leading-tight font-semibold">{p.headline}</span>
                  {p.detail && <span className={`mt-1.5 text-[14px] ${on ? "text-[#d9d2c6]" : "text-ah-dark-taupe"}`}>{p.detail}</span>}
                  {p.total && <span className={`mt-1 text-[14px] ${on ? "text-[#d9d2c6]" : "text-ah-dark-taupe"}`}>{p.total}</span>}
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-6">
          <legend className="ah-label">2 · Your details</legend>
          <div>
            <label htmlFor="ck-name" className="ah-label">Full name</label>
            <input id="ck-name" name="name" required maxLength={120} autoComplete="name" className="ah-field" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="ck-email" className="ah-label">Email</label>
              <input id="ck-email" name="email" type="email" required maxLength={200} autoComplete="email" className="ah-field" />
            </div>
            <div>
              <label htmlFor="ck-phone" className="ah-label">WhatsApp or mobile number</label>
              <input id="ck-phone" name="phone" type="tel" required maxLength={40} autoComplete="tel" placeholder="+63" className="ah-field" />
            </div>
          </div>
          <div role="radiogroup" aria-labelledby="ck-format">
            <p id="ck-format" className="ah-label">How will you join?</p>
            <div className="flex flex-wrap gap-3">
              {formats.map((x) => {
                const on = format === x;
                return (
                  <label
                    key={x}
                    className={`cursor-pointer border px-5 py-3 font-ah-display text-[14px] font-medium transition-colors ${
                      on ? "border-ah-ink bg-ah-ink text-ah-cream" : "border-ah-sand bg-ah-paper hover:border-ah-gold"
                    }`}
                  >
                    <input type="radio" name="format" value={x} checked={on} onChange={() => setFormat(x)} className="sr-only" />
                    {x}
                  </label>
                );
              })}
            </div>
          </div>
        </fieldset>

        <div className="md:hidden">{summary}</div>

        <label className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ah-dark-taupe">
          <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#171717]" />
          <span>I agree to be contacted about my seat and to my details being stored, in line with the Philippine Data Privacy Act.</span>
        </label>

        {err && (
          <p ref={errRef} tabIndex={-1} role="alert" className="border-l-2 border-[#b4462f] bg-[#fbeee9] px-4 py-3 text-[15px] text-[#7a2d1d] outline-none">
            {err}
          </p>
        )}

        <div>
          <button type="submit" disabled={busy} className="ah-btn ah-btn-ink w-full disabled:opacity-60 sm:w-auto">
            {busy ? "One moment…" : <>Continue to secure payment <IconArrow /></>}
          </button>
          <p className="mt-4 text-[13.5px] text-ah-taupe">Secure payment by Xendit · GCash · Maya · Card · QR Ph</p>
          <p className="mt-6 text-[14.5px] text-ah-dark-taupe">
            Have a question first?{" "}
            <a href={mailto} className="underline decoration-ah-gold underline-offset-4 hover:text-ah-ink">
              Write to us
            </a>
          </p>
        </div>
      </form>

      <aside className="hidden md:block">
        <div className="md:sticky md:top-28">{summary}</div>
      </aside>
    </div>
  );
}
