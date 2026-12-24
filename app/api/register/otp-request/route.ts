import { PLATFORM_API } from "@/config/routes";
import { badRequest, readBody, reply, text } from "@/lib/server/http";
import { OmnidelApi } from "@/lib/server/omnidel";
import { isMobile } from "@/lib/validation";

export async function POST(request: Request) {
  const phone = text((await readBody(request))?.phone);
  if (!isMobile(phone)) return badRequest("Enter a 10-digit Indian mobile number.");
  return reply(await new OmnidelApi(request).post(PLATFORM_API.sendCode, { phone }));
}
