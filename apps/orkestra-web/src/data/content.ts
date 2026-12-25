export const brand = {
  name: 'HosT.ia',
  tagline: 'Web y apps · Producto real en producción',
  whatsapp: '+34 677 65 98 20',
  whatsappLink: 'https://wa.me/34677659820',
  email: 'hola@hostia.solutions',
  address: 'Calle Matías Perelló, 32 · 46005 Valencia',
};

export const nav = [
  { label: 'Auditoría SEO+IA', href: '/auditoria-seo-ia/' },
  { label: 'Bot SOP', href: '/dify-bot-sop/' },
  { label: 'Precios', href: '/precios/' },
  { label: 'Guía ChatGPT', href: '/como-aparecer-en-chatgpt/' },
  { label: 'Casos', href: '/casos/' },
  { label: 'Blog', href: '/blog/' },
];

export const hero = {
  eyebrow: 'Arquitectura de flujos de trabajo · C2B / B2C',
  title: 'Diseñamos la arquitectura de tus flujos de trabajo',
  titleAccent: 'y la medimos de punta a punta.',
  subtitle:
    'Procesos de captación, atención y operaciones para modelos C2B y B2C. Analizamos, diseñamos el flujo de trabajo y medimos cada paso con CRM, campañas y agentes IA.',
  primaryCta: 'Analizar mis flujos de trabajo',
  secondaryCta: 'Ver casos',
  stats: [
    { value: 'C2B/B2C', label: 'flujos de trabajo y procesos' },
    { value: 'KPIs', label: 'desde el día uno' },
    { value: 'Valencia', label: 'base local' },
    { value: '24/7', label: 'atención automatizada' },
  ],
};

export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
  metrics: string[];
};

export const services: Service[] = [
  {
    id: 'whatsapp',
    icon: 'message-circle',
    title: 'Agentes de WhatsApp Business',
    description:
      'Agentes que generan ingresos en el canal que ya usan tus clientes. Desde la cualificación de leads hasta el pago dentro del chat.',
    items: [
      'Agente de ventas — cualifica leads, gestiona objeciones y envía presupuestos',
      'Atención al cliente — FAQ, seguimiento de pedidos, devoluciones y encuestas',
      'Reserva de citas — disponibilidad en tiempo real y confirmaciones',
      'Agente de e-commerce — catálogo interactivo y compra dentro del chat',
      'Cobros — recordatorios de pago y planes',
      'Marketing — envíos personalizados, fidelización y eventos',
    ],
    metrics: ['+300% velocidad', '+40% conversión', '−60% coste/lead'],
  },
  {
    id: 'voice',
    icon: 'phone',
    title: 'Agentes de voz',
    description:
      'Agentes de voz en lenguaje natural que responden, venden y cobran por teléfono — sin menús, sin música en espera.',
    items: [
      'Recepcionista entrante — detección de intención y transferencia inteligente',
      'Ventas salientes — llamadas en frío B2B, cualificación y agenda',
      'Cobros salientes — recordatorios y negociación de planes',
      'Encuestas de CSAT / NPS por teléfono',
      'Sustitución de IVR en lenguaje natural',
    ],
    metrics: ['cobertura 24/7', '−80% llamadas abandonadas', 'voz natural'],
  },
  {
    id: 'multichannel',
    icon: 'layers',
    title: 'Agentes multicanal',
    description:
      'Un solo agente, todos los canales. Una única visión del cliente en WhatsApp, email, chat, SMS y voz.',
    items: [
      'Bandeja de entrada unificada — un único historial de conversación',
      'Ventas omnicanal — seguimiento secuencial multicanal',
      'Atención al cliente integral — con tickets integrados',
    ],
    metrics: ['una sola memoria', 'todos los canales', 'sin perder contexto'],
  },
  {
    id: 'specialized',
    icon: 'sparkles',
    title: 'Agentes especializados',
    description:
      'Trabajadores de IA enfocados en funciones concretas de tu negocio — internos, externos, regulados o no.',
    items: [
      'Recepcionista de IA — voz + WhatsApp 24/7',
      'Motor de cualificación de leads',
      'Bot de gestión de reseñas',
      'Bots de RRHH / soporte TI / formación',
      'Procesamiento de documentos y automatización de entrada de datos',
      'Supervisión de cumplimiento e inteligencia competitiva',
    ],
    metrics: ['+10 sectores', 'a medida', 'con SLA'],
  },
];

