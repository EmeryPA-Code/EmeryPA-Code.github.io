'use client';

import Link from 'next/link';
import { config } from '@/content/shopify-config';
import { servicePages } from '@/content/shopify-services';

export default function Footer() {
  const year = new Date().getFullYear();
  const link = 'hover:text-[#F5F5F3] transition-colors';

  return (
    <footer className="border-t border-[#1F1F22] pt-14 pb-28 lg:pb-14 text-sm text-[#9A9A9E]">
      <div className="max-w-content mx-auto px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-lg text-[#F5F5F3] mb-2">{config.brand.name}</p>
          <p className="mb-4">{config.brand.role}</p>
          <a href={`mailto:${config.contact.email}`} className={`${link} underline underline-offset-4`}>
            {config.contact.email}
          </a>
        </div>
        <nav aria-label="Servicios">
          <p className="text-[#F5F5F3] mb-3">Servicios</p>
          <ul className="space-y-2">
            {servicePages.map((s) => (
              <li key={s.slug}>
                <Link href={`/shopify/${s.slug}/`} className={link}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Recursos">
          <p className="text-[#F5F5F3] mb-3">Recursos</p>
          <ul className="space-y-2">
            <li>
              <Link href="/shopify/checklist/" className={link}>
                Checklist de conversión
              </Link>
            </li>
            <li>
              <Link href="/shopify/prompts/" className={link}>
                Prompts para Shopify
              </Link>
            </li>
            <li>
              <Link href="/ia/" className={link}>
                Webs y apps con IA
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="text-[#F5F5F3] mb-3">Más</p>
          <ul className="space-y-2">
            <li>
              <Link href="/" className={link}>
                Sobre mí
              </Link>
            </li>
            <li>
              <Link href="/privacidad/" className={link}>
                Privacidad
              </Link>
            </li>
            {config.analytics.ga4MeasurementId ? (
              <li>
                <button type="button" onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))} className={link}>
                  Configurar cookies
                </button>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
      <p className="max-w-content mx-auto px-5 md:px-10 mt-12 text-xs text-[#8E8E93]">
        © {year} {config.brand.name}. Shopify es una marca registrada de Shopify Inc. No soy partner oficial de Shopify.
      </p>
    </footer>
  );
}
