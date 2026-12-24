import { priceFor } from "@/lib/pricing";
import type { Billing, Catalog } from "@/types/catalog";

/**
 * What the chosen modules cost, with the platform's own prices. The first chosen module that is a plan is the plan; the
 * others are added to it, unless the plan already has them.
 */
export function basketOf(catalog: Catalog | null, chosen: string[], billing: Billing) {
  const plan = catalog?.plans.find((p) => chosen.includes(p.slug)) ?? null;
  const addOns = (catalog?.addons ?? []).filter((a) => plan && chosen.includes(a.module) && !plan.modules.includes(a.module));
  const price = (monthly: number) => priceFor(monthly, billing, catalog?.yearlyDiscountPercent ?? 0);
  return { plan, addOns, price, total: plan ? price(addOns.reduce((sum, a) => sum + a.priceInrMonthly, plan.priceInrMonthly)) : null };
}