export const capabilities: Service[] = [
  {
    id: 'auditoria',
    icon: 'search',
    title: 'Auditoría de flujos de trabajo',
    description:
      'Mapeamos tu recorrido C2B/B2C y los procesos internos. Vemos dónde se pierde tiempo o dinero y qué merece la pena automatizar.',
    items: [
      'Mapa de flujos de trabajo C2B/B2C',
      'Puntos de fuga y cuellos de botella',
      'Datos, eventos y KPIs',
      'Roadmap priorizado por impacto',
      'Sesión de cierre y siguientes pasos',
    ],
    metrics: ['diagnóstico', 'roadmap', 'KPIs'],
  },
  {
    id: 'captacion',
    icon: 'signal',
    title: 'Flujo de trabajo de captación',
    description:
      'Campañas y embudos medibles: de la impresión al lead y del lead a la venta.',
    items: [
      'Meta Ads y Google Ads',
      'Landing pages y formularios',
      'Lead scoring y CRM',
      'Seguimiento automatizado',
      'Atribución y coste por lead',
    ],
    metrics: ['CPL', 'ROAS', 'CRM'],
  },
  {
    id: 'atencion',
    icon: 'message-circle',
    title: 'Flujo de trabajo de atención',
    description:
      'Atención C2B/B2C por WhatsApp, voz y email, con contexto, reglas y escalado a humano.',
    items: [
      'FAQ, pedidos y reservas',
      'Tickets y SLA',
      'Historial unificado',
      'Escalado a humano',
      'Encuestas y CSAT',
    ],
    metrics: ['respuesta', 'resolución', 'CSAT'],
  },
  {
    id: 'operaciones',
    icon: 'globe',
    title: 'Operaciones y medición',
    description:
      'Conectamos datos, automatizaciones e infraestructura para que el flujo de trabajo funcione y se pueda medir.',
    items: [
      'Analítica, eventos y dashboards',
      'Automatizaciones e integraciones',
      'Web, e-commerce y APIs',
      'VPS, SSL, backups y monitorización',
      'Soporte con SLA',
    ],
    metrics: ['KPIs', 'atribución', 'SLA'],
  },
];

