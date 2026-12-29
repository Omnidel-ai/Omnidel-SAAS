import { modules } from "@/content/modules";
import { forSale } from "@/lib/for-sale";
import type { Catalog, Module } from "@/types/catalog";

/** A module that is for sale: the website's words with the platform's price. */
export interface Offer extends Module {
  /** Rupees a month for each person. */
  monthly: number;
  /** The plan itself: it is in every basket. */
  always: boolean;
}

/** What the pricing page sells: the plan first, then what can be added to it, in the website's order. */
export function offersFrom(catalog: Catalog): Offer[] {
  const sale = forSale(catalog);
  if (!sale) return [];
  const priceOf = (id: string) => (id === sale.plan.slug ? sale.plan.priceInrMonthly : sale.addOns.find((a) => a.module === id)?.priceInrMonthly);
  return modules
    .flatMap((m) => {
      const monthly = priceOf(m.id);
      return monthly === undefined ? [] : [{ ...m, monthly, always: m.id === sale.plan.slug }];
    })
    .sort((one, other) => Number(other.always) - Number(one.always));
}
