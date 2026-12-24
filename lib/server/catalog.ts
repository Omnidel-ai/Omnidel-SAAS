import "server-only";
import { PLATFORM_API } from "@/config/routes";
import type { Catalog } from "@/types/catalog";
import { OmnidelApi } from "./omnidel";

/** A new price on the platform shows on the website within this many seconds. */
const FRESH = 300;

/** The plans and prices for our own pages. Null when the platform cannot be reached. */
export async function getCatalog(): Promise<Catalog | null> {
  const result = await new OmnidelApi().get<Catalog>(PLATFORM_API.catalog, { revalidate: FRESH });
  return result.ok ? result.item : null;
}