export type CaseStudy = {
  slug: string;
  name: string;
  domain: string;
  sector: string;
  model: string;
  location: string;
  summary: string;
  challenge: string;
  strategy: string;
  stack: string[];
  results: string[];
  url: string;
  accent: string;
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'diggersradar',
    name: 'Diggers Radar',
    domain: 'diggersradar.com',
    sector: 'Música y marketplace de discos',
    model: 'B2C / C2C',
    location: 'España · multi-país',
    summary:
      'Plataforma de descubrimiento y compra de discos: del vídeo de YouTube a la edición exacta y su mejor precio.',
    challenge:
      'Identificar la edición exacta de un disco a partir de un vídeo, comparar precios entre vendedores y unificar catálogo, wantlist y colección en una sola cuenta, con soporte multi-idioma y multi-país.',
    strategy:
      'App Flask/Python sobre SQLite, integración con la API de Discogs para catálogo, precios y ratio want/have, un motor que cruza vídeos de YouTube con ediciones, extensión de Chrome, i18n ES/EN/FR/DE y despliegue en VPS con Nginx y subdominios por país.',
    stack: [
      'Flask',
      'Python',
      'SQLite',
      'Discogs API',
      'Chrome extension',
      'JavaScript',
      'Nginx',
      'VPS',
      'i18n · multi-país',
    ],
    results: [
      'Catálogo y precios consolidados',
      'Descubrimiento de YouTube a Discogs',
      'Extensión de Chrome, wantlist y colección',
      'Despliegue multi-país en VPS propio',
    ],
    url: 'https://diggersradar.com',
    accent: 'from-fuchsia-500 to-pink-500',
    featured: true,
  },
  {
    slug: 'envios48h',
    name: 'Envios48h',
    domain: 'envios48h.com',
    sector: 'E-commerce y logística',
    model: 'B2C',
    location: 'España',
    summary:
      'Tienda online headless con catálogo, checkout y operación de envíos en 48 h.',
    challenge:
      'El catálogo y los pedidos se gestionaban de forma manual. Hacía falta una tienda rápida, un checkout fiable y una operación logística conectada.',
    strategy:
      'Montamos un e-commerce headless con Medusa como motor de catálogo, pedidos y pagos, un storefront Next.js orientado a conversión y un scraper para sincronizar el catálogo del proveedor. Todo desplegado en VPS con Nginx y PM2.',
    stack: [
      'Medusa 2.13',
      'Next.js 15',
      'Stripe',
      'PostgreSQL',
      'Scraper Node',
      'Nginx',
      'PM2',
      'VPS',
    ],
    results: [
      'Catálogo y stock centralizados',
      'Checkout con Stripe',
      'Operación de envíos 48 h',
      'Infraestructura propia y escalable',
    ],
    url: 'https://envios48h.com',
    accent: 'from-emerald-500 to-cyan-500',
    featured: true,
  },
  {
    slug: 'ruzafaclub',
    name: 'Ruzafa Club',
    domain: 'ruzafaclub.com',
    sector: 'Club, eventos y hostelería',
    model: 'B2C',
    location: 'Valencia',
    summary:
      'Web de club y eventos en Valencia con API de reservas y CRM privado.',
    challenge:
      'Necesitaban una presencia digital rápida, gestión de eventos y reservas, y un CRM privado para el equipo, sin depender de plataformas externas.',
    strategy:
      'Web estática ultrarrápida servida por Nginx, API Node/Express para reservas y contenido, y un CRM privado protegido con proxy inverso y cabeceras de seguridad. PostgreSQL como base de datos y MAT32 API para funcionalidades de marketplace.',
    stack: [
      'Web estática',
      'Node.js + Express',
      'PostgreSQL',
      'Nginx',
      'PM2',
      'MAT32 API',
      'CRM privado',
    ],
    results: [
      'Web rápida y cacheada',
      'Reservas y eventos conectados',
      'CRM privado con acceso restringido',
      'Infraestructura propia en Valencia',
    ],
    url: 'https://ruzafaclub.com',
    accent: 'from-rose-500 to-orange-500',
    featured: true,
  },
  {
    slug: 'gethostia',
    name: 'HosT.ia',
    domain: 'gethostia.com',
    sector: 'SaaS de hostelería',
    model: 'B2B',
    location: 'Valencia',
    summary:
      'Sistema operativo para bares y restaurantes: TPV gratis, camarero IA y guardia de seguridad con IA.',
    challenge:
      'La hostelería pierde reservas por llamadas no atendidas, usa TPV caros y no controla la caja. Queríamos un producto modular, open source y asequible.',
    strategy:
      'Construimos una plataforma de tres piezas (POS, Chat y Guard) con Next.js para las apps, FastAPI para los servicios, PostgreSQL/SQLite para datos, WhatsApp para el canal de chat y Stripe para suscripciones. Todo corre en VPS con Nginx, Docker y monitorización.',
    stack: [
      'Next.js',
      'FastAPI',
      'PostgreSQL',
      'SQLite',
      'WhatsApp API',
      'Stripe',
      'Docker',
      'Nginx',
      'Umami',
    ],
    results: [
      '3 productos integrados',
      'Pagos y suscripciones live',
      'PWA y apps Android',
      'Infraestructura propia y open source',
    ],
    url: 'https://gethostia.com',
    accent: 'from-amber-400 to-orange-500',
    featured: true,
  },
  {
    slug: 'befers',
    name: 'Befers',
    domain: 'befers.com',
    sector: 'Marketplace geolocalizado',
    model: 'C2B / C2C',
    location: 'Valencia',
    summary:
      'Marketplace de favores y servicios geolocalizados en València, con tiempo real y autenticación.',
    challenge:
      'Crear una plataforma C2C/Web2.5 con geolocalización, perfiles, mensajería en tiempo real y una experiencia móvil clara.',
    strategy:
      'Frontend Next.js, backend NestJS con TypeORM y PostgreSQL, autenticación JWT, Socket.io para tiempo real y Nginx/PM2 para producción. Contratos y lógica Web2.5 en un workspace separado.',
    stack: [
      'Next.js',
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'Socket.io',
      'JWT',
      'Nginx',
      'PM2',
      'Web2.5',
    ],
    results: [
      'Marketplace geolocalizado',
      'Mensajería en tiempo real',
      'Auth y perfiles',
      'Base preparada para Web2.5',
    ],
    url: 'https://befers.com',
    accent: 'from-indigo-500 to-violet-500',
    featured: true,
  },
];

