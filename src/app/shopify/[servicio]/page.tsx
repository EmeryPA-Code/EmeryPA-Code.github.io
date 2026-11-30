import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { servicePages, getServicePage } from '@/content/shopify-services';
import { absoluteUrl } from '@/content/shopify-config';
import ServicePageView from '@/components/shopify/ServicePageView';

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((p) => ({ servicio: p.slug }));
}

export function generateMetadata({ params }: { params: { servicio: string } }): Metadata {
  const page = getServicePage(params.servicio);
  if (!page) return {};
  const url = absoluteUrl(`/shopify/${page.slug}/`);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: 'Emery Piqueras',
      locale: 'es_ES',
      type: 'website',
      images: [{ url: '/images/shopify/og-image.jpg', width: 1200, height: 630, alt: page.metaTitle }],
    },
    twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.metaDescription, images: ['/images/shopify/og-image.jpg'] },
  };
}

export default function ServiceRoute({ params }: { params: { servicio: string } }) {
  const page = getServicePage(params.servicio);
  if (!page) notFound();
  return <ServicePageView page={page} />;
}
