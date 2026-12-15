import type { Instalment, OfferPlan, Order, PaymentMethod, PaymentPlanType } from "@/lib/types";
import { getOffer } from "@/config/offers";
import { store } from "@/lib/store";
import { createInvoice } from "@/lib/xendit";
import { welcomeLink } from "@/lib/downloads";
import {
  addDays,
  addMonths,
  instalmentExternalId,
  manualReference,
  newOrderId,
  peso,
  splitInstalments,
  todayISO,
} from "@/lib/util";

export interface CreateOrderInput {
  offerSlug: string;
  planType: PaymentPlanType;
  contact: { name: string; email: string; phone?: string };
  createdBy: string; // desk user email
  /** Track D custom amount + description. If omitted, uses offer price. */
  customAmountPHP?: number;
  customDescription?: string;
  /** For offers with fixed plans (offer.plans): the chosen plan's id. Sets amounts, dates and planType. */
  planId?: string;
  /** Instalment plan overrides. */
  instalmentCount?: number;
  /** Deposit plan: when the balance is due (ISO). Defaults to +1 month. */
  balanceDueDate?: string;
  /** Override methods (rare). */
  methods?: PaymentMethod[];
  now?: number;
}

/** Build the instalment schedule (amounts + due dates) for a plan. No I/O. */
export function buildSchedule(
  planType: PaymentPlanType,
  total: number,
  opts: { instalmentCount?: number; depositFraction?: number; balanceDueDate?: string; now?: number }
): Array<{ n: number; amountPHP: number; dueDate: string }> {
  const today = todayISO(opts.now);
  if (planType === "full") {
    return [{ n: 1, amountPHP: total, dueDate: today }];
  }
  if (planType === "instalment") {
    const count = Math.max(1, opts.instalmentCount ?? 3);
    const parts = splitInstalments(total, count);
    return parts.map((amountPHP, i) => ({
      n: i + 1,
      amountPHP,
      dueDate: i === 0 ? today : addMonths(today, i),
    }));
  }
  // deposit + balance
  const frac = opts.depositFraction ?? 0.5;
  const deposit = Math.round(total * frac);
  const balance = total - deposit;
  return [
    { n: 1, amountPHP: deposit, dueDate: today },
    { n: 2, amountPHP: balance, dueDate: opts.balanceDueDate ?? addMonths(today, 1) },
  ];
}

/** The schedule for one of an offer's fixed plans (OfferPlan). No I/O. */
export function buildPlanSchedule(plan: OfferPlan, now?: number): Array<{ n: number; amountPHP: number; dueDate: string }> {
  const today = todayISO(now);
  const step = (k: number) => (k === 0 ? today : plan.every === "week" ? addDays(today, 7 * k) : addMonths(today, k));
  const out: Array<{ n: number; amountPHP: number; dueDate: string }> = [];
  if (plan.deposit) out.push({ n: 1, amountPHP: plan.deposit, dueDate: today });
  for (let i = 0; i < plan.count; i++) {
    out.push({ n: out.length + 1, amountPHP: plan.amount, dueDate: step(plan.deposit ? i + 1 : i) });
  }
  return out;
}

/** What a fixed plan costs in total. */
export const planTotal = (plan: OfferPlan) => (plan.deposit ?? 0) + plan.amount * plan.count;

/**
 * Create an order: compute the plan, generate the Xendit link for the FIRST
 * (due-now) instalment, and save the order. Later instalments get their link generated when due
 * (see generateInstalmentLink) so links never expire before they're needed.
 */
