// Set NEXT_PUBLIC_SITE_URL to the approved public origin at build time.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteUrl =
  configuredUrl && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production")
    ? new URL("/", configuredUrl)
    : undefined;
