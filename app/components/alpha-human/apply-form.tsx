"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { APPLY, ENQUIRY_URL, TRAININGS } from "@/config/alpha-human";
import { IconArrow, IconCheck } from "./icons";

const OPTIONS = [
  ...TRAININGS.map((t) => ({ value: t.slug, label: t.name, note: t.open ? "" : "Interest list" })),
  { value: "unsure", label: "Not sure yet", note: "" },
];

type Status = "idle" | "sending" | "sent" | "error";

/** The form, with ?training=nlp-practitioner pre-selecting a training (links from training pages). */
export function ApplyFormWithPreset() {
  return (
    <Suspense fallback={<ApplyForm preset={null} />}>
      <PresetFromUrl />
    </Suspense>
  );
}

function PresetFromUrl() {
  const t = useSearchParams().get("training");
  return <ApplyForm preset={t && OPTIONS.some((o) => o.value === t) ? t : null} />;
}

function ApplyForm({ preset }: { preset: string | null }) {
  const [picked, setTraining] = useState("");
  const training = picked || preset || "";
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const [firstName, setFirstName] = useState("");
  const shownAt = useRef(0);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      name: String(f.get("name") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      training,
      message: String(f.get("message") ?? "").trim(),
      heard: String(f.get("heard") ?? "").trim(),
      ah_trap: String(f.get("ah_trap") ?? ""), // trap: people never see this field
      elapsedMs: Date.now() - shownAt.current,
    };
    if (!training) {
      setProblem("Please choose a training (or “Not sure yet”).");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setProblem("");
    try {
      const r = await fetch(ENQUIRY_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (r.ok && data.ok) {
        setFirstName(body.name.split(/\s+/)[0] ?? "");
        setStatus("sent");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setProblem(data.error || APPLY.error);
        setStatus("error");
      }
    } catch {
      setProblem(APPLY.error);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} className="ah-rise bg-ah-paper p-8 outline-none md:p-12" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ah-ink text-ah-soft-gold">
          <IconCheck size={22} />
        </span>
        <h2 className="mt-8 font-ah-display text-[28px] font-semibold tracking-[-0.01em]">
          {firstName ? `Thank you, ${firstName}.` : "Thank you."}
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-ah-dark-taupe">{APPLY.thanks}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="space-y-8">
      <fieldset>
        <legend className="ah-label">Which training?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {OPTIONS.map((o) => {
            const on = training === o.value;
            return (
              <label
                key={o.value}
                className={`flex cursor-pointer items-center justify-between gap-3 border px-4 py-4 transition-colors ${
                  on ? "border-ah-ink bg-ah-ink text-ah-cream" : "border-ah-sand bg-ah-paper hover:border-ah-gold"
                }`}
              >
                <input
                  type="radio"
                  name="training"
                  value={o.value}
                  checked={on}
                  onChange={() => setTraining(o.value)}
                  className="sr-only"
                />
                <span className="font-ah-display text-[15px] font-medium">{o.label}</span>
                {o.note && (
                  <span className={`text-[12px] ${on ? "text-ah-soft-gold" : "text-ah-taupe"}`}>{o.note}</span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="ah-label">Your name</label>
          <input id="name" name="name" required maxLength={120} autoComplete="name" className="ah-field" />
        </div>
        <div>
          <label htmlFor="email" className="ah-label">Email</label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className="ah-field" />
        </div>
        <div>
          <label htmlFor="phone" className="ah-label">
            Mobile number <span className="ah-opt">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className="ah-field" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="ah-label">
          Tell us about you <span className="ah-opt">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={3000}
          className="ah-field resize-y"
          placeholder="What draws you to this training? What would you like to learn or change?"
        />
      </div>

      <div>
        <label htmlFor="heard" className="ah-label">
          How did you hear about Alpha Human? <span className="ah-opt">(optional)</span>
        </label>
        <input id="heard" name="heard" maxLength={200} className="ah-field" />
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ah_trap">Leave this empty</label>
        <input id="ah_trap" name="ah_trap" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && problem && (
        <p role="alert" className="border-l-2 border-[#b4462f] bg-[#fbeee9] px-4 py-3 text-[15px] text-[#7a2d1d]">
          {problem}
        </p>
      )}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="ah-btn ah-btn-ink disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send"} {status !== "sending" && <IconArrow />}
        </button>
        <p className="text-[13px] text-ah-taupe">{APPLY.privacy}</p>
      </div>
    </form>
  );
}
