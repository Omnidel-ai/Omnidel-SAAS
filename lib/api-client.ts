import { ERROR, type ApiEnvelope } from "@/types/api";

/** A failed call. The message is written for people and can be shown as it is; `code` and `reason` are for decisions. */
export class ApiError extends Error {
  constructor(message: string, readonly code: string, readonly reason?: string) {
    super(message);
  }
}

/**
 * How the browser talks to this site's own API. Every feature's service (for example features/register/service.ts) uses it,
 * so sign-in, retries or tracing can later be added here once.
 */
async function send<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, init);
  } catch {
    throw new ApiError("We could not reach OmniDEL. Check your connection and try again.", ERROR.network);
  }
  const body = (await response.json().catch(() => null)) as Partial<{ item: T; error: { code?: string; message?: string; reason?: string } }> | ApiEnvelope<T> | null;
  if (response.ok && body && "item" in body && body.item !== undefined) return body.item;
  const error = body && "error" in body ? body.error : undefined;
  throw new ApiError(error?.message ?? "Something went wrong. Please try again.", error?.code ?? ERROR.server, error?.reason);
}

export const api = {
  get: <T>(path: string, query?: Record<string, string>) => send<T>(query ? `${path}?${new URLSearchParams(query)}` : path),
  post: <T>(path: string, body: unknown) => send<T>(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }),
};
