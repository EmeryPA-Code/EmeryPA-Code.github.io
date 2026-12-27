// Textos de /planner/ (landing que desbloquea el PDF del planner 2027).

import { absoluteUrl } from './shopify-config';

export const planner = {
  meta: {
    title: 'Cómo hice mi planner de 2027 con Claude (PDF gratis)',
    description: 'Un domingo, ocho peticiones y nada de código. Desbloquea gratis el PDF donde cuento cómo fue.',
    url: absoluteUrl('/planner/'),
    ogImage: '/images/planner/og.jpg',
  },

  pdf: '/downloads/como-hice-mi-planner-2027-con-claude.pdf',
  cover: '/images/planner/portada-pdf.webp',
  // Así llega a Formspree, para distinguirlo del resto de formularios.
  origin: 'Planner 2027 (PDF)',
  unlockStorageKey: 'planner-2027-desbloqueado',

  title: 'Cómo hice mi planner de\u00a02027 con Claude',
  subtitle: 'Un domingo, ocho peticiones y nada de código. Desbloquea gratis el PDF donde lo cuento.',

  form: {
    name: 'Nombre',
    email: 'Email',
    news: 'Avísame de tus próximos proyectos con\u00a0IA',
    submit: 'Desbloquear el PDF',
    submitting: 'Desbloqueando…',
    note: 'Para hacerte el tuyo necesitas un plan de pago de Claude.',
    privacy: 'Privacidad',
    error: 'No se han podido guardar tus datos. Vuelve a intentarlo o',
    errorLink: 'descarga el PDF directamente',
  },

  unlocked: {
    title: (name: string) => (name ? `Desbloqueado, ${name}.` : 'Ya lo tienes desbloqueado.'),
    file: 'PDF, 6 páginas',
    download: 'Descargar el PDF',
  },
  youtube: { label: 'Mira qué más estoy construyendo en YouTube', url: 'https://www.youtube.com/@emerypiqueras' },

  credit: 'La idea salió de «Build your own 2027 planner with Claude», una guía gratuita de GABS (@gabstaketwo).',
};
