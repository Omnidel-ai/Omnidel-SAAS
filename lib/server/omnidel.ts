import "server-only";
import { platformEnv } from "@/config/env";
import { ERROR, type ApiFailure } from "@/types/api";

export type ApiResult<T> = { ok: true; status: number; item: T } | { ok: false; status: number; error: ApiFailure };

/** Creating an instance can take about a minute. */
const TIMEOUT = 120_000;

/**
 * The site's one door to the OmniDEL platform API. With a visitor's request it passes on their address, for the platform's
 * limits; our own pages (lib/server/catalog.ts) have no visitor. The browser never calls the platform itself. A signed-in visitor's token would be added to `headers()`.
 */
export class OmnidelApi {
  constructor(private readonly request?: Request) {}

  /** With `revalidate` the answer is kept for that many seconds and shared by everybody. */
  get<T = unknown>(path: string, options: { revalidate?: number } = {}) {
    return this.call<T>("GET", path, undefined, options.revalidate);
  }

  post<T = unknown>(path: string, body: unknown) {
    return this.call<T>("POST", path, body);
  }

  private headers(secret: string, hasBody: boolean): Record<string, string> {
    const ip = this.request?.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || this.request?.headers.get("x-real-ip");
    return {
      accept: "application/json",
      "x-app-id": "website",
      "x-app-secret": secret,
      ...(ip ? { "x-client-ip": ip } : {}),
      ...(hasBody ? { "content-type": "application/json" } : {}),
    };
  }

  private async call<T>(method: "GET" | "POST", path: string, body?: unknown, revalidate?: number): Promise<ApiResult<T>> {
    const env = platformEnv();
    if (!env) return fail(503, ERROR.unavailable, "Sign-up is not available right now. Please try again shortly.");
    try {
      const response = await fetch(env.url + path, {
        method,
        headers: this.headers(env.secret, body !== undefined),
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        ...(revalidate === undefined ? { cache: "no-store" as const } : { next: { revalidate } }),
        signal: AbortSignal.timeout(TIMEOUT),
      });
      const json = (await response.json().catch(() => null)) as { item?: unknown; data?: unknown; error?: Partial<ApiFailure> } | null;
      if (response.ok && json) return { ok: true, status: response.status, item: (json.item ?? json.data ?? json) as T };
      return fail(response.status, json?.error?.code ?? ERROR.server, json?.error?.message ?? "Something went wrong. Please try again.", json?.error?.reason);
    } catch {
      return fail(502, ERROR.unavailable, "We could not reach OmniDEL. Please try again.");
    }
  }
}

const fail = (status: number, code: string, message: string, reason?: string) => ({ ok: false as const, status, error: { code, message, ...(reason ? { reason } : {}) } });
