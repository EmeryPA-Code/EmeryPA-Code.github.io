import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import { planner } from '@/content/planner';
import AnalyticsProvider from '@/components/shopify/AnalyticsProvider';
import './planner.css';

const display = Fraunces({ subsets: ['latin'], weight: '600', variable: '--planner-display', display: 'swap' });
const text = Manrope({ subsets: ['latin'], variable: '--planner-text', display: 'swap' });

const { meta } = planner;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.url },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: meta.url,
    siteName: 'Emery Piqueras',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: meta.ogImage, width: 1200, height: 630, alt: planner.title }],
  },
  twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: [meta.ogImage] },
};

export default function PlannerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${text.variable}`}>
      {children}
      <AnalyticsProvider />
    </div>
  );
}