export const youtube = {
  channelUrl: 'https://www.youtube.com/@hostia-solutions',
  channelName: 'Get Hostia',
  videos: [
    {
      id: '540tfCP5-kU',
      title: 'WhatsApp Business AI Agent: la guía 2026 para automatizar ventas y soporte',
      description:
        'Cómo automatizar ventas y soporte por WhatsApp con un agente de IA.',
      date: '2026-08-16',
    },
    {
      id: 'G0IMWhQDyEY',
      title: 'Por qué tener tu propio VPS: el caso de estudio de HosT.ia',
      description:
        'Infraestructura propia para agentes IA 24/7 por pocos euros.',
      date: '2026-08-16',
    },
    {
      id: '6P0cDH6SnKc',
      title: 'Recupera pagos vencidos sin llamar ni enfadar a nadie',
      description: 'Flujo de cobro automatizado con IA.',
      date: '2026-08-16',
    },
  ],
};

export const verticals = [
  {
    icon: 'landmark',
    title: 'Servicios financieros',
    desc: 'Agentes de IA para bancos, fintechs y aseguradoras: cobros con enlaces de pago, seguimiento de onboarding y KYC, y supervisión de cumplimiento. Recupera más ingresos en los canales que ya usan tus clientes.',
  },
  {
    icon: 'shopping-bag',
    title: 'E-commerce y retail',
    desc: 'Agentes de IA para WhatsApp y chat en tiendas online: catálogos interactivos, pago dentro del chat, recuperación de carritos abandonados y soporte postventa. Recupera carritos y sube el ticket medio sin necesidad de crear una app.',
  },
  {
    icon: 'stethoscope',
    title: 'Salud',
    desc: 'Agentes de IA para reservar citas en clínicas, hospitales y farmacias: disponibilidad en tiempo real, recordatorios inteligentes que reducen los no-shows y respuestas inmediatas a las preguntas frecuentes de los pacientes en cualquier idioma — privados por diseño.',
  },
  {
    icon: 'graduation-cap',
    title: 'Educación',
    desc: 'Agentes de matriculación y apoyo al estudiante para universidades, academias y edtech: guían a los interesados en el alta, responden dudas sobre horarios y tasas, y mantienen a los estudiantes enganchados las 24 horas.',
  },
  {
    icon: 'building',
    title: 'Inmobiliario',
    desc: 'Agentes de IA de cualificación de leads para promotoras y agencias: priorizan los leads entrantes de portales y WhatsApp, reservan visitas en calendarios en vivo y hacen seguimiento automático, para que tus agentes solo se reúnan con compradores cualificados.',
  },
  {
    icon: 'car',
    title: 'Automoción',
    desc: 'Agentes de reserva de test drive y recordatorios de mantenimiento para concesionarios: cualifican compradores en WhatsApp, agendan test drives y citas de taller, y recuperan a los leads que se quedaron en silencio.',
  },
  {
    icon: 'truck',
    title: 'Logística',
    desc: 'Agentes de IA de seguimiento y estado para transporte y fulfillment: responden "¿dónde está mi pedido?" en WhatsApp, envían actualizaciones proactivas de entrega y justificantes, y resuelven las incidencias antes de quejarse el cliente.',
  },
  {
    icon: 'server',
    title: 'SaaS y tecnología',
    desc: 'Agentes de IA para empresas de software: cualifican registros de prueba gratuita, impulsan la activación con un onboarding en el chat y reducen la pérdida de clientes con conversaciones proactivas de renovación y expansión.',
  },
  {
    icon: 'plane',
    title: 'Turismo y hostelería',
    desc: 'Agentes de reservas y conserjería para hoteles, aerolíneas y agencias: gestionan reservas por WhatsApp, atienden consultas y reseñas de grupos, y hacen upselling de experiencias — 24/7 y en todos los idiomas.',
  },
  {
    icon: 'signal',
    title: 'Telecomunicaciones',
    desc: 'Agentes de retención y soporte para operadores e ISPs: gestionan cambios de plan, diagnósticos técnicos y dudas de facturación en WhatsApp, y predicen la fuga de clientes antes de que ocurra.',
  },
];

