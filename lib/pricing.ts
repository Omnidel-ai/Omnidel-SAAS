import type { Billing } from "@/types/catalog";

export interface Price {
  /** The list price for one month. */
  monthly: number;
  /** What is paid each time: one month, or a whole year. */
  charge: number;
  /** What one month works out to on the chosen billing. */
  perMonth: number;
}

/** The one place a price is worked out, the way the API does it: yearly takes the discount off twelve months. */
export function priceFor(monthly: number, billing: Billing, discountPercent: number): Price {
  if (billing === "monthly") return { monthly, charge: monthly, perMonth: monthly };
  const left = 100 - discountPercent;
  return { monthly, charge: Math.round(monthly * 12 * left) / 100, perMonth: Math.round(monthly * left) / 100 };
}
