import "server-only";
import { isProduction } from "@/config/env";

/**
 * Proof that the visitor's mobile number was checked. The platform gives it after the code is right; it stays in a cookie
 * that only the server can read, so the page never sees it.
 */
const NAME = "od_reg_ticket";
const cookie = (value: string, maxAge: number) => `${NAME}=${value}; Path=/api/register; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${isProduction ? "; Secure" : ""}`;

export function readTicket(request: Request): string {
  const found = (request.headers.get("cookie") ?? "").split(/;\s*/).find((c) => c.startsWith(`${NAME}=`));
  return found ? decodeURIComponent(found.slice(NAME.length + 1)) : "";
}

export function keepTicket(response: Response, ticket: string, seconds: number) {
  response.headers.append("set-cookie", cookie(encodeURIComponent(ticket), Math.max(60, Math.floor(seconds || 900))));
}

export function dropTicket(response: Response) {
  response.headers.append("set-cookie", cookie("", 0));
}
