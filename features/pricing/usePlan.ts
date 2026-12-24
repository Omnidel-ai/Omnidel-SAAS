"use client";

import { useState } from "react";
import { registerLink } from "@/lib/order";
import { priceFor } from "@/lib/pricing";
import type { Billing, ModuleId } from "@/types/catalog";
import type { Offer } from "./offers";

/** What the visitor has chosen on the pricing page, and what it costs. The first module chosen is the plan, the others are added to it. */
export function usePlan(offers: Offer[], discountPercent: number) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [ids, setIds] = useState<ModuleId[]>(offers.slice(0, 1).map((o) => o.id));
  const chosen = offers.filter((o) => ids.includes(o.id));
  const [plan, ...addOns] = chosen;
  const price = (monthly: number) => priceFor(monthly, billing, discountPercent);

  return {
    billing,
    setBilling,
    chosen,
    has: (id: ModuleId) => ids.includes(id),
    flip: (id: ModuleId) => setIds((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id])),
    /** What this module adds to the price, on the chosen billing. The first one chosen is the plan. */
    price: (o: Offer) => price(plan && plan.id !== o.id ? (o.addOnMonthly ?? o.monthly) : o.monthly).perMonth,
    total: price(addOns.reduce((sum, o) => sum + (o.addOnMonthly ?? o.monthly), plan?.monthly ?? 0)),
    /** Where to go on with this basket; null while nothing is chosen. */
    link: plan ? registerLink({ plan: plan.id, billing, addOns: addOns.map((o) => o.id) }) : null,
  };
}
