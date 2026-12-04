import { z } from "zod";
import type { LeadEntry } from "@/lib/types";
import { TRAININGS } from "@/config/alpha-human";

// ============================================================================
// Alpha Human Training enquiries (libni.co/alphahumantraining/apply → /api/alpha-human).
// Each one is saved in the lead log (admin → Leads, source "alpha-human") and emailed to
// Libni with reply-to set to the person. Nobody is enrolled in a sequence and nothing is
// sent to the person: Libni replies in her own words.
// ============================================================================

export const AH_OFFER_SLUG = "alpha-human";

/** Training choices on the form → the label Libni sees. */
export const AH_TRAININGS: Record<string, string> = {
  ...Object.fromEntries(TRAININGS.map((t) => [t.slug, t.open ? t.name : `${t.name} (interest list)`])),
  unsure: "Not sure yet",
};

/** A person takes longer than this to fill in the form; bots usually don't. */
export const AH_MIN_FILL_MS = 2000;

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(120).transform((s) => s.replace(/\s+/g, " ")),
  email: z.string().trim().toLowerCase().email("Please check your email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((s) => s === "" || /^[0-9+()\-.\s]{6,40}$/.test(s), "Please check your mobile number.")
    .default(""),
  training: z.string().refine((s) => s in AH_TRAININGS, "Please choose a training (or “Not sure yet”)."),
  message: z.string().max(3000).default(""),
  heard: z.string().max(200).default(""),
});

export type AhEnquiry = z.infer<typeof schema> & { trainingLabel: string };

/**
 * Checks one form post. `{ bot: true }` for spam (answer "ok" and drop it), `{ error }` for a
 * person's mistake (shown on the form), or `{ data }` ready to save.
 */
export function checkAhEnquiry(body: unknown): { bot: true } | { error: string } | { data: AhEnquiry } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  // Hidden trap field with a name no browser or password manager autofills (libni.co learned that
  // an autofilled honeypot can drop real people — see leadSchema.company_website).
  if (typeof b.ah_trap === "string" && b.ah_trap.trim() !== "") return { bot: true };
  if (typeof b.elapsedMs === "number" && b.elapsedMs >= 0 && b.elapsedMs < AH_MIN_FILL_MS) return { bot: true };
  const r = schema.safeParse({
    name: typeof b.name === "string" ? b.name : "",
    email: typeof b.email === "string" ? b.email : "",
    phone: typeof b.phone === "string" ? b.phone : "",
    training: typeof b.training === "string" ? b.training : "",
    message: typeof b.message === "string" ? b.message.replace(/\r\n/g, "\n").trim() : "",
    heard: typeof b.heard === "string" ? b.heard.trim() : "",
  });
  if (!r.success) return { error: r.error.issues[0]?.message || "Please check the form." };
  return { data: { ...r.data, trainingLabel: AH_TRAININGS[r.data.training] } };
}

/** The lead-log row (answers are sensitive: admin-only, never logged). */
export function ahLeadEntry(d: AhEnquiry, at = new Date()): LeadEntry {
  const answers: Record<string, string> = { training: d.trainingLabel };
  if (d.message) answers.about = d.message;
  if (d.heard) answers.heard = d.heard;
  return {
    at: at.toISOString(),
    name: d.name,
    email: d.email,
    phone: d.phone || undefined,
    offerSlug: AH_OFFER_SLUG,
    track: "consumer",
    source: "alpha-human",
    sourceDetail: d.trainingLabel,
    waitlisted: false,
    tags: [`lead:${AH_OFFER_SLUG}`, `alpha-human:${d.training}`],
    answers,
  };
}

/** The email Libni gets for each enquiry. */
export function ahOwnerEmail(d: AhEnquiry): { subject: string; text: string } {
  return {
    subject: `Alpha Human enquiry: ${d.trainingLabel} — ${d.name}`,
    text: [
      `New enquiry from libni.co/alphahumantraining`,
      "",
      `Training: ${d.trainingLabel}`,
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Mobile: ${d.phone || "—"}`,
      `How they heard: ${d.heard || "—"}`,
      "",
      "About them:",
      d.message || "—",
      "",
      `Reply to this email to answer ${d.name} directly. It's also in your admin under Leads.`,
    ].join("\n"),
  };
}
