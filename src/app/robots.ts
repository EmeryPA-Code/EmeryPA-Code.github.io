import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/content/shopify-config';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    // Los PDF se entregan a cambio del correo: que Google no los indexe.
    rules: { userAgent: '*', allow: '/', disallow: '/downloads/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
