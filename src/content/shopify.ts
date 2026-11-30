// Todo el contenido editable de /shopify/ vive aquí.
// Precios, contacto y URL base están en shopify-config.ts.

import { config, formatPrice, absoluteUrl } from './shopify-config';

export type ServiceId = 'creacion' | 'optimizacion' | 'rediseno' | 'auditoria' | 'mantenimiento' | 'asesoramiento';

export const shopify = {
  meta: {
    title: 'Especialista Shopify y CRO en España | Emery Piqueras',
    description:
      'Creación, rediseño y optimización CRO de tiendas Shopify. Diseño experiencias de compra con menos fricciones para convertir más visitas en clientes. Pide una valoración inicial gratuita.',
    url: absoluteUrl('/shopify/'),
    ogImage: '/images/shopify/og-image.jpg',
  },

  nav: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Metodología', href: '#metodologia' },
    { label: 'Auditoría', href: '#empezar' },
    { label: 'FAQ', href: '#faq' },
  ],
  ctaLabel: 'Solicitar valoración inicial',
  ctaHref: '#contacto',

  floatingNav: [
    { key: 'servicios', label: 'Servicios', href: '#servicios' },
    { key: 'proyectos', label: 'Proyectos', href: '#proyectos' },
    { key: 'metodologia', label: 'Método', href: '#metodologia' },
    { key: 'empezar', label: 'Auditoría', href: '#empezar' },
    { key: 'faq', label: 'FAQ', href: '#faq' },
  ],
  mobileCta: 'Solicitar valoración inicial',

  hero: {
    eyebrow: 'ESPECIALISTA EN SHOPIFY & CRO',
    headline: ['Tu tienda Shopify no necesita solo verse bien.', 'Necesita vender mejor.'],
    subtitle:
      'Diseño, desarrollo y optimizo tiendas Shopify para marcas que quieren ofrecer una mejor experiencia de compra, eliminar fricciones y convertir más visitantes en clientes.',
    ctaPrimary: 'Solicitar valoración inicial',
    ctaSecondary: 'Ver proyectos',
    reassurance: [`Respuesta en ${config.contact.responseTime}`, 'Sin compromiso', 'Trato directo conmigo'],
    shots: [
      {
        src: '/images/shopify/acuatoi-black-friday.webp',
        width: 800,
        height: 1000,
        alt: 'Landing de Black Friday a medida en la tienda Shopify de Acuatoi',
        caption: 'Acuatoi · Landing de campaña a medida',
      },
      {
        src: '/images/shopify/store-3.webp',
        width: 900,
        height: 445,
        alt: 'Página de inicio de la tienda Shopify de Acuatoi',
        caption: 'Acuatoi · Home',
      },
      {
        src: '/images/shopify/store-4.webp',
        width: 900,
        height: 408,
        alt: 'Página de inicio de la tienda online de Piscinas Toi',
        caption: 'Piscinas Toi · E-commerce',
      },
    ],
  },

  trust: {
    label: 'Experiencia en e-commerce con',
    items: [
      { src: '/images/logos/hawkers.png', alt: 'Hawkers', width: 707, height: 353 },
      { src: '/images/logos/phone-house.png', alt: 'Phone House', width: 641, height: 389 },
      { src: '/images/logos/piscinas-toi.png', alt: 'Piscinas Toi', width: 508, height: 491 },
      { src: '/images/logos/white-gorilla.png', alt: 'White Gorilla Co', width: 772, height: 1083 },
    ],
  },

  problems: {
    tag: 'DÓNDE SE PIERDEN LAS VENTAS',
    headline: '¿Estás perdiendo ventas sin darte cuenta?',
    intro:
      'La mayoría de tiendas no tienen un problema de tráfico. Tienen pequeñas fricciones que, sumadas, hacen que la gente se vaya sin comprar. Las detecto y las corrijo, empezando por las que más pesan.',
    items: [
      { problem: 'Recibes visitas, pero pocas terminan comprando.', fix: 'Reviso el recorrido completo, de la entrada al pago, y priorizo lo que frena la compra.' },
      { problem: 'Tu tienda no transmite suficiente confianza.', fix: 'Envíos, devoluciones, reseñas y pagos visibles donde se toma la decisión.' },
      { problem: 'La experiencia móvil dificulta la compra.', fix: 'Diseño primero para el móvil: navegación, filtros, ficha y carrito a un pulgar.' },
      { problem: 'Tus fichas de producto no convencen.', fix: 'Estructura, fotos y textos que responden a las dudas antes de que aparezcan.' },
      { problem: 'Tu web tarda demasiado en cargar.', fix: 'Menos apps y scripts, imágenes optimizadas y un tema más ligero.' },
      { problem: 'Tu diseño no refleja la calidad de tu marca.', fix: 'Secciones a medida que cuentan tu marca, no la plantilla de otros.' },
      { problem: 'Inviertes en tráfico y no le sacas todo el partido.', fix: 'Antes de pagar más por visitas, haz que las que ya tienes compren mejor.' },
    ],
    cta: 'Solicitar valoración inicial',
  },

  services: {
    tag: 'SERVICIOS',
    headline: ['Soluciones profesionales para tu ecommerce.', 'Cada una pensada para un momento distinto de tu tienda.'],
    labels: { forWho: 'Para quién es', problems: 'Qué resuelve', value: 'Lo que ganas' },
    items: [
      {
        id: 'creacion' as ServiceId,
        number: '01',
        title: 'Creación de tiendas Shopify',
        forWho: 'Marcas que van a lanzar su tienda o migran a Shopify y quieren hacerlo bien a la primera.',
        problems: [
          'Una plantilla tal cual no transmite el nivel de tu marca.',
          'Rehacer la tienda a los pocos meses cuesta tiempo y ventas.',
          'Lanzar sin una estructura clara complica crecer después.',
        ],
        value: 'Una tienda que inspira confianza desde el primer pedido, con una base técnica y comercial preparada para crecer.',
        benefits: ['Imagen profesional desde el lanzamiento', 'Experiencia de compra pensada para móvil', 'Autonomía para gestionar campañas y contenido'],
        model: 'Proyecto a medida',
        cta: 'Hablemos de tu proyecto',
        page: '/shopify/crear-tienda-shopify/',
      },
      {
        id: 'optimizacion' as ServiceId,
        number: '02',
        title: 'Optimización CRO',
        forWho: 'Tiendas con tráfico y ventas que sienten que convierten menos de lo que deberían.',
        problems: [
          'Muchas visitas y pocas compras.',
          'Abandonos en la ficha de producto o en el carrito.',
          'Inversión en tráfico que no rinde lo esperado.',
        ],
        value: 'Sacas más partido al tráfico que ya pagas, con prioridades claras basadas en tus datos y mejoras implementadas, no solo un informe.',
        benefits: ['Fricciones detectadas y ordenadas por impacto', 'Fichas, móvil, carrito y confianza optimizados', 'Mejora continua con un criterio claro'],
        model: 'Plan de optimización personalizado',
        cta: 'Quiero optimizar mi tienda',
        page: '/shopify/optimizacion-cro-shopify/',
      },
      {
        id: 'rediseno' as ServiceId,
        number: '03',
        title: 'Rediseño y desarrollo Shopify',
        forWho: 'Marcas consolidadas cuya tienda se ha quedado por debajo de su producto o depende de demasiadas apps.',
        problems: [
          'El diseño no refleja la calidad de tu marca.',
          'La tienda va lenta por apps y scripts acumulados.',
          'Necesitas funcionalidades que tu tema no ofrece.',
        ],
        value: 'Una tienda a la altura de tu marca, más rápida y con las funcionalidades que tu negocio necesita, sin empezar de cero.',
        benefits: ['Diseño coherente con tu posicionamiento', 'Menos dependencia de apps de pago', 'Secciones a medida que tu equipo puede editar'],
        model: 'Soluciones adaptadas a tu ecommerce',
        cta: 'Solicitar propuesta personalizada',
        page: '/shopify/rediseno-tienda-shopify/',
      },
    ],
  },

  portfolio: {
    tag: 'PROYECTOS',
    headline: 'Trabajo real, explicado sin adornos.',
    intro:
      'Proyectos en los que he trabajado, con lo que había que resolver y lo que hice. Cuando no hay métricas que pueda enseñar, no me las invento.',
    // Para añadir un proyecto, copia un bloque. Campos opcionales:
    // `before` / `after` (capturas antes y después) y `metrics` (solo datos verificables).
    items: [
      {
        name: 'Acuatoi',
        type: 'Proyecto propio · Shopify',
        year: '2026',
        url: 'https://acuatoi.com/pages/black-friday',
        urlLabel: 'Ver la landing en directo',
        image: { src: '/images/shopify/acuatoi-black-friday.webp', width: 800, height: 1000, alt: 'Landing de Black Friday de Acuatoi en formato catálogo de revista' },
        secondaryImage: { src: '/images/shopify/store-3.webp', width: 900, height: 445, alt: 'Home de la tienda Acuatoi' },
        problem:
          'Lanzar desde cero una marca de merch y lifestyle con una identidad retro muy marcada, y que su Black Friday no pareciera una rejilla de descuentos más.',
        solution:
          'Tienda en Shopify con catálogo organizado por categorías y una landing de campaña a medida con formato de revista: portada de edición especial, índice y páginas por categoría.',
        work: ['Diseño y desarrollo de la tienda', 'Estructura de catálogo', 'Sección de campaña a medida en Liquid', 'Versión móvil'],
        metrics: [] as { value: string; label: string }[],
        resultNote: 'Online desde mayo de 2026 y con ventas reales. Proyecto propio, en marcha con mi hermano.',
        before: null as { src: string; alt: string } | null,
        after: null as { src: string; alt: string } | null,
      },
      {
        name: 'Piscinas Toi',
        type: 'E-commerce · Gestión continua',
        year: 'Actualidad',
        url: 'https://piscinastoi.com/',
        urlLabel: 'Ver la tienda',
        image: { src: '/images/shopify/store-4.webp', width: 900, height: 408, alt: 'Página de inicio de la tienda online de Piscinas Toi' },
        secondaryImage: null as { src: string; width: number; height: number; alt: string } | null,
        problem: 'Tienda de piscinas desmontables con mucha estacionalidad y un ticket medio que había que hacer crecer.',
        solution:
          'Gestión del e-commerce de principio a fin con foco en la ficha de producto y en la experiencia de compra según la temporada.',
        work: ['Fichas de producto', 'Experiencia de compra por temporada', 'Email marketing', 'Packaging'],
        // Dato aportado por el negocio. Confírmalo o bórralo antes de publicar.
        metrics: [{ value: '+10 %', label: 'facturación (datos internos)' }],
        resultNote: '',
        before: null as { src: string; alt: string } | null,
        after: null as { src: string; alt: string } | null,
      },
      {
        name: 'White Gorilla Co',
        type: 'Marca propia · Shopify',
        year: '2016',
        url: '',
        urlLabel: '',
        image: null as { src: string; width: number; height: number; alt: string } | null,
        logo: '/images/logos/white-gorilla.png',
        secondaryImage: null as { src: string; width: number; height: number; alt: string } | null,
        problem: 'Lanzar una marca de calcetines desde cero, sin presupuesto de agencia ni equipo técnico.',
        solution: 'Diseñé y desarrollé la tienda en Shopify, monté el catálogo, el SEO on-page y la venta en marketplaces.',
        work: ['Tienda Shopify', 'Catálogo', 'SEO on-page', 'Marketplaces'],
        metrics: [] as { value: string; label: string }[],
        resultNote:
          'Unos 10.000 € vendidos con inversión propia. Acabé cerrándola, y de ahí viene buena parte de lo que hoy aplico: cada euro tiene que volver.',
        before: null as { src: string; alt: string } | null,
        after: null as { src: string; alt: string } | null,
      },
    ],
    cta: 'Hablemos de tu proyecto',
  },

  difference: {
    tag: 'POR QUÉ CONMIGO',
    headline: 'Un desarrollador hace lo que le pides. Yo empiezo por lo que necesita tu cliente.',
    rows: [
      { topic: 'Punto de partida', generic: 'Una plantilla y una lista de tareas.', me: 'Tu cliente, tu producto y dónde se atasca la compra.' },
      { topic: 'Diseño', generic: 'Que quede bonito.', me: 'Que cada pantalla ayude a decidir y a comprar.' },
      { topic: 'Móvil', generic: 'Se adapta al final.', me: 'Se diseña primero, porque es donde compra la mayoría.' },
      { topic: 'Funcionalidades', generic: 'Una app más por cada necesidad.', me: 'Código a medida cuando aporta y menos peso en la tienda.' },
      { topic: 'Modelo de trabajo', generic: 'Horas sueltas y presupuesto por tarea.', me: 'Proyectos con objetivos, alcance y entregables definidos.' },
      { topic: 'Comunicación', generic: 'Intermediarios y tickets.', me: 'Hablas directamente conmigo, de principio a fin.' },
      { topic: 'Entrega', generic: 'Se sube y se cierra.', me: 'Reviso móvil, velocidad y funcionamiento antes de entregar.' },
    ],
    genericLabel: 'Desarrollador generalista',
    meLabel: 'Conmigo',
    about: {
      tag: 'QUIÉN HAY DETRÁS',
      name: 'Emery Piqueras',
      portrait: { src: '/images/emery-portrait.webp', alt: 'Retrato de Emery Piqueras' },
      paragraphs: [
        'Llevo más de 10 años en e-commerce y marketing. Empecé con mi propia marca en Shopify, gestioné marketplaces de Hawkers en campañas como Black Friday y hoy llevo el e-commerce de Piscinas Toi.',
        'Además programo: desarrollo en Shopify y en web. Por eso no te diseño solo una tienda bonita. Construyo una pensando en cómo compra tu cliente.',
      ],
      facts: [
        { value: '10+', label: 'años en e-commerce y marketing' },
        { value: 'Shopify', label: 'diseño y desarrollo a medida' },
        { value: '1 a 1', label: 'sin intermediarios' },
      ],
    },
  },

  process: {
    tag: 'METODOLOGÍA',
    headline: 'Sabrás qué pasa en cada momento.',
    steps: [
      { number: '01', title: 'Análisis', text: 'Estudio tu negocio, tu tienda y sus principales oportunidades de mejora.', deliverable: 'Diagnóstico de la situación actual' },
      { number: '02', title: 'Estrategia', text: 'Defino las prioridades y las soluciones que tienen sentido para tu proyecto.', deliverable: 'Plan de trabajo, plazos y presupuesto cerrado' },
      { number: '03', title: 'Implementación', text: 'Diseño, desarrollo y optimizo las mejoras acordadas.', deliverable: 'Avances que puedes revisar durante el proyecto' },
      { number: '04', title: 'Validación y entrega', text: 'Reviso el funcionamiento, la experiencia móvil y los aspectos técnicos antes de entregar.', deliverable: 'Tienda revisada y explicación de cómo gestionarla' },
    ],
  },

  engagement: {
    tag: 'CÓMO EMPEZAR',
    headline: 'Dos formas de empezar a trabajar juntos.',
    intro:
      'No vendo horas sueltas ni paquetes cerrados. Puedes empezar con una auditoría de alcance definido o pedirme una propuesta a medida para tu proyecto.',
    audit: {
      label: 'Servicio de entrada',
      name: 'Auditoría CRO profesional',
      desc: 'Un diagnóstico completo de tu tienda para saber exactamente qué frena la compra y qué cambiar primero.',
      fromLabel: 'Desde',
      vatLabel: '+ IVA',
      scope: [
        { label: 'Incluye', items: ['Análisis del recorrido de compra en móvil y escritorio', 'Revisión de tu analítica', 'Informe con los cambios ordenados por prioridad', 'Sesión para explicártelo y resolver dudas'] },
        { label: 'No incluye', items: ['La implementación de los cambios, que se presupuesta aparte si quieres que la haga yo'] },
      ],
      idealFor:
        'Ideal si quieres saber con criterio qué cambiar antes de invertir en un proyecto mayor, o si tu equipo puede implementar los cambios.',
      facts: [
        { label: 'Plazo', value: '1–2 semanas' },
        { label: 'Entregable', value: 'Informe priorizado' },
      ],
      cta: 'Quiero optimizar mi tienda',
    },
    custom: {
      label: 'Proyectos a medida',
      name: 'Propuesta personalizada',
      desc: 'Para creación, rediseño, optimización continua o desarrollo a medida. Cada propuesta parte de la situación real de tu ecommerce.',
      types: [
        { name: 'Creación de tienda', model: 'Proyecto a medida' },
        { name: 'Optimización CRO', model: 'Plan de optimización personalizado' },
        { name: 'Rediseño y desarrollo', model: 'Soluciones adaptadas a tu ecommerce' },
        { name: 'Optimización continua', model: 'Presupuesto personalizado' },
      ],
      factorsTitle: 'Cómo preparo tu propuesta',
      factors: ['Punto de partida de tu tienda', 'Objetivos de negocio', 'Alcance y funcionalidades', 'Plazos'],
      note: 'Alcance, plazos, entregables e inversión por escrito antes de empezar. Sin horas sueltas ni cambios ilimitados.',
      cta: 'Solicitar propuesta personalizada',
    },
  },

  lead: {
    tag: 'VALORACIÓN INICIAL GRATUITA',
    headline: 'Descubre qué puede estar frenando las ventas de tu tienda Shopify.',
    text: 'Envíame la URL de tu tienda y cuéntame qué necesitas mejorar. Realizaré una primera valoración para identificar oportunidades y recomendarte los siguientes pasos.',
    compare: {
      free: {
        title: 'Valoración inicial',
        price: 'Gratis',
        items: [
          'Reviso tu tienda y lo que me cuentas',
          'Te señalo las oportunidades más claras',
          'Te recomiendo el siguiente paso',
          `Respuesta por email en ${config.contact.responseTime}`,
        ],
      },
      paid: {
        title: 'Auditoría CRO profesional',
        price: `Desde ${formatPrice('auditoria')} + IVA`,
        items: ['Análisis completo del recorrido de compra', 'Revisión de analítica y móvil', 'Informe con cambios priorizados', 'Sesión para explicártelo'],
      },
    },
  },

  form: {
    origin: 'Shopify - valoración inicial',
    stepLabels: ['Tu proyecto', 'Tus datos'],
    services: [
      { id: 'creacion' as ServiceId, label: 'Crear una tienda' },
      { id: 'optimizacion' as ServiceId, label: 'Optimizar mi tienda (CRO)' },
      { id: 'rediseno' as ServiceId, label: 'Rediseño o desarrollo' },
      { id: 'auditoria' as ServiceId, label: 'Auditoría CRO' },
      { id: 'mantenimiento' as ServiceId, label: 'Optimización continua' },
      { id: 'asesoramiento' as ServiceId, label: 'Aún no lo sé' },
    ],
    budgets: ['Menos de 1.000 €', 'Entre 1.000 € y 2.500 €', 'Entre 2.500 € y 5.000 €', 'Entre 5.000 € y 10.000 €', 'Más de 10.000 €', 'Necesito asesoramiento'],
    labels: {
      service: '¿Qué necesitas?',
      storeUrl: 'URL de tu tienda (si ya existe)',
      storeUrlPlaceholder: 'tutienda.com',
      budget: 'Inversión aproximada prevista',
      budgetHint: 'Me ayuda a proponerte la solución que encaja con tu momento. No es un compromiso.',
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Email',
      emailPlaceholder: 'tu@email.com',
      message: 'Cuéntame brevemente tu proyecto',
      messagePlaceholder: 'Qué vendes, qué te gustaría mejorar y para cuándo.',
      consent: 'He leído y acepto la',
      consentLink: 'política de privacidad',
    },
    next: 'Continuar',
    back: 'Atrás',
    submit: 'Solicitar valoración inicial gratuita',
    submitting: 'Enviando…',
    errors: {
      service: 'Elige qué necesitas.',
      budget: 'Elige un presupuesto aproximado.',
      storeUrl: 'Revisa la URL: debería parecerse a tutienda.com',
      name: 'Escribe tu nombre.',
      email: 'Revisa el email: parece que falta algo.',
      consent: 'Necesito tu consentimiento para responderte.',
      send: 'No se ha podido enviar. Prueba de nuevo en un momento o escríbeme a',
    },
    success: {
      title: 'Solicitud recibida.',
      text: `Revisaré tu tienda y te responderé por email en ${config.contact.responseTime}. Si no ves mi respuesta, mira en la carpeta de spam.`,
    },
    privacyNote: 'Solo uso tus datos para responder a tu solicitud.',
  },

  faq: {
    tag: 'PREGUNTAS FRECUENTES',
    headline: 'Lo que suelen preguntarme antes de empezar.',
    items: [
      {
        question: '¿Cuánto cuesta crear una tienda Shopify?',
        answer:
          'Cada tienda es un proyecto a medida: la inversión depende del punto de partida, del catálogo, de las funcionalidades y de los plazos. Después de la valoración inicial te envío una propuesta personalizada con alcance, plazos e inversión por escrito, antes de que te comprometas a nada.',
      },
      {
        question: '¿Por qué no publicas tus precios?',
        answer: `Porque dos tiendas nunca necesitan lo mismo, y un precio cerrado sin conocer tu caso acaba siendo caro para unos o insuficiente para otros. La excepción es la auditoría CRO profesional, que tiene un alcance definido y parte de ${formatPrice('auditoria')} + IVA.`,
      },
      {
        question: '¿Cuánto tiempo tarda un proyecto?',
        answer:
          'Una auditoría suele estar en una o dos semanas, y una creación o un rediseño completo, entre cuatro y seis. Te doy un plazo concreto en la propuesta, después del análisis.',
      },
      {
        question: '¿Puedes mejorar mi tienda sin rediseñarla completamente?',
        answer:
          'Sí, y muchas veces es lo más sensato. La optimización CRO trabaja sobre tu tienda actual y empieza por los cambios que más pesan: ficha de producto, móvil, carrito y confianza.',
      },
      {
        question: '¿Trabajas únicamente con Shopify?',
        answer:
          'Sí. Me especializo en Shopify porque es donde puedo darte el mejor resultado. Si tu tienda está en otra plataforma y quieres pasarte a Shopify, también podemos hablarlo.',
      },
      {
        question: '¿Qué incluye una auditoría CRO?',
        answer: `Un análisis del recorrido de compra completo (entrada, colección, ficha, carrito y pago) en escritorio y móvil, revisión de tu analítica y un informe con los cambios ordenados por prioridad. Parte de ${formatPrice('auditoria')} + IVA.`,
      },
      {
        question: '¿Necesito tener ventas para contratar una optimización?',
        answer:
          'Para optimizar con datos conviene tener tráfico y algunas ventas. Si estás empezando, suele tener más sentido una creación o un rediseño bien planteado desde el principio.',
      },
      {
        question: '¿Puedes garantizar un aumento de ventas?',
        answer:
          'No. Nadie puede garantizarlo con honestidad, porque las ventas también dependen del producto, el precio, el tráfico y la temporada. Lo que sí te garantizo es un trabajo basado en buenas prácticas de e-commerce y en lo que veamos en tus datos.',
      },
      {
        question: '¿Ofreces mantenimiento después de entregar el proyecto?',
        answer:
          'Sí. Puedes continuar con un plan de optimización continua, con presupuesto personalizado y prioridades acordadas cada mes. No es obligatorio: también te explico cómo gestionar la tienda por tu cuenta.',
      },
      {
        question: '¿Cómo funciona el proceso de contratación?',
        answer:
          'Me envías la solicitud, te respondo con una valoración inicial y, si encaja, te paso una propuesta personalizada con alcance, plazos, entregables e inversión. El pago se realiza por adelantado antes de empezar.',
      },
      {
        question: '¿Los costes de Shopify, aplicaciones y temas están incluidos?',
        answer:
          'No. La suscripción a Shopify, los temas de pago y las apps se pagan aparte y van a tu nombre. Te recomiendo solo lo que haga falta y te aviso de cualquier coste antes de contratarlo.',
      },
    ],
  },

  resources: {
    tag: '¿AÚN NO ES EL MOMENTO?',
    headline: 'Empieza por tu cuenta con estos recursos gratuitos.',
    items: [
      { title: 'Checklist de conversión para Shopify', text: 'Revisa tu tienda punto por punto y descubre qué mejorar primero.', href: '/shopify/checklist/', cta: 'Descargar la checklist' },
      { title: '8 prompts para crear secciones con IA', text: 'Los prompts que uso para diseñar secciones a medida en Shopify.', href: '/shopify/prompts/', cta: 'Conseguir los prompts' },
    ],
  },

  finalCta: {
    headline: 'Tu tienda puede ofrecer una experiencia de compra mucho mejor.',
    text: 'Cuéntame en qué punto está tu negocio y descubramos qué mejoras tienen sentido para tu tienda Shopify.',
    cta: 'Hablemos de tu proyecto',
  },

  // Se mantiene para los formularios de /shopify/checklist/ y /shopify/prompts/.
  intakeForm: {
    countryCodes: [
      { code: 'ES', dial: '+34' },
      { code: 'PT', dial: '+351' },
      { code: 'FR', dial: '+33' },
      { code: 'MX', dial: '+52' },
      { code: 'AR', dial: '+54' },
      { code: 'CO', dial: '+57' },
      { code: 'US', dial: '+1' },
    ],
  },
};

export type Shopify = typeof shopify;
