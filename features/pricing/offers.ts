import { modules } from "@/content/modules";
import type { Catalog, Module } from "@/types/catalog";

/** A module that is for sale: the website's words with the platform's prices. */
export interface Offer extends Module {
  /** Rupees a month as the plan. */
  monthly: number;
  /** Rupees a month when it is added to another plan; null when it cannot be added. */
  addOnMonthly: number | null;
  seats: number | null;
}

/** What the pricing page sells: only what is in the platform's catalog, in the website's order. */
export function offersFrom(catalog: Catalog): Offer[] {
  return modules.flatMap((m) => {
    const plan = catalog.plans.find((p) => p.slug === m.id);
    if (!plan) return [];
    return [{ ...m, monthly: plan.priceInrMonthly, addOnMonthly: catalog.addons.find((a) => a.module === m.id)?.priceInrMonthly ?? null, seats: plan.seatLimit }];
  });
}
