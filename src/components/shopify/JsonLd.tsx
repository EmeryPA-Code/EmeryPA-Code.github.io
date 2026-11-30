import { shopify } from '@/content/shopify';
import { config, absoluteUrl } from '@/content/shopify-config';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // eslint-disable-next-line react/no-danger
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

const providerId = absoluteUrl('/shopify/#negocio');

export function landingSchema() {
  const offers = [
    ...shopify.pricing.main.map((m) => ({ name: m.name, key: m.priceKey })),
    ...shopify.pricing.secondary.map((s) => ({ name: s.name, key: s.priceKey })),
  ].map(({ name, key }) => {
    const price = config.prices[key].from;
    return {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
      ...(price !== null
        ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'EUR', valueAddedTaxIncluded: false } }
        : {}),
    };
  });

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
