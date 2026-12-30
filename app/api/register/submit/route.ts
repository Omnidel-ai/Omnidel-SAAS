import { PLATFORM_API } from "@/config/routes";
import { badRequest, failed, readBody, reply } from "@/lib/server/http";
import { OmnidelApi } from "@/lib/server/omnidel";
import { dropTicket, readTicket } from "@/lib/server/ticket";
import { ERROR } from "@/types/api";

/**
 * Registers and creates the instance, free for 14 days. The ticket comes from the cookie, not the page. Nothing is paid; a
 * platform from before still asks for `payment`, and the new one passes it over.
 */
export async function POST(request: Request) {
  const body = await readBody(request);
  if (body === null) return badRequest("Send the registration as JSON.");
  const registrationTicket = readTicket(request);
  if (!registrationTicket) return failed(401, ERROR.expired, "Your number check has expired. Please verify your number again.");
  const result = await new OmnidelApi(request).post(PLATFORM_API.register, { ...body, registrationTicket, payment: { method: "demo" } });
  const response = reply(result);
  if (result.ok) dropTicket(response);
  return response;
}
