// Medición de eventos. Funciona con Google Analytics 4 (gtag) si está
// cargado y con consentimiento; si no, deja los eventos en window.dataLayer
// (útil para Google Tag Manager) y no envía nada a terceros.

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type EventName =
  | 'cta_click'
  | 'service_cta_click'
  | 'pricing_cta_click'
  | 'project_click'
  | 'resource_click'
  | 'form_start'
  | 'form_step'
  | 'form_submit_success'
  | 'form_submit_error'
  | 'valoracion_request'
  | 'whatsapp_click'
  | 'booking_click';

export function track(name: EventName | string, params: Params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
  if (typeof window.gtag === 'function') window.gtag('event', name, params);
}

const UTM_KEY = 'emery_first_touch';
const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

// Guarda el origen de la primera visita de la sesión (UTM, página de entrada y referer)
// para adjuntarlo a los formularios y saber de dónde viene cada lead.
export function captureFirstTouch() {
  try {
    if (sessionStorage.getItem(UTM_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const data: Record<string, string> = {
      landing_page: window.location.pathname,
      referrer: document.referrer || '(directo)',
    };
    UTM_FIELDS.forEach((f) => {
      const v = params.get(f);
      if (v) data[f] = v.slice(0, 100);
    });
    sessionStorage.setItem(UTM_KEY, JSON.stringify(data));
  } catch {
    // sin sessionStorage: no pasa nada
  }
}

export function getFirstTouch(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}');
  } catch {
    return {};
  }
}
