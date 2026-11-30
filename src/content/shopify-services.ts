// Páginas de servicio independientes (/shopify/<slug>/), una por intención de búsqueda.
// Textos propios en cada una para no duplicar contenido con la landing.

import { formatPrice, type PriceKey } from './shopify-config';
import type { ServiceId } from './shopify';

export type ServicePage = {
  slug: string;
  label: string;
  serviceId: ServiceId;
  priceKey: PriceKey;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  forYou: string[];
  notForYou: string[];
  includesTitle: string;
  includes: { title: string; text: string }[];
  steps: string[];
  faq: { question: string; answer: string }[];
  ctaTitle: string;
  ctaText: string;
  cta: string;
  relatedCase: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: 'crear-tienda-shopify',
    label: 'Creación de tiendas Shopify',
    serviceId: 'creacion',
    priceKey: 'creacion',
    metaTitle: 'Creación de tiendas Shopify a medida | Emery Piqueras',
    metaDescription:
      'Diseño y creación de tiendas Shopify profesionales desde cero: diseño a medida, configuración, catálogo y experiencia móvil. Precio desde ' +
      formatPrice('creacion') +
      ' + IVA.',
    eyebrow: 'CREACIÓN DE TIENDAS SHOPIFY',
    h1: 'Creación de tiendas Shopify pensadas para vender desde el primer día.',
    intro:
      'Lanzar con una plantilla tal cual es rápido, pero suele acabar en una tienda que no se distingue de las demás y que hay que rehacer al poco tiempo. Diseño y monto tu tienda Shopify con la estructura, el diseño y los detalles que necesita una marca que quiere crecer.',
    forYou: [
      'Vas a lanzar una marca nueva y quieres hacerlo bien a la primera.',
      'Vendes en otro canal (marketplaces, redes, tienda física) y quieres tu propia tienda.',
      'Quieres migrar a Shopify desde otra plataforma.',
    ],
    notForYou: ['Buscas la opción más barata posible.', 'Necesitas la tienda publicada en dos o tres días.'],
    includesTitle: 'Qué incluye la creación de tu tienda',
    includes: [
      { title: 'Diseño a medida', text: 'Home, colección y ficha de producto diseñadas para tu marca, no la plantilla por defecto.' },
      { title: 'Configuración completa', text: 'Pagos, envíos, impuestos, dominio, correos de la tienda y páginas legales básicas.' },
      { title: 'Catálogo y navegación', text: 'Estructura de colecciones, menú y filtros para que encontrar un producto sea fácil.' },
      { title: 'Móvil primero', text: 'Cada pantalla se revisa en móvil, que es donde compra la mayoría.' },
      { title: 'Base para crecer', text: 'Secciones editables para que puedas cambiar textos, imágenes y campañas sin tocar código.' },
      { title: 'Lanzamiento', text: 'Revisión técnica, pruebas de compra y explicación de cómo gestionar la tienda.' },
    ],
    steps: ['Análisis de tu marca, producto y cliente', 'Propuesta de estructura y diseño', 'Diseño y desarrollo en Shopify', 'Pruebas, lanzamiento y entrega'],
    faq: [
      {
        question: '¿Puedo editar la tienda yo después?',
        answer: 'Sí. Todo se construye con secciones editables desde el personalizador de Shopify, y te explico cómo actualizar productos, textos y campañas.',
      },
      {
        question: '¿Tengo que tener las fotos y los textos?',
        answer: 'Lo ideal es que tengas las fotos de producto. Con la estructura y los textos de las páginas clave te ayudo durante el proyecto.',
      },
      {
        question: '¿Puedes migrar mi tienda actual a Shopify?',
        answer: 'Sí. Revisamos qué hay que llevarse (productos, clientes, URLs) para no perder ventas ni posicionamiento en el cambio.',
      },
    ],
    ctaTitle: '¿Vas a lanzar tu tienda?',
    ctaText: 'Cuéntame qué vendes y cuándo quieres lanzar. Te respondo con los siguientes pasos y una primera estimación.',
    cta: 'Quiero crear mi tienda',
    relatedCase: 'Acuatoi',
  },
  {
    slug: 'optimizacion-cro-shopify',
    label: 'Optimización CRO',
    serviceId: 'optimizacion',
    priceKey: 'optimizacion',
    metaTitle: 'Optimización CRO para Shopify: mejora la conversión | Emery Piqueras',
    metaDescription:
      'Auditoría y optimización CRO de tiendas Shopify: fichas de producto, móvil, carrito y confianza. Detecto las fricciones que frenan la compra y las corrijo. Desde ' +
      formatPrice('optimizacion') +
      ' + IVA.',
    eyebrow: 'OPTIMIZACIÓN CRO PARA SHOPIFY',
    h1: 'Optimización CRO en Shopify: saca más partido del tráfico que ya tienes.',
    intro:
      'Si ya recibes visitas pero pocas compran, el problema rara vez es uno solo. Suelen ser varias fricciones pequeñas en la ficha, el móvil o el carrito. Las encuentro, las ordeno por impacto y las corrijo sobre tu tienda actual, sin rehacerla.',
    forYou: [
      'Tu tienda ya tiene tráfico y ventas, pero sientes que convierte menos de lo que podría.',
      'Inviertes en anuncios y quieres aprovechar mejor cada visita.',
      'Has hecho cambios por intuición y quieres un criterio claro.',
    ],
    notForYou: ['Tu tienda aún no tiene tráfico: primero hay que construir bien la base.', 'Buscas una garantía de resultados: nadie puede darla con honestidad.'],
    includesTitle: 'Qué reviso y mejoro',
    includes: [
      { title: 'Auditoría de conversión', text: 'Recorrido completo de compra en móvil y escritorio, con tu analítica como apoyo.' },
      { title: 'Fichas de producto', text: 'Fotos, textos, variantes, precio y dudas frecuentes donde se decide la compra.' },
      { title: 'Navegación y búsqueda', text: 'Menú, colecciones y filtros para llegar antes al producto adecuado.' },
      { title: 'Carrito y paso al pago', text: 'Costes visibles, envío gratis claro y menos pasos innecesarios.' },
      { title: 'Confianza', text: 'Reseñas, devoluciones, envíos y métodos de pago visibles en el momento justo.' },
      { title: 'Rendimiento', text: 'Revisión de apps y scripts que ralentizan la tienda, sobre todo en móvil.' },
    ],
    steps: ['Auditoría y priorización', 'Plan de mejoras acordado', 'Implementación en tu tienda', 'Revisión y siguiente ronda de mejoras'],
    faq: [
      {
        question: '¿En qué se diferencia de la auditoría CRO?',
        answer: `La auditoría (desde ${formatPrice('auditoria')} + IVA) es el diagnóstico con el informe priorizado. La optimización incluye la auditoría y además implemento las mejoras en tu tienda.`,
      },
      {
        question: '¿Cuánto tráfico necesito?',
        answer: 'No hay una cifra mágica, pero para tomar decisiones con datos conviene tener visitas y ventas regulares. Si no es tu caso, te lo diré en la valoración inicial.',
      },
      {
        question: '¿Vas a cambiar el diseño de mi tienda?',
        answer: 'Solo lo que haga falta. La optimización trabaja sobre lo que ya tienes. Si veo que necesita un rediseño, te lo propongo por separado.',
      },
    ],
    ctaTitle: '¿Quieres saber qué frena tu tienda?',
    ctaText: 'Mándame la URL y te respondo con una primera valoración de las oportunidades más claras.',
    cta: 'Quiero optimizar mi tienda',
    relatedCase: 'Piscinas Toi',
  },
  {
    slug: 'rediseno-tienda-shopify',
    label: 'Rediseño y desarrollo',
    serviceId: 'rediseno',
    priceKey: 'rediseno',
    metaTitle: 'Rediseño de tiendas Shopify y desarrollo a medida | Emery Piqueras',
    metaDescription:
      'Rediseño de tiendas Shopify y desarrollo de secciones y funcionalidades a medida. Mejor diseño, más rendimiento y menos apps. Desde ' +
      formatPrice('rediseno') +
      ' + IVA.',
    eyebrow: 'REDISEÑO Y DESARROLLO SHOPIFY',
    h1: 'Rediseño de tiendas Shopify sin empezar de cero.',
    intro:
      'Tu tienda funciona, pero se ha quedado pequeña para tu marca: plantilla genérica, apps que se pisan y secciones que no puedes adaptar. La rediseño y desarrollo lo que necesita a medida, manteniendo lo que ya te funciona.',
    forYou: [
      'Tu tienda no refleja la calidad de tu producto.',
      'Dependes de demasiadas apps y la tienda va lenta.',
      'Necesitas secciones o funcionalidades que tu tema no tiene.',
    ],
    notForYou: ['Solo necesitas cambiar un color o un texto.', 'Quieres una tienda completamente nueva desde cero (para eso está la creación).'],
    includesTitle: 'Qué incluye el rediseño',
    includes: [
      { title: 'Rediseño de páginas clave', text: 'Home, colecciones y ficha de producto con una dirección visual a la altura de tu marca.' },
      { title: 'Secciones a medida', text: 'Bloques nativos de Shopify, editables por ti, para campañas, packs o contenido de marca.' },
      { title: 'Funcionalidades personalizadas', text: 'Lo que tu tema no trae, programado en Liquid sin depender de otra app de pago.' },
      { title: 'Rendimiento', text: 'Limpieza de apps y scripts, imágenes optimizadas y un tema más ligero.' },
      { title: 'Experiencia móvil', text: 'Navegación, ficha y carrito revisados primero en móvil.' },
      { title: 'Sin perder lo que funciona', text: 'Se mantienen URLs, productos y lo que ya te da resultado.' },
    ],
    steps: ['Revisión de la tienda actual', 'Propuesta de rediseño y prioridades', 'Diseño y desarrollo en un tema duplicado', 'Revisión y publicación sin cortes'],
    faq: [
      {
        question: '¿Mi tienda deja de funcionar durante el rediseño?',
        answer: 'No. Trabajo sobre una copia del tema y solo se publica cuando está revisada y aprobada.',
      },
      {
        question: '¿Puedes desarrollar una funcionalidad concreta?',
        answer: 'Sí. Configuradores, packs, secciones de campaña o integraciones: lo presupuesto según el alcance como desarrollo personalizado.',
      },
      {
        question: '¿Puedo seguir usando mi tema actual?',
        answer: 'Muchas veces sí. Si tu tema es una buena base, lo adapto. Si te está limitando, te propongo alternativas con sus pros y contras.',
      },
    ],
    ctaTitle: '¿Tu tienda se ha quedado pequeña?',
    ctaText: 'Cuéntame qué te frena de tu tienda actual y qué te gustaría conseguir.',
    cta: 'Quiero mejorar mi tienda',
    relatedCase: 'Acuatoi',
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}
