import { SITE_API } from "@/config/routes";
import { api } from "@/lib/api-client";
import type { Catalog } from "@/types/catalog";
import type { Availability, Instance, Registration } from "./types";

const at = SITE_API.register;

/** Every call sign-up makes. Each gives the answer, or throws an ApiError with a message people can read. */
export const registerService = {
  catalog: () => api.get<Catalog>(at.catalog),
  sendCode: (phone: string) => api.post<{ resendAfter?: number }>(at.sendCode, { phone }),
  verifyCode: (phone: string, code: string) => api.post<{ verified: true; freeTrial?: boolean }>(at.verifyCode, { phone, code }),
  checkAddress: (prefix: string) => api.get<Availability>(at.address, { prefix }),
  submit: (registration: Registration) => api.post<Instance>(at.submit, registration),
};
