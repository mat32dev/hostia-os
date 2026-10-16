export const brand = {
  name: 'HosT.ia',
  tagline: 'Agentes de IA autónomos para tu negocio',
  whatsapp: '+34 677 65 98 20',
  whatsappLink: 'https://wa.me/34677659820',
  email: 'hola@hostia.solutions',
};

export const nav = [
  { label: 'Servicios', href: '/#services' },
  { label: 'Sectores', href: '/#industries' },
  { label: 'Proceso', href: '/#process' },
  { label: 'Resultados', href: '/#results' },
  { label: 'Precios', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Afiliados', href: '/afiliados' },
];

export const hero = {
  eyebrow: 'Agencia de IA autónoma',
  title: 'No vendemos bots.',
  titleAccent: 'Entregamos sistemas operativos de IA.',
  subtitle:
    'HosT.ia construye agentes de IA para WhatsApp Business, voz y email que cualifican leads, responden a tus clientes y gestionan tus operaciones 24/7/365 — en producción en menos de 30 días.',
  primaryCta: 'Reserva una llamada de estrategia',
  secondaryCta: 'Explorar servicios',
  stats: [
    { value: '< 30', label: 'días hasta producción' },
    { value: '< 2min', label: 'tiempo medio de respuesta' },
    { value: '24/7/365', label: 'siempre activos' },
    { value: '< 5%', label: 'intervención humana' },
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
    title: 'Descubrimiento',
    desc: 'Mapeamos tus flujos de trabajo, canales y KPIs. Tú nos dices el resultado de negocio que buscas; nosotros diseñamos el agente para conseguirlo.',
  },
  {
    step: '02',
    title: 'Diseño',
    desc: 'Flujos de conversación, casos de uso permitidos, tono de marca, política de escalado y un marco claro de privacidad y transparencia sobre IA.',
  },
  {
    step: '03',
    title: 'Construcción',
    desc: 'Entrenamos a tu agente con tus datos y lo integramos con tu CRM, plataforma de soporte, calendario y enlaces de pago.',
  },
  {
    step: '04',
    title: 'Pruebas y lanzamiento',
    desc: 'Pruebas estructuradas con planes de rollback antes de salir a producción. Desplegamos en menos de 30 días.',
  },
  {
    step: '05',
    title: 'Monitorización y optimización',
    desc: 'Monitorización 24/7 con un panel en vivo, actualizaciones semanales del modelo y mejora continua sobre métricas reales.',
  },
];

export const results = [
  { value: '80%', label: 'de los tickets resueltos sin intervención humana' },
  { value: '−70%', label: 'de tiempo de respuesta frente a equipos humanos' },
  { value: '+30', label: 'puntos de NPS por un servicio más rápido y constante' },
  { value: '−60%', label: 'de coste por lead cualificado' },
  { value: '+40%', label: 'de conversión en conversaciones cualificadas' },
  { value: '+300%', label: 'de velocidad en el seguimiento de leads' },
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
    name: 'Implementación',
    target: 'Pago único',
    price: '$2K',
    period: 'hasta $50K',
    features: [
      'Diseño del agente y flujos de conversación',
      'Integraciones con CRM, calendario y pagos',
      'Pruebas estructuradas y plan de rollback',
      'Despliegue en menos de 30 días',
      'Manual de operación y formación',
    ],
  },
  {
    name: 'Agentes gestionados',
    target: 'Recurrente',
    price: '$500',
    period: 'hasta $15K /mes',
    highlight: true,
    features: [
      'Operación 24/7 totalmente gestionada',
      'Panel de monitorización en vivo',
      'Actualizaciones semanales del modelo',
      'Gestión de escalados incluida',
      'Manager de éxito dedicado',
      'Disponibilidad garantizada por SLA',
    ],
  },
  {
    name: 'Complementos flexibles',
    target: 'Uso variable',
    price: 'Pago',
    period: 'por uso',
    features: [
      'Precio por conversación',
      'Porcentaje de ingresos en agentes de ventas',
      'Consultoría estratégica de IA — $200–500/h',
      'Licencias white-label',
      'Formación y certificación de equipos',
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
        { label: 'Agentes de WhatsApp', href: '/#services' },
        { label: 'Agentes de voz', href: '/#services' },
        { label: 'Multicanal', href: '/#services' },
        { label: 'Agentes especializados', href: '/#services' },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { label: 'Proceso', href: '/#process' },
        { label: 'Resultados', href: '/#results' },
        { label: 'Precios', href: '/#pricing' },
        { label: 'Blog', href: '/blog/' },
        { label: 'Contacto', href: '/#contact' },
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