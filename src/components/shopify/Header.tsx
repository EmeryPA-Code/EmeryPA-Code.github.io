'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { shopify } from '@/content/shopify';

const SHOPIFY_ROOT = '/shopify/';

export default function Header() {
  const pathname = usePathname();
  const isRoot = pathname === '/shopify' || pathname === SHOPIFY_ROOT;
  const resolveHref = (hash: string) => (isRoot ? hash : `${SHOPIFY_ROOT}${hash}`);

  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // En escritorio, al pasar el hero el menú flotante toma el relevo.
  useEffect(() => {
    const hero = document.getElementById('inicio');
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: '-64px 0px 0px 0px',
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,transform] duration-300 ${
        solid ? 'bg-[#0B0B0C]/90 backdrop-blur-md border-b border-[#2A2A2E]' : 'bg-transparent'
      } ${pastHero && !open ? 'lg:-translate-y-full' : ''}`}
    >
      <div className="max-w-content mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-6">
        <Link href={SHOPIFY_ROOT} className="flex items-center gap-2.5 shrink-0" aria-label="Emery Piqueras, especialista Shopify: inicio">
          <span className="w-8 h-8 rounded-lg bg-[#F5F5F3] text-[#0B0B0C] flex items-center justify-center font-display font-bold text-sm">EP</span>
          <span className="leading-tight">
            <span className="block text-sm font-medium text-[#F5F5F3]">Emery Piqueras</span>
            <span className="block text-[11px] text-[#9A9A9E]">Shopify & CRO</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:flex items-center gap-8">
          {shopify.nav.map((item) => (
            <a key={item.href} href={resolveHref(item.href)} className="text-sm text-[#9A9A9E] hover:text-[#F5F5F3] transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={resolveHref(shopify.ctaHref)}
            data-track="cta_click"
            data-track-location="header"
            className="hidden sm:inline-flex items-center bg-[#A6FF4D] text-[#0B0B0C] text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#b8ff70] transition-colors"
          >
            {shopify.ctaLabel}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`block h-px w-6 bg-[#F5F5F3] transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`block h-px w-6 bg-[#F5F5F3] transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open ? (
        <nav id="menu-movil" aria-label="Menú móvil" className="lg:hidden h-[calc(100dvh-64px)] bg-[#0B0B0C] border-t border-[#2A2A2E] px-5 py-8 flex flex-col">
          <ul className="flex flex-col">
            {shopify.nav.map((item) => (
              <li key={item.href} className="border-b border-[#2A2A2E]">
                <a href={resolveHref(item.href)} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl text-[#F5F5F3]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={resolveHref(shopify.ctaHref)}
            onClick={() => setOpen(false)}
            data-track="cta_click"
            data-track-location="menu_movil"
            className="mt-8 inline-flex justify-center bg-[#A6FF4D] text-[#0B0B0C] font-medium px-6 py-4 rounded-full"
          >
            {shopify.ctaLabel}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
