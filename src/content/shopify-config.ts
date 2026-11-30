// ─────────────────────────────────────────────────────────────
// Configuración del negocio Shopify: lo que más vas a cambiar.
// Precios, contacto, URL de la web y analítica viven aquí.
// ─────────────────────────────────────────────────────────────

import { site } from './site';

export const config = {
  // URL base de la web, sin barra final. Al pasar a dominio propio
  // (p. ej. https://tudominio.com) cambia SOLO esta línea: canonical,
  // sitemap, robots, Open Graph y datos estructurados la usan.
  siteUrl: 'https://emerypa-code.github.io',

  brand: {
    name: 'Emery Piqueras',
    role: 'Especialista en Shopify y CRO',
    country: 'España',
  },

  contact: {
    email: site.contact.email,
    // Formulario de Formspree que recibe las solicitudes (el mismo de toda la web).
    formspreeId: site.contactForm.formspreeId,
    // Opcional: número en formato internacional sin espacios ni «+», p. ej. '34600000000'.
    // Si lo dejas vacío, no se muestra el botón de WhatsApp.
    whatsapp: '',
    // Opcional: enlace de reserva (Calendly, Cal.com…). Vacío = no se muestra.
    bookingUrl: '',
    // Plazo de respuesta que prometes en la web.
    responseTime: '2–3 días laborables',
  },

  // Precios orientativos de partida, sin IVA. `from: null` = presupuesto a medida.
  prices: {
    auditoria: { from: 249, suffix: '' },
    optimizacion: { from: 690, suffix: '' },
    rediseno: { from: 1490, suffix: '' },
    creacion: { from: 1990, suffix: '' },
    desarrollo: { from: null as number | null, suffix: '' },
    mantenimiento: { from: 349, suffix: '/mes' },
  },
  pricesNote:
    'Precios orientativos de partida, sin IVA. El precio final depende del alcance y te lo paso cerrado, por escrito, antes de empezar.',

  analytics: {
    // ID de medición de Google Analytics 4 (formato G-XXXXXXXXXX).
    // Vacío = no se carga Analytics ni se muestra el aviso de cookies.
    ga4MeasurementId: '',
    // Código de verificación de Google Search Console (solo el valor de content="…").
    searchConsoleVerification: '',
  },
};

export type PriceKey = keyof typeof config.prices;

export function formatPrice(key: PriceKey) {
  const p = config.prices[key];
  if (p.from === null) return 'A medida';
  // Separador de miles con punto también en cifras de 4 dígitos (1.490 €).
  const amount = String(p.from).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${amount} €${p.suffix}`;
}

export function absoluteUrl(path = '/') {
  return `${config.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
