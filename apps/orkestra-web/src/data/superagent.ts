export const SA_DOMAIN = 'https://hostia.solutions';
export const SA_EMAIL = 'hola@hostia.solutions';
export const SA_PHONE = '+34677659820';
export const SA_WA = 'https://wa.me/34677659820';
export const SA_REPO = 'https://github.com/mat32dev/mat32dev.github.io';
export const SA_ISSUE =
  'https://github.com/mat32dev/mat32dev.github.io/issues/new?template=solicitud-auditoria.yml';
export const SA_DATE_LABEL = '21 de diciembre de 2026';

export const SA_FACTS = {
  openseoStars: '31.071',
  scraplingStars: '110.085',
  difyStars: '163.422',
  openseoUrl: 'https://github.com/every-app/open-seo',
  scraplingUrl: 'https://github.com/D4Vinci/Scrapling',
  difyUrl: 'https://github.com/langgenius/dify',
  openaiHelp:
    'https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt',
  openseoPricing: 'https://openseo.so/pricing',
  bingGuidelines:
    'https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a',
  googleHelpful:
    'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
  indexnow: 'https://www.indexnow.org/',
};

export function saMailto(subject: string, body = ''): string {
  const params = new URLSearchParams({ subject });
  if (body) params.set('body', body);
  return `mailto:${SA_EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}

export function saWhatsApp(text: string): string {
  return `${SA_WA}?text=${encodeURIComponent(text)}`;
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path?: string }[]
) {
  const list: Record<string, unknown>[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Inicio',
      item: `${SA_DOMAIN}/`,
    },
  ];
  items.forEach((it, idx) => {
    const entry: Record<string, unknown> = {
      '@type': 'ListItem',
      position: idx + 2,
      name: it.name,
    };
    if (it.path) {
      entry.item = `${SA_DOMAIN}${it.path}`;
    }
    list.push(entry);
  });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: list,
  };
}

export function buildFaqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: it.a,
      },
    })),
  };
}

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: '¿Cuánto tarda en notarse el SEO?',
    a: 'Depende de tu punto de partida, la competencia y tu capacidad de ejecutar. No hay un plazo garantizado. La auditoría sirve precisamente para distinguir los arreglos que pueden dar señal pronto de las apuestas de contenido que necesitan meses. Desconfía de quien te prometa una fecha exacta para el puesto número uno.',
  },
  {
    q: '¿Podéis garantizar que apareceré en ChatGPT?',
    a: 'No. La propia documentación de OpenAI explica que ChatGPT busca en la web y cita fuentes, pero que los resultados pueden ser incompletos o variar. No existe un botón para «apuntar» una web a sus respuestas. Sí podemos medir tu presencia en un conjunto de preguntas, detectar huecos y mejorar los activos que aumentan la probabilidad de que te encuentren y te citen.',
  },
  {
    q: '¿Trabajáis con cualquier sector?',
    a: 'Nuestro foco inicial son pymes de servicios con venta local o recurrente: clínicas dentales, despachos de abogados, instaladores y empresas de servicios para el hogar, centros de estética, hostelería y marcas D2C con catálogo propio. Si tu caso queda lejos, te lo diremos antes de cobrarte.',
  },
  {
    q: '¿Cómo se contrata y se paga?',
    a: 'No hay pasarela de pago automático sin revisión previa. Primero nos cuentas tu caso por email, WhatsApp o en la solicitud de diagnóstico; si tiene sentido, preparamos una propuesta con alcance, entregables, calendario y precio. No pagas nada hasta aceptarla. Los precios publicados son de lanzamiento y sin impuestos.',
  },
  {
    q: '¿OpenSEO, Dify y Scrapling son vuestros?',
    a: 'No. Son proyectos de código abierto de sus respectivos autores y los usamos como base técnica. La auditoría, la configuración, el criterio y el acompañamiento son nuestro trabajo. Puedes consultar sus repositorios y licencias en los enlaces de cada servicio.',
  },
];

export const AUDIT_FAQ: { q: string; a: string }[] = [
  {
    q: '¿Esto es lo mismo que una auditoría técnica de toda la vida?',
    a: 'No exactamente. Incluye una revisión técnica, pero la prioridad es comercial: qué consultas importan, quién ocupa esos resultados, qué contenidos faltan y qué tres acciones tienen más sentido para tu negocio. El detalle técnico está en el anexo, no enterrado en 80 páginas de herramientas.',
  },
  {
    q: '¿La IA puede consultar datos de mi Search Console?',
    a: 'Sí, siempre que tú nos des acceso de lectura o exportes los datos. La auditoría no necesita contraseñas: trabaja con enlaces de invitación y accesos de solo lectura. Si no tienes Search Console configurado, lo incluimos como una de las acciones recomendadas.',
  },
  {
    q: '¿Qué pasa después de la auditoría?',
    a: 'Sales con el informe, una sesión de 30 minutos para entenderlo y tres prioridades. Puedes ejecutarlo con tu equipo o contratar el scorecard mensual de 199 €/mes ($199/mes), que vuelve a medir y añade una revisión de avances. No hay permanencia.',
  },
  {
    q: '¿Los precios de OpenSEO están incluidos?',
    a: 'No. El precio de la auditoría cubre nuestro análisis y el entregable. La herramienta OpenSEO tiene planes desde $10/mes más consumo variable, según su web de precios (consultada el 21-12-2026). Si necesitas que lo gestionemos nosotros, lo detallamos en la propuesta con su coste separado.',
  },
  {
    q: '¿Garantizáis subir posiciones?',
    a: 'No. Podemos mostrarte los cambios y explicar el porqué de cada acción, pero no controlamos Google, Bing ni las respuestas de los modelos de IA. Prometer posiciones sería vender una lotería con nombre de estrategia.',
  },
];

export const DIFY_FAQ: { q: string; a: string }[] = [
  {
    q: '¿Necesitamos saber programar?',
    a: 'No para usar el bot. Para el montaje nosotros nos ocupamos de la configuración técnica. Tu equipo solo tiene que aportar los documentos correctos, validar respuestas y aprender a corregir cuando algo cambie.',
  },
  {
    q: '¿Puede leer nuestros documentos internos sin filtraciones?',
    a: 'Solo trabaja con las fuentes que tú apruebes y las integraciones necesarias. Antes de empezar definimos dónde vive el modelo, qué proveedor se usa y qué datos no deben subirse. Si un caso exige retención cero o infraestructura en tus servidores, lo evaluamos y, si no es posible con este alcance, te lo decimos.',
  },
  {
    q: '¿Va a sustituir a nuestro equipo?',
    a: 'No. El objetivo es quitarle al equipo la carga de responder por enésima vez lo que ya está documentado. Las decisiones sensibles, excepciones y escalados siguen en manos de personas. El bot debe citar la fuente y derivar cuando no sepa.',
  },
  {
    q: '¿Qué pasa si el manual está desactualizado?',
    a: 'Entonces primero hay que arreglar esa parte. El bot no convierte información mala en buena. El piloto identifica huecos y preguntas frecuentes sin respuesta para que podáis corregir la base de conocimiento.',
  },
  {
    q: '¿Cuánto cuesta mantenerlo?',
    a: 'El servicio de mantenimiento y mejora es de 250 €/mes ($250/mes) tras el setup de 1.500 € ($1.500). El consumo de modelos, hosting y otras herramientas corre por cuenta del cliente o se presupuesta aparte, porque depende del volumen de consultas y del modelo elegido.',
  },
];

export const SCRAP_FAQ: { q: string; a: string }[] = [
  {
    q: '¿Es legal raspar datos públicos de la competencia?',
    a: 'Depende de la fuente, de sus términos de uso, de la legislación aplicable y de qué datos sean. Nuestro criterio: solo páginas públicas, sin saltarnos inicios de sesión, muros de pago ni protecciones técnicas, y sin recoger datos personales innecesarios. Antes de empezar revisamos robots.txt, términos y alcance. Si no está claro, no lo hacemos.',
  },
  {
    q: '¿Qué pasa si la web del competidor cambia de diseño?',
    a: 'El scraper puede dejar de encontrar los precios. Por eso el mantenimiento está incluido: detectamos el fallo, lo comunicamos y ajustamos los selectores o el enfoque. No garantizamos inmunidad total frente a rediseños, pero sí que el sistema avise cuando no puede leer un dato en lugar de mostrar cifras viejas como si fueran actuales.',
  },
  {
    q: '¿Puedo vigilar webs con inicio de sesión o una app?',
    a: 'No en el alcance inicial. Trabajamos con páginas públicas. Para fuentes privadas o aplicaciones habría que revisar permisos y requisitos legales por separado; normalmente no compensa para un primer piloto.',
  },
  {
    q: '¿Con qué frecuencia se actualizan los datos?',
    a: 'Acordamos una frecuencia razonable por cliente (por ejemplo, diaria o semanal) y un umbral de cambio para las alertas. El precio de lanzamiento cubre hasta un número de URLs y SKUs definido en la propuesta; más volumen se presupuesta.',
  },
  {
    q: '¿Puedo usar los informes para fijar mis precios automáticamente?',
    a: 'Los informes te dan contexto para decidir. No conectamos tus precios a los de la competencia sin revisión humana, porque igualar a ciegas puede destruir margen o provocar guerras de precios. Empezamos por entender los cambios y luego, si tiene sentido, automatizamos reglas prudentes.',
  },
];

export const GUIDE_FAQ: { q: string; a: string }[] = [
  {
    q: '¿Hay un formulario oficial para que ChatGPT muestre mi web?',
    a: 'No. Según la documentación de OpenAI consultada, ChatGPT busca en la web a través de proveedores externos y muestra citas cuando usa resultados de búsqueda. No existe un registro oficial de sitios para «entrar en ChatGPT». Lo que sí puedes hacer es facilitar que tu web sea rastreable, útil y citable.',
  },
  {
    q: '¿Con IndexNow aparezco en Google o en ChatGPT?',
    a: 'No necesariamente. IndexNow avisa a buscadores participantes, principalmente Bing y otros, de que una URL ha cambiado. Google no es participante del protocolo. Las citas de ChatGPT dependen de sus sistemas de búsqueda y de los proveedores que use, no de una única notificación.',
  },
  {
    q: '¿Basta con poner palabras clave en la página?',
    a: 'No. Las palabras clave ayudan a describir el tema, pero lo que más pesa es que la página responda de verdad a una necesidad, sea rastreable y genere confianza. Las guías rellenas de keywords sin sustancia suelen tener el efecto contrario.',
  },
  {
    q: '¿Cuánto tiempo tarda en funcionar?',
    a: 'No hay plazo garantizado. Los motores de búsqueda y los asistentes cambian y cada consulta puede dar resultados distintos. Mide una línea base, trabaja durante semanas o meses y compara tendencias en lugar de perseguir una captura aislada.',
  },
  {
    q: '¿Puedo medir si la IA me recomienda?',
    a: 'Sí, con un método casero bien hecho: fija 10–20 preguntas reales de tus clientes, indica ciudad e idioma, guarda la respuesta y las fuentes citadas, repite cada dos semanas y separa las menciones de tu marca de las de tus competidores. OpenSEO también ofrece funciones de visibilidad y seguimiento de prompts en sus planes de pago.',
  },
];
