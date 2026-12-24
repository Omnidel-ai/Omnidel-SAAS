import { PLATFORM_API } from "@/config/routes";
import { badRequest, reply } from "@/lib/server/http";
import { OmnidelApi } from "@/lib/server/omnidel";
import { isAddress } from "@/lib/validation";

export async function GET(request: Request) {
  const prefix = new URL(request.url).searchParams.get("prefix") ?? "";
  if (!isAddress(prefix)) return badRequest("Use only lowercase letters and numbers.");
  return reply(await new OmnidelApi(request).get(`${PLATFORM_API.address}?prefix=${prefix}`));
}
