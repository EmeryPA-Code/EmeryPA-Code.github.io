'use client';

import { useEffect, useState } from 'react';
import { config } from '@/content/shopify-config';
import { captureFirstTouch, track } from '@/lib/analytics';

const CONSENT_KEY = 'emery_cookie_consent';
const GA_ID = config.analytics.ga4MeasurementId;

function loadGa() {
  if (!GA_ID || document.getElementById('ga4-script')) return;
  const s = document.createElement('script');
  s.id = 'ga4-script';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
}

// Captura el origen del lead, mide los clics en elementos con data-track
// y, solo si hay ID de GA4 configurado, gestiona el consentimiento de cookies.
export default function AnalyticsProvider() {
  const [askConsent, setAskConsent] = useState(false);

  useEffect(() => {
    captureFirstTouch();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      track(el.dataset.track!, {
        label: el.dataset.trackLabel || el.textContent?.trim().slice(0, 80),
        location: el.dataset.trackLocation,
      });
    };
    document.addEventListener('click', onClick);

    const openSettings = () => setAskConsent(true);
    window.addEventListener('open-cookie-settings', openSettings);

    if (GA_ID) {
      try {
        const saved = localStorage.getItem(CONSENT_KEY);
        if (saved === 'granted') loadGa();
        else if (!saved) setAskConsent(true);
      } catch {
        setAskConsent(true);
      }
    }

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('open-cookie-settings', openSettings);
    };
  }, []);

  if (!GA_ID || !askConsent) return null;

  const decide = (value: 'granted' | 'denied') => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // sin localStorage: la decisión dura esta visita
    }
    if (value === 'granted') loadGa();
    setAskConsent(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Preferencias de cookies"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-[60] rounded-2xl border border-[#2A2A2E] bg-[#141416] p-5 shadow-2xl text-sm text-[#9A9A9E]"
    >
      <p className="mb-4">
        Uso cookies de analítica (Google Analytics) solo si las aceptas, para saber cómo se usa la web.{' '}
        <a href="/privacidad/" className="underline text-[#F5F5F3]">
          Más información
        </a>
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => decide('denied')} className="flex-1 rounded-full border border-[#2A2A2E] px-4 py-2.5 text-[#F5F5F3] hover:border-[#F5F5F3]">
          Rechazar
        </button>
        <button type="button" onClick={() => decide('granted')} className="flex-1 rounded-full bg-[#F5F5F3] px-4 py-2.5 font-medium text-[#0B0B0C] hover:opacity-90">
          Aceptar
        </button>
      </div>
    </div>
  );
}
