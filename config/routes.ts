/** Every address the site uses: its own pages, links to other places, and the two APIs. */
export const ROUTES = {
  home: "/",
  products: "/products",
  howItWorks: "/how-it-works",
  acharyas: "/acharya",
  pricing: "/pricing",
  register: "/register",
} as const;

const mail = (subject: string) => `mailto:ram.badrinathan@jvl.run?subject=${encodeURIComponent(subject)}`;

export const LINKS = {
  demo: mail("OmniPulse demo"),
  signup: mail("OmniDEL sign-up"),
  acharyaDemo: mail("Acharya demo"),
  enterprise: mail("OmniDEL enterprise"),
  privacy: "https://omnidel.ai/privacy-policy",
  terms: "https://omnidel.ai/terms-of-use",
  disclaimer: "https://omnidel.ai/disclaimer",
} as const;

/** This site's own API (app/api). The browser calls only these. */
export const SITE_API = {
  register: {
    catalog: "/api/register/catalog",
    sendCode: "/api/register/otp-request",
    verifyCode: "/api/register/otp-verify",
    address: "/api/register/address",
    submit: "/api/register/submit",
  },
} as const;

/** The OmniDEL platform API. Only the server calls these (lib/server/omnidel.ts). */
export const PLATFORM_API = {
  catalog: "/v1/contractor/catalog",
  sendCode: "/v1/contractor/auth/otp/request",
  verifyCode: "/v1/contractor/auth/otp/verify",
  address: "/v1/contractor/address",
  register: "/v1/contractor/register",
} as const;
