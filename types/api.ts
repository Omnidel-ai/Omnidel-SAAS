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
  /** Nothing was charged: show the prices again. */
  priceChanged: "price_changed",
  /** The number has had its free trial, and they were not told yet. */
  trialUsed: "trial_used",
  /** Signed up, and our team finishes the instance. */
  setupPending: "setup_pending",
} as const;
