/** Live site address — set NEXT_PUBLIC_SITE_URL on the host; used for SEO (sitemap, share cards, schema). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.foamtapes.in").replace(/\/$/, "");
