/**
 * Public address of the site, used for the canonical URL, sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL when deploying. Vercel's production domain is picked up on its own.
 */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
