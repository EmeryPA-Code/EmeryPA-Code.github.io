import { shopify } from '@/content/shopify';
import { config, absoluteUrl } from '@/content/shopify-config';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // eslint-disable-next-line react/no-danger
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

const providerId = absoluteUrl('/shopify/#negocio');

export function landingSchema() {
  const audit = config.prices.auditoria.from;
  const offers = [
    ...shopify.services.items.map((sv) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: sv.title, url: absoluteUrl(sv.page) } })),
    {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: shopify.engagement.audit.name },
      ...(audit !== null
        ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: audit, priceCurrency: 'EUR', valueAddedTaxIncluded: false } }
        : {}),
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': providerId,
        name: `${config.brand.name} — ${config.brand.role}`,
        url: absoluteUrl('/shopify/'),
        email: config.contact.email,
        image: absoluteUrl(shopify.meta.ogImage),
        description: shopify.meta.description,
        areaServed: { '@type': 'Country', name: config.brand.country },
        founder: { '@type': 'Person', name: config.brand.name, url: absoluteUrl('/') },
        knowsAbout: ['Shopify', 'CRO', 'Optimización de la conversión', 'Diseño de tiendas online', 'Desarrollo Shopify'],
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servicios Shopify', itemListElement: offers },
      },
      {
        '@type': 'FAQPage',
        mainEntity: shopify.faq.items.map((q) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: { '@type': 'Answer', text: q.answer },
        })),
      },
    ],
  };
}
