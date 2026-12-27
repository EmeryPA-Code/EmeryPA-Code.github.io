import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/content/shopify-config';
import { servicePages } from '@/content/shopify-services';

export const dynamic = 'force-static';

// Se genera en cada build con la URL base de shopify-config.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/shopify/'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...servicePages.map((p) => ({ url: absoluteUrl(`/shopify/${p.slug}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: absoluteUrl('/shopify/checklist/'), lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: absoluteUrl('/shopify/prompts/'), lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: absoluteUrl('/ia/'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/ia/kit/'), lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: absoluteUrl('/planner/'), lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: absoluteUrl('/privacidad/'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
