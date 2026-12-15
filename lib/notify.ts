import { sendMail, mailConfigured } from "@/lib/mail";

// ============================================================================
// Internal alerts for Libni / the EA — "you got paid", "proof submitted",
// "instalment overdue". Always logged to the server log (Vercel → Logs), and
// also emailed to Libni when mail is live, so she's pinged on each sale and can
// personally follow up. The admin's Today page surfaces the same as live counts.
// ============================================================================

export function ownerEmail(): string {
  return (process.env.NOTIFY_OWNER_EMAIL || "hello@libni.co").trim();
}

export interface NotifyContact { name?: string; email?: string; phone?: string }

/**
 * `contact` (email, phone) goes in the email only, never in the server log, and
 * makes Libni's "Reply" go straight to that person.
 */
export async function notifyTeam(subject: string, detail: Record<string, unknown>, contact?: NotifyContact): Promise<void> {
  // eslint-disable-next-line no-console
  console.log(`[notify] ${subject}`, JSON.stringify(detail));
  // A heads-up email to Libni. Never let an alert failure affect a payment.
  try {
    const to = ownerEmail();
    if (!to || !mailConfigured()) return;
    const who = contact ? { email: contact.email, "whatsapp / mobile": contact.phone } : {};
    const lines = Object.entries({ ...detail, ...who }).filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => `${k}: ${v}`).join("\n");
    const r = await sendMail({ to, subject: `[libni.co] ${subject}`, text: `${subject}\n\n${lines}\n`, replyTo: contact?.email });
    // eslint-disable-next-line no-console
    if (!r.ok) console.error(`[notify] email failed: ${r.error}`);
  } catch {
    /* ignore — the log line above is still written */
  }
}
