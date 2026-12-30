export type QuestionId = "modules" | keyof Details | "prefix";
export type Stage = "phone" | "otp" | "again" | QuestionId | "start" | "done" | "waiting";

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
  /** The price that was shown: when it is not the price any more, nothing is made and they look again. */
  seenAmountInr: number;
  addons: string[];
  /** They were told that this number has had its free trial, and went on. */
  withoutTrial?: true;
  /** They ticked that they are 18 or older; without it nothing is sent. */
  adult: true;
  /** The words accepted before starting. */
  termsVersion: string;
}

/** The new instance. */
export interface Instance {
  prefix: string;
  url: string;
  status: string;
  orderId: string;
  amountInr: number;
  /** The last free day, `YYYY-MM-DD`; a platform from before does not send it. */
  trialLastDay?: string | null;
}

/** Everything the customer tells us. Kept in the tab, so a reload does not lose it. */
export interface Answers {
  phone: string;
  details: Details;
  /** Null until somebody types an address themselves; until then it follows the business name. */
  prefix: string | null;
  modules: string[];
}