export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const offer = getOffer(input.offerSlug);
  if (!offer) throw new Error(`unknown offer: ${input.offerSlug}`);

  const fixed = input.planId ? offer.plans?.find((p) => p.id === input.planId) : undefined;
  if (input.planId && !fixed) throw new Error(`${offer.name} has no "${input.planId}" plan`);
  const total = fixed ? planTotal(fixed) : input.customAmountPHP ?? offer.pricePHP ?? 0;
  if (total <= 0) {
    throw new Error(
      `No price for "${offer.name}". Set a price in config/offers.ts or pass a custom amount.`
    );
  }
  // Guard against plans the offer doesn't allow (a fixed plan is allowed by definition).
  if (!fixed && input.planType === "instalment" && !offer.allowInstalments)
    throw new Error(`${offer.name} does not offer instalments`);
  if (!fixed && input.planType === "deposit" && !offer.allowDeposit)
    throw new Error(`${offer.name} does not offer a deposit plan`);

  const now = input.now ?? Date.now();
  const id = newOrderId(offer.slug, now);
  const methods = input.methods ?? offer.methods;
  const description =
    input.customDescription || `${offer.name}${offer.priceUnit ? ` (${offer.priceUnit})` : ""}`;

  const schedule = fixed
    ? buildPlanSchedule(fixed, now)
    : buildSchedule(input.planType, total, {
        instalmentCount: input.instalmentCount ?? offer.instalmentCount,
        depositFraction: offer.depositFraction,
        balanceDueDate: input.balanceDueDate,
        now,
      });
  const planType: PaymentPlanType = fixed ? (schedule.length > 1 ? "instalment" : "full") : input.planType;

  const instalments: Instalment[] = schedule.map((s) => ({
    n: s.n,
    amountPHP: s.amountPHP,
    dueDate: s.dueDate,
    externalId: instalmentExternalId(id, s.n),
    status: "pending",
  }));

  // Generate the link for the first instalment (due now).
  const first = instalments[0];
  const inv = await createInvoice({
    externalId: first.externalId,
    amountPHP: first.amountPHP,
    payerEmail: input.contact.email,
    description:
      instalments.length > 1 ? `${description} — payment 1 of ${instalments.length}` : description,
    methods,
    successRedirectUrl: welcomeLink({ id, offerSlug: offer.slug }),
  });
  first.invoiceUrl = inv.invoiceUrl;
  first.xenditInvoiceId = inv.xenditInvoiceId;

  const order: Order = {
    id,
    offerSlug: offer.slug,
    offerName: offer.name,
    planType,
    ...(fixed ? { planId: fixed.id, planLabel: fixed.label } : {}),
    totalPHP: total,
    description,
    contact: input.contact,
    instalments,
    amountPaidPHP: 0,
    balancePHP: total,
    status: "pending",
    createdAt: new Date(now).toISOString(),
    createdBy: input.createdBy,
    manual: { reference: manualReference() },
    events: [{ at: new Date(now).toISOString(), type: "created", note: `plan=${fixed ? fixed.id : planType} total=${peso(total)}` }],
  };

  await store().put(order);

  return order;
}

/** Generate (or regenerate) the Xendit link for a specific instalment. */
export async function generateInstalmentLink(orderId: string, n: number): Promise<Instalment> {
  const order = await store().get(orderId);
  if (!order) throw new Error("order not found");
  const inst = order.instalments.find((i) => i.n === n);
  if (!inst) throw new Error("instalment not found");
  if (inst.status === "paid") return inst;
  const offer = getOffer(order.offerSlug)!;
  const inv = await createInvoice({
    externalId: inst.externalId,
    amountPHP: inst.amountPHP,
    payerEmail: order.contact.email,
    description: `${order.description} — payment ${n} of ${order.instalments.length}`,
    methods: offer.methods,
    successRedirectUrl: welcomeLink(order),
  });
  inst.invoiceUrl = inv.invoiceUrl;
  inst.xenditInvoiceId = inv.xenditInvoiceId;
  order.events.push({ at: new Date().toISOString(), type: "link-generated", note: `instalment ${n}` });
  await store().put(order);
  return inst;
}

/** The next unpaid instalment (for the Desk balances view). */
export function nextUnpaid(order: Order): Instalment | undefined {
  return order.instalments.find((i) => i.status !== "paid");
}
