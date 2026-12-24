import { PLATFORM_API } from "@/config/routes";
import { reply } from "@/lib/server/http";
import { OmnidelApi } from "@/lib/server/omnidel";

export async function GET(request: Request) {
  return reply(await new OmnidelApi(request).get(PLATFORM_API.catalog));
}