export const process = [
  {
    step: '01',
    title: 'Auditoría',
    desc: 'Mapeamos tus flujos de trabajo C2B/B2C, canales y KPIs. Detectamos dónde se pierde tiempo o dinero y qué merece la pena automatizar.',
  },
  {
    step: '02',
    title: 'Arquitectura',
    desc: 'Diseñamos el flujo de trabajo completo: captación, cualificación, atención, conversión y medición. Con reglas y responsables claros.',
  },
  {
    step: '03',
    title: 'Construcción',
    desc: 'Web, CRM, campañas, integraciones y agentes IA conectados. Todo sobre una infraestructura propia y mantenida.',
  },
  {
    step: '04',
    title: 'Pruebas y lanzamiento',
    desc: 'Probamos con datos y casos reales, con plan de rollback. Salimos a producción cuando el flujo de trabajo está medido.',
  },
  {
    step: '05',
    title: 'Medición y mejora',
    desc: 'KPIs por paso, informes y revisiones. Iteramos con datos, no con opiniones.',
  },
];

export const results = [
  { value: 'KPIs', label: 'definidos antes de construir' },
  { value: 'Por paso', label: 'medición en cada etapa del flujo de trabajo' },
  { value: 'Semanal', label: 'revisión de datos y ajustes' },
  { value: '1 panel', label: 'con los números que importan' },
  { value: 'EUR', label: 'presupuesto y costes claros' },
  { value: 'Valencia', label: 'base y soporte local' },
];

export type Tier = {
  name: string;
  target: string;
  price: string;
  period: string;
  features: string[];
  highlight?: boolean;
};

export const pricing: Tier[] = [
  {
    name: 'Auditoría de flujos de trabajo',
    target: 'Punto de partida',
    price: '490€',
    period: 'pago único',
    features: [
      'Mapa de flujos de trabajo C2B/B2C',
      'Puntos de fuga y cuellos de botella',
      'KPIs y eventos a medir',
      'Roadmap priorizado por impacto',
      'Sesión de cierre y siguientes pasos',
    ],
  },
  {
    name: 'Arquitectura e implementación',
    target: 'Proyecto',
    price: 'desde 2.000€',
    period: 'según alcance',
    highlight: true,
    features: [
      'Diseño del flujo de trabajo y de los procesos',
      'Web, CRM, campañas y agentes IA',
      'Integraciones y automatizaciones',
      'Pruebas, rollback y lanzamiento',
      'Formación y manual de operación',
    ],
  },
  {
    name: 'Optimización y soporte',
    target: 'Recurrente',
    price: 'desde 500€',
    period: 'al mes',
    features: [
      'Monitorización de flujos de trabajo y KPIs',
      'Iteración y mejora continua',
      'Informe mensual de resultados',
      'Soporte con SLA',
      'Actualizaciones y mantenimiento',
    ],
  },
];

