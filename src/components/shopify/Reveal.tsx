'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Aparición suave sin librerías. El contenido es visible por defecto:
// solo se oculta si JS confirma que está fuera de pantalla, y se muestra
// igualmente pasado un tiempo de seguridad. Respeta «reducir movimiento».
export default function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    node.classList.add('reveal-pending');
    node.style.transitionDelay = `${delay}ms`;

    const show = () => {
      node.classList.add('reveal-in');
      node.classList.remove('reveal-pending');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    const fallback = window.setTimeout(show, 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
