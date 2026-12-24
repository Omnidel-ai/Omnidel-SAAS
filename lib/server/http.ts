import "server-only";
import { ERROR, type ApiFailure } from "@/types/api";
import type { ApiResult } from "./omnidel";

const headers = { "cache-control": "no-store" };

/** What a route handler sends back: `{ item }` or `{ error }`, never cached. */
export const ok = (item: unknown) => Response.json({ item }, { headers });
export const failed = (status: number, code: string, message: string) => refuse(status, { code, message });
const refuse = (status: number, error: ApiFailure) => Response.json({ error }, { status, headers });
export const badRequest = (message: string) => failed(400, ERROR.invalid, message);

/** Passes the platform's answer on to the browser. */
export const reply = (result: ApiResult<unknown>) => (result.ok ? ok(result.item) : refuse(result.status, result.error));

/** The JSON object in a request, or null when there is none. */
export async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const body: unknown = await request.json().catch(() => null);
  return body !== null && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
}

export const text = (value: unknown) => (typeof value === "string" ? value : "");
