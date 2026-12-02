const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const vercelUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`
  : undefined;

export const siteUrl = configuredUrl ?? vercelUrl;
