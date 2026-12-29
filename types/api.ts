/** The envelope of the platform API and of this site's own API: `{ item }`, or `{ error }` with a message people can read. */
export interface ApiFailure {
  code: string;
  message: string;
  /** Which rule refused, as a fixed word, when the platform says so. */
  reason?: string;
}

export type ApiEnvelope<T> = { item: T } | { error: ApiFailure };

/** The error codes the site acts on. */
export const ERROR = {
  invalid: "VALIDATION.FAILED",
  expired: "AUTH.TOKEN_INVALID",
  taken: "RESOURCE.CONFLICT",
  unavailable: "SERVER.UNAVAILABLE",
  server: "SERVER.ERROR",
  network: "NETWORK",
} as const;

/** The reasons for a refused registration that need their own screen. The same words as CONTRACTOR_REFUSAL on the platform. */
export const REFUSAL = {
  paymentRefused: "payment_refused",
  /** Nothing was charged: show the prices again. */
  priceChanged: "price_changed",
  /** Paid, and our team finishes the instance. Never ask for the payment again. */
  setupPending: "setup_pending",
} as const;
