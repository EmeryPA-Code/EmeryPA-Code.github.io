'use client';

import { useEffect, useRef, useState } from 'react';
import { shopify } from '@/content/shopify';

// Escritorio: menú flotante con la sección activa cuando se pasa el hero.
// Móvil: barra fija con la llamada a la acción principal, que se oculta
// cuando el formulario o el pie están a la vista para no estorbar.
export default function FloatingNav() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = document.getElementById('inicio');
    const form = document.getElementById('contacto');
    const footer = document.querySelector('footer');
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const o = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.05 });
      o.observe(hero);
      observers.push(o);
    }
    if (form) {
      const o = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.1 });
      o.observe(form);
      observers.push(o);
    }
    if (footer) {
      const o = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
      o.observe(footer);
      observers.push(o);
    }

    const sections = shopify.floatingNav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => sectionObserver.observe(s));
    observers.push(sectionObserver);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const showDesktop = pastHero && !footerVisible;
  const showMobile = pastHero && !formVisible && !footerVisible;

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Secciones"
        className={`hidden lg:flex fixed top-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1 rounded-full border border-[#2A2A2E] bg-[#141416]/90 backdrop-blur-md p-1.5 shadow-2xl shadow-black/40 transition-all duration-300 ${
          showDesktop ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        {shopify.floatingNav.map((item) => (
          <a
            key={item.key}
            href={item.href}
            aria-current={active === item.key ? 'true' : undefined}
            tabIndex={showDesktop ? 0 : -1}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              active === item.key ? 'bg-[#2A2A2E] text-[#F5F5F3]' : 'text-[#9A9A9E] hover:text-[#F5F5F3]'
            }`}
          >
            {item.label}
          </a>
        ))}
        <a
          href={shopify.ctaHref}
          tabIndex={showDesktop ? 0 : -1}
          data-track="cta_click"
          data-track-location="nav_flotante"
          className="ml-1 bg-[#A6FF4D] text-[#0B0B0C] text-sm font-medium px-5 py-2 rounded-full hover:bg-[#b8ff70] transition-colors"
        >
          {shopify.ctaLabel}
        </a>
      </nav>

      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/95 to-transparent transition-transform duration-300 ${
          showMobile ? 'translate-y-0' : 'translate-y-full'
        }`}
        aria-hidden={!showMobile}
      >
        <a
          href={shopify.ctaHref}
          tabIndex={showMobile ? 0 : -1}
          data-track="cta_click"
          data-track-location="barra_movil"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#A6FF4D] py-4 text-[15px] font-medium text-[#0B0B0C] shadow-lg shadow-black/40"
        >
          {shopify.mobileCta}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </>
  );
}
