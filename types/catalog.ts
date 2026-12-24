export type Billing = "monthly" | "yearly";

/** The modules the website talks about. Same slugs as the platform. Which of them are for sale, and the price, is in the Catalog. */
export type ModuleId = "omnipulse" | "omnimart" | "omnistudio" | "inventory" | "storefront" | "omnimoney";

/** What the website says about a module. */
export interface Module {
  id: ModuleId;
  name: string;
  for: string;
  /** Planned, not built yet. */
  soon: boolean;
  features: string[];
}

/** What the platform sells today: GET /v1/contractor/catalog. Prices are in rupees a month, before the yearly discount. */
export interface Catalog {
  plans: { slug: string; name: string; priceInrMonthly: number; priceInrYearlyPerMonth: number; seatLimit: number | null; modules: string[] }[];
  addons: { module: string; name: string; priceInrMonthly: number }[];
  yearlyDiscountPercent: number;
  /** False while the platform cannot create new instances. */
  open: boolean;
}
