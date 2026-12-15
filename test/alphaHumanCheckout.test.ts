import { beforeEach, describe, expect, it } from "vitest";
import { getOffer, isSellable } from "@/config/offers";
import { buildPlanSchedule, createOrder, planTotal } from "@/lib/orders";
import { useMemStore } from "./helpers";

// Libni's four payment options for the Immersive NLP Practitioner Training (2026-12-15):
// Pay in Full ₱70,000 · Split 2 × ₱36,400 = ₱72,800 · Monthly ₱14,000 + 5 × ₱12,600 = ₱77,000 ·
// Weekly ₱11,200 + 26 × ₱2,800 = ₱84,000.
const offer = getOffer("alpha-human-nlp")!;
const plan = (id: string) => offer.plans!.find((p) => p.id === id)!;
const NOW = Date.UTC(2026, 11, 15, 4); // 15 Dec 2026

describe("Alpha Human checkout plans", () => {
  beforeEach(() => useMemStore());

  it("is on sale at ₱70,000 with her four options", () => {
    expect(isSellable(offer)).toBe(true);
    expect(offer.pricePHP).toBe(70000);
    expect(offer.plans!.map((p) => p.label)).toEqual(["Pay in Full", "Split Payment", "Monthly", "Weekly"]);
  });

  it("each option adds up to the total she wrote", () => {
    expect(planTotal(plan("full"))).toBe(70000);
    expect(planTotal(plan("split"))).toBe(72800);
    expect(planTotal(plan("monthly"))).toBe(77000);
    expect(planTotal(plan("weekly"))).toBe(84000);
  });

  it("builds the payment dates", () => {
    expect(buildPlanSchedule(plan("full"), NOW)).toEqual([{ n: 1, amountPHP: 70000, dueDate: "2026-12-15" }]);
    expect(buildPlanSchedule(plan("split"), NOW).map((s) => [s.amountPHP, s.dueDate])).toEqual([
      [36400, "2026-12-15"],
      [36400, "2027-01-15"],
    ]);
    const monthly = buildPlanSchedule(plan("monthly"), NOW);
    expect(monthly).toHaveLength(6);
    expect(monthly[0]).toEqual({ n: 1, amountPHP: 14000, dueDate: "2026-12-15" });
    expect(monthly[5]).toEqual({ n: 6, amountPHP: 12600, dueDate: "2027-05-15" });
    const weekly = buildPlanSchedule(plan("weekly"), NOW);
    expect(weekly).toHaveLength(27);
    expect(weekly[0]).toEqual({ n: 1, amountPHP: 11200, dueDate: "2026-12-15" });
    expect(weekly[1]).toEqual({ n: 2, amountPHP: 2800, dueDate: "2026-12-22" });
    expect(weekly[26]).toEqual({ n: 27, amountPHP: 2800, dueDate: "2027-06-15" });
  });

  it("creates an order whose first payment is the deposit (test mode, no money moves)", async () => {
    const order = await createOrder({
      offerSlug: "alpha-human-nlp", planType: "full", planId: "weekly",
      contact: { name: "Test Buyer", email: "test@example.com" }, createdBy: "test", now: NOW,
    });
    expect(order.planType).toBe("instalment");
    expect(order.planLabel).toBe("Weekly");
    expect(order.totalPHP).toBe(84000);
    expect(order.balancePHP).toBe(84000);
    expect(order.instalments[0].amountPHP).toBe(11200);
    expect(order.instalments[0].invoiceUrl).toBeTruthy();
  });

  it("refuses a plan that doesn't exist", async () => {
    await expect(
      createOrder({ offerSlug: "alpha-human-nlp", planType: "full", planId: "nope", contact: { name: "x", email: "x@example.com" }, createdBy: "test" })
    ).rejects.toThrow();
  });
});
