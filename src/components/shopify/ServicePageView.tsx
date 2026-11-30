import Image from 'next/image';
import Link from 'next/link';
import type { ServicePage } from '@/content/shopify-services';
import { servicePages } from '@/content/shopify-services';
import { shopify } from '@/content/shopify';
import { config, formatPrice, absoluteUrl } from '@/content/shopify-config';
import Header from './Header';
import Footer from './Footer';
import Reveal from './Reveal';
import { JsonLd } from './JsonLd';

const wrap = 'max-w-content mx-auto px-5 md:px-10';

function Check({ className = 'text-[#A6FF4D]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`w-4 h-4 mt-[3px] shrink-0 ${className}`} fill="none" aria-hidden="true">
      <path d="M3 8.5 6.2 12 13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ServicePageView({ page }: { page: ServicePage }) {
  const related = shopify.portfolio.items.find((c) => c.name === page.relatedCase);
  const others = servicePages.filter((p) => p.slug !== page.slug);
  const contactHref = `/shopify/?servicio=${page.serviceId}#contacto`;
  const url = absoluteUrl(`/shopify/${page.slug}/`);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.h1,
        serviceType: page.eyebrow.toLowerCase(),
        url,
        description: page.metaDescription,
        areaServed: { '@type': 'Country', name: config.brand.country },
        provider: { '@id': absoluteUrl('/shopify/#negocio') },
        ...(config.prices[page.priceKey].from !== null
          ? {
              offers: {
                '@type': 'Offer',
                priceSpecification: { '@type': 'PriceSpecification', minPrice: config.prices[page.priceKey].from, priceCurrency: 'EUR', valueAddedTaxIncluded: false },
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Shopify', item: absoluteUrl('/shopify/') },
          { '@type': 'ListItem', position: 2, name: page.label, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })),
      },
    ],
  };

  return (
    <div className="shopify-landing font-sans text-[#F5F5F3]">
      <Header />
      <main id="contenido">
        <section className="pt-28 md:pt-40 pb-16 md:pb-24">
          <div className={wrap}>
            <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-[#9A9A9E]">
              <Link href="/shopify/" className="hover:text-[#F5F5F3]">
                Shopify
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span className="text-[#F5F5F3]">{page.label}</span>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8">
                <p className="text-xs tracking-[0.18em] font-medium mb-5 text-[#A6FF4D]">{page.eyebrow}</p>
                <h1 className="font-display font-bold tracking-tight leading-[1.05] text-[36px] sm:text-5xl lg:text-[58px] mb-6">{page.h1}</h1>
                <p className="text-lg text-[#A1A1A6] leading-relaxed max-w-2xl mb-9">{page.intro}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={contactHref}
                    data-track="service_cta_click"
                    data-track-label={page.serviceId}
                    data-track-location="pagina_servicio_hero"
                    className="inline-flex items-center justify-center gap-2 bg-[#A6FF4D] text-[#0B0B0C] font-medium px-7 py-4 rounded-full hover:bg-[#b8ff70] transition-colors"
                  >
                    {page.cta} <span aria-hidden="true">→</span>
                  </a>
                  <a href="/shopify/#precios" className="inline-flex items-center justify-center px-7 py-4 rounded-full border border-[#2A2A2E] hover:border-[#6E6E73] transition-colors">
                    Ver todos los precios
                  </a>
                </div>
              </div>
              <aside className="lg:col-span-4 lg:pt-14">
                <div className="rounded-2xl border border-[#2A2A2E] bg-[#141416] p-6">
                  <p className="text-sm text-[#9A9A9E]">Desde</p>
                  <p className="font-display text-4xl font-bold mb-1">{formatPrice(page.priceKey)}</p>
                  <p className="text-sm text-[#9A9A9E] mb-5">+ IVA · precio cerrado antes de empezar</p>
                  <p className="text-sm text-[#9A9A9E]">Respuesta en {config.contact.responseTime}.</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-[#111113]">
          <div className={`${wrap} grid grid-cols-1 md:grid-cols-2 gap-10`}>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Es para ti si…</h2>
              <ul className="space-y-4">
                {page.forYou.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[#D6D6D3]">
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">No es para ti si…</h2>
              <ul className="space-y-4">
                {page.notForYou.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[#9A9A9E]">
                    <span aria-hidden="true" className="w-4 shrink-0 text-center">—</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={wrap}>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-12 max-w-2xl">{page.includesTitle}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2A2A2E] border border-[#2A2A2E] rounded-2xl overflow-hidden">
              {page.includes.map((inc) => (
                <li key={inc.title} className="bg-[#0B0B0C] p-6 md:p-8">
                  <h3 className="font-display text-lg font-bold mb-2">{inc.title}</h3>
                  <p className="text-[15px] text-[#9A9A9E] leading-relaxed">{inc.text}</p>
                </li>
              ))}
            </ul>
            <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {page.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3 text-[#D6D6D3]">
                  <span className="font-display text-sm text-[#A6FF4D] tabular-nums pt-0.5">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {related && related.image ? (
          <section className="paper bg-[#F2F0EA] text-[#111111] py-16 md:py-24">
            <Reveal className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`}>
              <div className="lg:col-span-6 rounded-xl overflow-hidden border border-black/10 shadow-xl">
                <Image src={related.image.src} alt={related.image.alt} width={related.image.width} height={related.image.height} sizes="(min-width:1024px) 560px, 100vw" className="w-full h-auto" />
              </div>
              <div className="lg:col-span-6">
                <p className="text-xs tracking-[0.14em] uppercase text-[#55534D] mb-3">Proyecto relacionado · {related.type}</p>
                <h2 className="font-display text-3xl font-bold mb-4">{related.name}</h2>
                <p className="text-[#55534D] leading-relaxed mb-6">{related.solution}</p>
                <Link href="/shopify/#proyectos" className="font-medium underline underline-offset-4">
                  Ver todos los proyectos
                </Link>
              </div>
            </Reveal>
          </section>
        ) : null}

        <section className="py-16 md:py-24 bg-[#111113]">
          <div className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-10`}>
            <h2 className="lg:col-span-4 font-display text-3xl font-bold">Preguntas frecuentes</h2>
            <div className="lg:col-span-8 border-t border-[#2A2A2E]">
              {page.faq.map((q) => (
                <details key={q.question} className="faq-item group border-b border-[#2A2A2E]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6">
                    <h3 className="font-display text-lg">{q.question}</h3>
                    <span aria-hidden="true" className="shrink-0 w-8 h-8 rounded-full border border-[#2A2A2E] flex items-center justify-center text-[#A6FF4D] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-6 pr-12 text-[#A1A1A6] leading-relaxed">{q.answer}</p>
                </details>
              ))}
              <p className="pt-6 text-sm text-[#9A9A9E]">
                ¿Más dudas? Mira las{' '}
                <Link href="/shopify/#faq" className="underline text-[#F5F5F3]">
                  preguntas frecuentes generales
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 text-center">
          <div className={wrap}>
            <h2 className="font-display font-bold tracking-tight text-3xl md:text-5xl max-w-3xl mx-auto mb-5">{page.ctaTitle}</h2>
            <p className="text-lg text-[#A1A1A6] max-w-xl mx-auto mb-9">{page.ctaText}</p>
            <a
              href={contactHref}
              data-track="service_cta_click"
              data-track-label={page.serviceId}
              data-track-location="pagina_servicio_final"
              className="inline-flex items-center justify-center gap-2 bg-[#A6FF4D] text-[#0B0B0C] text-lg font-medium px-9 py-5 rounded-full hover:bg-[#b8ff70] transition-colors"
            >
              {page.cta} <span aria-hidden="true">→</span>
            </a>
            <p className="mt-12 text-sm text-[#9A9A9E]">
              Otros servicios:{' '}
              {others.map((o, i) => (
                <span key={o.slug}>
                  {i > 0 ? ' · ' : ''}
                  <Link href={`/shopify/${o.slug}/`} className="underline hover:text-[#F5F5F3]">
                    {o.label}
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={schema} />
    </div>
  );
}
