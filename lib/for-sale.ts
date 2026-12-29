import type { Catalog } from "@/types/catalog";

const MAIN = "omnipulse";

/** Our one plan, and the modules that can be added to it. Null while the platform sells no plan. */
export function forSale(catalog: Catalog) {
  const plan = catalog.plans.find((p) => p.slug === MAIN) ?? catalog.plans[0];
  return plan ? { plan, addOns: catalog.addons.filter((a) => !plan.modules.includes(a.module)) } : null;
}
