import { PLATFORM_API } from "@/config/routes";
import { badRequest, ok, readBody, reply, text } from "@/lib/server/http";
import { OmnidelApi } from "@/lib/server/omnidel";
import { keepTicket } from "@/lib/server/ticket";
import { isCode, isMobile } from "@/lib/validation";

/** Checks the code, then keeps the registration ticket on the server's side of the visit. */
export async function POST(request: Request) {
  const body = await readBody(request), phone = text(body?.phone), code = text(body?.code);
  if (!isMobile(phone)) return badRequest("Enter a 10-digit Indian mobile number.");
  if (!isCode(code)) return badRequest("Enter the 6-digit code.");
  const result = await new OmnidelApi(request).post<{ registrationTicket: string; expiresIn: number; freeTrial?: boolean }>(PLATFORM_API.verifyCode, { phone, code });
  if (!result.ok) return reply(result);
  const response = ok({ verified: true, freeTrial: result.item.freeTrial !== false });
  keepTicket(response, result.item.registrationTicket, result.item.expiresIn);
  return response;
}
