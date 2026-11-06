import { plans, SEATS, YEARLY_DISCOUNT_PERCENT, type AddOnId, type Billing, type ModuleId, type PlanId } from "@/content/site";

/** A basket the visitor builds on the pricing page, carried in the URL. */
export interface Order {
  plan: PlanId;
  billing: Billing;
  addOns: AddOnId[];
}

export const MODULE_IDS: ModuleId[] = plans.map((p) => p.id);
/** Ids older links used for the same modules. */
const OLD_IDS: Record<string, ModuleId> = { pulse: "omnipulse", mart: "omnimart", studio: "omnistudio" };

/** The module slug for an id from a link, or null when there is no such module. */
export function moduleFromId(id: string): ModuleId | null {
  const slug = OLD_IDS[id] ?? id;
  return (MODULE_IDS as string[]).includes(slug) ? (slug as ModuleId) : null;
}

/** The way the API prices it: the plan's own module costs nothing extra; yearly takes the discount off twelve months. */
export function orderTotal(o: Order): { monthly: number; charge: number; perMonth: number } {
  const price = (id: ModuleId) => plans.find((p) => p.id === id)!.price.monthly;
  const monthly = price(o.plan) + o.addOns.filter((id) => id !== o.plan).reduce((s, id) => s + price(id), 0);
  const yearly = Math.round(monthly * 12 * (100 - YEARLY_DISCOUNT_PERCENT)) / 100;
  return o.billing === "yearly" ? { monthly, charge: yearly, perMonth: Math.round(monthly * (100 - YEARLY_DISCOUNT_PERCENT)) / 100 } : { monthly, charge: monthly, perMonth: monthly };
}

export { SEATS };

export function orderToQuery(o: Order): string {
  const q = new URLSearchParams({ plan: o.plan, billing: o.billing });
  const extra = o.addOns.filter((id) => id !== o.plan);
  if (extra.length) q.set("addons", extra.join(","));
  return q.toString();
}
