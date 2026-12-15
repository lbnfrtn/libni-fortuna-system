import { beforeEach, describe, expect, it } from "vitest";
import { promises as fs } from "node:fs";
import { enrol, getFunnel } from "@/lib/funnel";

// People on a payment plan get a letter for EVERY payment (3 days before, on the day, 3 days after).
// The "don't start the same sequence twice in 30 days" rule must not swallow those.
const DAY = 86_400_000;
const email = `weekly-${Date.now()}@example.com`;

describe("instalment reminders", () => {
  beforeEach(async () => { await fs.rm("data/funnel.test.json", { force: true }).catch(() => {}); });

  it("sends one letter per payment and per moment, and never the same one twice", async () => {
    const start = Date.parse("2027-01-20T01:00:00Z");
    const send = (key: string, now: number) => enrol({ email, name: "Weekly", trigger: "instalment-due", key, now, vars: { offer: "NLP", amount: "₱2,800", due: "soon", payment_link: "https://example.com" } });
    expect((await send("inst:LF-1:2:before3", start)).enrolled).toHaveLength(1);
    expect((await send("inst:LF-1:2:onday", start + 3 * DAY)).enrolled).toHaveLength(1);
    expect((await send("inst:LF-1:3:before3", start + 7 * DAY)).enrolled).toHaveLength(1);
    expect((await send("inst:LF-1:3:before3", start + 7 * DAY)).enrolled).toHaveLength(0);
    const d = await getFunnel();
    expect(d.enrolments.filter((e) => e.email === email)).toHaveLength(3);
  });
});