export const faq = [
  {
    q: '¿Cuánto tardamos en salir a producción?',
    a: 'Nuestro onboarding estándar tarda menos de 30 días desde el arranque hasta la producción, incluidos diseño, integración, pruebas y lanzamiento. Los casos de uso sencillos pueden estar operativos en solo 7 días.',
  },
  {
    q: '¿Qué canales soportáis?',
    a: 'WhatsApp Business API, voz (entrante y saliente), chat web, email, SMS y canales internos como Slack y Teams. Nos integramos con tu CRM y tu plataforma de soporte actuales.',
  },
  {
    q: '¿Qué pasa cuando la IA no puede ayudar?',
    a: 'Cada agente tiene una política de escalado explícita. Cuando baja la confianza o la petición queda fuera de los casos de uso permitidos, la conversación se transfiere a una persona con todo el contexto — nunca se abandona.',
  },
  {
    q: '¿Están seguros los datos de mis clientes?',
    a: 'Sí. Definimos las políticas de privacidad y transparencia sobre IA antes del lanzamiento, procesamos los datos conforme al RGPD y mantenemos tus datos separados de los de otros clientes. Tú eres el dueño de tus datos y de tus agentes.',
  },
  {
    q: '¿Necesito personal técnico?',
    a: 'No. Nosotros nos encargamos de todo — diseño, construcción, monitorización y optimización. Tú recibes un panel sencillo y un manual de operación. La mayoría de los clientes operan sus agentes sin ingenieros internos.',
  },
  {
    q: '¿Cómo medís el éxito?',
    a: 'Antes del lanzamiento acordamos los KPIs — tasa de resolución, tiempo de respuesta, conversión, coste por lead, NPS. Los ves en tiempo real en tu panel y optimizamos frente a ellos cada semana.',
  },
];

export const footer = {
  columns: [
    {
      title: 'Servicios',
      links: [
        { label: 'Auditoría SEO + IA', href: '/auditoria-seo-ia/' },
        { label: 'Bot de SOP con Dify', href: '/dify-bot-sop/' },
        { label: 'Informe de precios', href: '/scrapling-informe-precios/' },
        { label: 'Precios de lanzamiento', href: '/precios/' },
        { label: 'Neo-SaaS ad hoc', href: '/neo-saas/' },
      ],
    },
    {
      title: 'Recursos y Sitio',
      links: [
        { label: 'Cómo aparecer en ChatGPT', href: '/como-aparecer-en-chatgpt/' },
        { label: 'Casos', href: '/casos/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'Ecosistema', href: '/ecosistema/' },
        { label: 'Valencia', href: '/valencia/' },
        { label: 'Afiliados', href: '/afiliados/' },
      ],
    },
  ],
};

export const productLinks = [
  { name: 'HosT.ia OS', href: 'https://gethostia.com' },
  { name: 'HosT.ia POS', href: 'https://gethostia.com/pos' },
  { name: 'HosT.ia Guard', href: 'https://gethostia.com/guard' },
  { name: 'HosT.ia Chat', href: 'https://gethostia.com/chat' },
];

export const products = [
  {
    id: 'pos',
    icon: 'receipt',
    name: 'HosT.ia POS',
    tagline: 'Punto de venta gratuito y open source para hostelería',
    desc: 'TPV offline-first que funciona en cualquier tablet. Sin suscripciones, tus datos se quedan en el dispositivo.',
    cta: 'Explorar POS',
    href: 'https://gethostia.com/pos',
  },
  {
    id: 'guard',
    icon: 'shield',
    name: 'HosT.ia Guard',
    tagline: 'Analista de seguridad por IA para la gestión de efectivo',
    desc: 'Sube las cámaras CCTV y contrasta las transacciones de efectivo con el TPV para detectar fugas de ingresos.',
    cta: 'Explorar Guard',
    href: 'https://gethostia.com/guard',
  },
  {
    id: 'chat',
    icon: 'message-circle',
    name: 'HosT.ia Chat',
    tagline: 'Camarero de IA en WhatsApp',
    desc: 'Reservas, pedidos y FAQ en cualquier idioma. Integrado con el TPV y siempre disponible.',
    cta: 'Explorar Chat',
    href: 'https://gethostia.com/chat',
  },
];