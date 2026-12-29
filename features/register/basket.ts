import { forSale } from "@/lib/for-sale";
import type { Catalog } from "@/types/catalog";

/** What the chosen modules cost for one person and month, with the platform's own prices. The plan is always in it. */
export function basketOf(catalog: Catalog | null, chosen: string[]) {
  const sale = catalog && forSale(catalog);
  if (!sale) return { plan: null, addOns: [], total: null };
  const addOns = sale.addOns.filter((a) => chosen.includes(a.module));
  return { plan: sale.plan, addOns, total: addOns.reduce((sum, a) => sum + a.priceInrMonthly, sale.plan.priceInrMonthly) };
}
