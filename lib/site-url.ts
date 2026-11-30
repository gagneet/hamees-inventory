/** Public origin of the marketing site (canonical, OpenGraph, robots, sitemap). Baked in at build time. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hameesattire.com').replace(/\/+$/, '')
