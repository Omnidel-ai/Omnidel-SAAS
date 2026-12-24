import "server-only";

/** The one place that reads environment variables. Null when the platform API is not set up here. See .env.example. */
export function platformEnv(): { url: string; secret: string } | null {
  const url = process.env.OMNIDEL_API_URL, secret = process.env.OMNIDEL_WEBSITE_APP_SECRET;
  return url && secret ? { url: url.replace(/\/$/, ""), secret } : null;
}

export const isProduction = process.env.NODE_ENV === "production";
