import { describe, it, expect } from "vitest";
import { checkAhEnquiry, ahLeadEntry, ahOwnerEmail, AH_MIN_FILL_MS, AH_TRAININGS } from "@/lib/alphaHuman";
import { POST } from "@/app/api/alpha-human/route";
import { listLeads } from "@/lib/leadlog";

const good = {
  name: "  Maria   Santos ", email: " Maria@Example.com ", phone: "+63 917 123 4567",
  training: "nlp-practitioner", message: "Hello\r\nthere", heard: "Instagram", ah_trap: "", elapsedMs: 20000,
};

describe("Alpha Human enquiry check", () => {
  it("cleans a real enquiry and labels the training", () => {
    const r = checkAhEnquiry(good);
    expect(r).toEqual({
      data: {
        name: "Maria Santos", email: "maria@example.com", phone: "+63 917 123 4567", training: "nlp-practitioner",
        message: "Hello\nthere", heard: "Instagram", trainingLabel: "Immersive NLP Practitioner",
      },
    });
  });
  it("interest-list trainings say so", () => {
    expect(AH_TRAININGS.speaker).toBe("Speaker Training (interest list)");
    expect(AH_TRAININGS["master-nlp"]).toBeUndefined();
    expect(AH_TRAININGS.unsure).toBe("Not sure yet");
  });
  it("drops bots: trap filled or sent too fast", () => {
    expect(checkAhEnquiry({ ...good, ah_trap: "x" })).toEqual({ bot: true });
    expect(checkAhEnquiry({ ...good, elapsedMs: AH_MIN_FILL_MS - 1 })).toEqual({ bot: true });
  });
  it("gives people a plain message for mistakes", () => {
    expect(checkAhEnquiry({ ...good, name: " " })).toEqual({ error: "Please add your name." });
    expect(checkAhEnquiry({ ...good, email: "maria@" })).toEqual({ error: "Please check your email address." });
    expect(checkAhEnquiry({ ...good, training: "nope" })).toMatchObject({ error: expect.stringMatching(/training/) });
    expect(checkAhEnquiry({ ...good, phone: "call me" })).toEqual({ error: "Please check your mobile number." });
    expect(checkAhEnquiry(null)).toEqual({ error: "Please add your name." });
  });
  it("lead row keeps answers admin-side and tags the training", () => {
    const r = checkAhEnquiry(good);
    if (!("data" in r)) throw new Error("expected data");
    const row = ahLeadEntry(r.data, new Date("2026-12-04T10:00:00Z"));
    expect(row).toMatchObject({
      offerSlug: "alpha-human", source: "alpha-human", sourceDetail: "Immersive NLP Practitioner",
      tags: ["lead:alpha-human", "alpha-human:nlp-practitioner"], answers: { training: "Immersive NLP Practitioner", about: "Hello\nthere", heard: "Instagram" },
    });
    const mail = ahOwnerEmail(r.data);
    expect(mail.subject).toBe("Alpha Human enquiry: Immersive NLP Practitioner — Maria Santos");
    expect(mail.text).toMatch(/Mobile: \+63 917 123 4567/);
  });
});

describe("POST /api/alpha-human", () => {
  const post = (body: unknown, ip = "203.0.113.7") =>
    POST(new Request("http://localhost/api/alpha-human", {
      method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(body),
    }));

  it("records a real enquiry in the lead log", async () => {
    const res = await post({ ...good, email: "route@example.com" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    const lead = (await listLeads()).find((l) => l.email === "route@example.com");
    expect(lead?.offerSlug).toBe("alpha-human");
  });
  it("answers bots with ok but records nothing", async () => {
    const res = await post({ ...good, email: "bot@example.com", ah_trap: "spam" }, "203.0.113.8");
    expect(await res.json()).toEqual({ ok: true });
    expect((await listLeads()).some((l) => l.email === "bot@example.com")).toBe(false);
  });
  it("returns 400 with a message for a bad email", async () => {
    const res = await post({ ...good, email: "nope" }, "203.0.113.9");
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/email/);
  });
});
