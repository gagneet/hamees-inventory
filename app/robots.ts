import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-url'

// Only the marketing page and the order form are public content. /track/<token> links are
// credentials (see lib/order-tracking.ts) and the staff app is noindex — keep crawlers off both.
export default function robots(): MetadataRoute.Robots {
  return {
    // Longest match wins: these allows beat the blanket disallow. /_next/ and the imagery are
    // needed for crawlers to render the two public pages.
    rules: {
      userAgent: '*',
      allow: ['/$', '/order$', '/marketing/', '/_next/', '/logo.svg', '/favicon.svg'],
      disallow: ['/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
