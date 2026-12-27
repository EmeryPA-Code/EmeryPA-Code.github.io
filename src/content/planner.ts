// Textos de /planner/ (landing para descargar el PDF del planner 2027).

import { absoluteUrl } from './shopify-config';

export const planner = {
  meta: {
    title: 'Cómo hice mi planner de 2027 con Claude (PDF gratis)',
    description: 'Un domingo, ocho peticiones y nada de código. Descarga gratis el PDF donde cuento cómo fue.',
    url: absoluteUrl('/planner/'),
    ogImage: '/images/planner/og.jpg',
  },

  pdf: '/downloads/como-hice-mi-planner-2027-con-claude.pdf',
  cover: '/images/planner/portada-pdf.webp',

  title: 'Cómo hice mi planner de\u00a02027 con Claude',
  subtitle: 'Un domingo, ocho peticiones y nada de código. Descarga gratis el PDF donde lo cuento.',

  card: {
    title: 'Seis páginas, con mis prompts para copiar.',
    file: 'PDF gratis, en español',
    download: 'Descargar el PDF',
    note: 'Para hacerte el tuyo necesitas un plan de pago de Claude.',
  },
  youtube: { label: 'Mira qué más estoy construyendo en YouTube', url: 'https://www.youtube.com/@emerypiqueras' },

  credit: 'La idea salió de «Build your own 2027 planner with Claude», una guía gratuita de GABS (@gabstaketwo).',
};
