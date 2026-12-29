"use client";

import { useState } from "react";
import { registerLink } from "@/lib/order";
import type { ModuleId } from "@/types/catalog";
import type { Offer } from "./offers";

/** What the visitor has chosen on the pricing page, and what it costs. The plan is always in; the others are added to it. */
export function usePlan(offers: Offer[]) {
  const [ids, setIds] = useState<ModuleId[]>([]);
  const chosen = offers.filter((o) => o.always || ids.includes(o.id));
  const plan = chosen.find((o) => o.always);

  return {
    has: (o: Offer) => chosen.includes(o),
    flip: (id: ModuleId) => setIds((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id])),
    total: chosen.reduce((sum, o) => sum + o.monthly, 0),
    /** Where to go on with this basket. */
    link: plan ? registerLink({ plan: plan.id, addOns: chosen.filter((o) => !o.always).map((o) => o.id) }) : null,
  };
}
