/** Facts about the site that are not text on a page. */
export const SITE_URL = "https://omnidel.ai";
/** Every customer's instance is at <their address>.omnidel.online. */
export const INSTANCE_DOMAIN = "omnidel.online";
/** The site running on a developer's computer, not the deployed one. */
export const isPreview = process.env.NODE_ENV === "development";
