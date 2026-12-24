import { ROUTES } from "@/config/routes";
import { modules } from "@/content/modules";
import type { Billing, ModuleId } from "@/types/catalog";

/** A basket the visitor builds on the pricing page, carried to sign-up in the address. */
export interface Order {
  plan: ModuleId;
  billing: Billing;
  addOns: ModuleId[];
}

/** Ids older links used for the same modules. */
const OLD_IDS: Record<string, ModuleId> = { pulse: "omnipulse", mart: "omnimart", studio: "omnistudio" };

/** The module for an id from a link, or null when there is no such module. */
function moduleFromId(id: string): ModuleId | null {
  const slug = OLD_IDS[id] ?? id;
  return modules.find((m) => m.id === slug)?.id ?? null;
}

export function registerLink({ plan, billing, addOns }: Order): string {
  const query = new URLSearchParams({ plan, billing });
  if (addOns.length) query.set("addons", addOns.join(","));
  return `${ROUTES.register}?${query}`;
}

/** Reads a basket back from the address. Anything that is not a module we sell is left out. */
export function orderFromQuery(query: { get(name: string): string | null }): Omit<Order, "plan"> & { plan: ModuleId | null } {
  const addOns = (query.get("addons") ?? "").split(",").map(moduleFromId).filter((id) => id !== null);
  return { plan: moduleFromId(query.get("plan") ?? ""), billing: query.get("billing") === "yearly" ? "yearly" : "monthly", addOns: [...new Set(addOns)] };
}
