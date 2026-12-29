export type QuestionId = "modules" | keyof Details | "prefix";
export type Stage = "phone" | "otp" | QuestionId | "pay" | "done" | "waiting";

export interface Availability {
  prefix: string;
  available: boolean;
  reason: string | null;
  suggestion: string | null;
  url: string;
}

export interface Details {
  ownerName: string;
  email: string;
  businessName: string;
  trade: string;
  city: string;
  state: string;
  teamSize: string;
  gstin: string;
}

export interface Registration extends Omit<Details, "gstin"> {
  phone: string;
  gstin: string | null;
  prefix: string;
  planSlug: string;
  /** The platform takes nothing else. */
  billing: "monthly";
  /** The amount on the button: when it is not the price any more, nothing is charged. */
  seenAmountInr: number;
  addons: string[];
  /** The words accepted before paying. */
  termsVersion: string;
}

/** The new instance. */
export interface Instance {
  prefix: string;
  url: string;
  status: string;
  orderId: string;
  amountInr: number;
  paymentReference: string;
}

/** Everything the customer tells us. Kept in the tab, so a reload does not lose it. */
export interface Answers {
  phone: string;
  details: Details;
  /** Null until somebody types an address themselves; until then it follows the business name. */
  prefix: string | null;
  modules: string[];
}
