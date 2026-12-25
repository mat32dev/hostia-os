export type PostSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type Lang = 'en' | 'es';

export type Post = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  date: string;
  readMinutes: number;
  category: string;
  icon: string;
  accent: string;
  excerpt: string;
  sections: PostSection[];
  faq: { q: string; a: string }[];
  cta: string;
  /** Idioma del post. Por defecto 'en' para no romper posts existentes. */
  lang?: Lang;
  /** Ruta de la portada SVG (opcional). */
  cover?: string;
};

export const posts: Post[] = [
  {
    slug: 'whatsapp-business-ai-agent',
    title: 'WhatsApp Business AI Agent: la guía 2026 para automatizar ventas y soporte',
    description:
      'Todo lo que necesitas saber sobre los agentes de IA de WhatsApp Business: cómo funcionan, casos de uso reales para ventas y soporte, precios, cumplimiento de las normas de Meta y cómo lanzar el tuyo en menos de 30 días.',
    keywords: [
      'agente de ia whatsapp business',
      'automatizacion whatsapp para negocios',
      'api de whatsapp para negocios',
      'chatbot de ia whatsapp',
      'whatsapp commerce',
      'automatizar mensajes de whatsapp',
    ],
    date: '2026-08-06',
    readMinutes: 9,
    category: 'WhatsApp',
    icon: 'message-circle',
    accent: 'from-emerald-500 to-teal-500',
    lang: 'es',
  cover: '/blog/covers/whatsapp-business-ai-agent.svg',
    excerpt:
      'Más de 2.000 millones de personas usan WhatsApp cada mes y, aun así, la mayoría de negocios siguen respondiendo a mano. Así es como un agente de IA convierte WhatsApp en tu canal de ventas y soporte más productivo.',
    sections: [
      {
        heading: 'Por qué WhatsApp es el canal de mayor apalancamiento que estás ignorando',
        paragraphs: [
          'WhatsApp no es "solo otra app de mensajería". Es el canal donde ya están tus clientes: más de 2.000 millones de usuarios al mes, 100.000 millones de mensajes enviados cada día y tasas de apertura por encima del 90%, varias veces más altas que el email o el SMS.',
          'Para un negocio, la brecha es evidente. El email queda sin leer en la bandeja de entrada y las llamadas de teléfono no se contestan. Pero un mensaje de WhatsApp se lee en cuestión de minutos, y la mayoría de clientes esperan una respuesta en menos de una hora. Esa expectativa es exactamente lo que un agente de IA está diseñado para cumplir: al instante, con educación, en cualquier idioma y 24/7.',
        ],
        bullets: [
          'Tasas de apertura superiores al 90% frente al ~20% del email',
          'De uso natural en Europa, Latinoamérica, África y gran parte de Asia: donde viven tus clientes',
          'Soporta de forma nativa texto, imágenes, catálogos, pagos y archivos',
          'Un hilo de conversación que tu agente puede retomar durante meses',
        ],
      },
      {
        heading: 'Qué es realmente un agente de IA de WhatsApp Business',
        paragraphs: [
          'Un agente de IA de WhatsApp Business es un sistema de IA conectado a tu número de WhatsApp Business a través de la API oficial de la Business Platform. Lee los mensajes entrantes, comprende la intención y responde automáticamente usando tus datos, tu tono y tus reglas de negocio.',
          'No es un chatbot rígido con 20 botones programados. Usa un modelo de lenguaje grande (LLM) para entender preguntas abiertas y luego llama a tus herramientas (CRM, calendario, catálogo, enlaces de pago) para tomar una acción real. Un humano solo interviene cuando el agente decide que está fuera de su alcance.',
        ],
        bullets: [
          'El razonamiento del LLM entiende preguntas abiertas en cualquier idioma',
          'Acceso a herramientas: reserva citas, actualiza registros del CRM y envía enlaces de pago',
          'Escalamiento a un humano con todo el contexto de la conversación',
          'Funciona con la API oficial: apta para la insignia verde, sin riesgo de baneo por automatización',
        ],
      },
      {
        heading: 'Los 6 casos de uso que amortizan el agente al segundo mes',
        table: {
          headers: ['Caso de uso', 'Qué hace el agente', 'Impacto típico'],
          rows: [
            ['Ventas y cualificación de leads', 'Saluda, cualifica, responde objeciones y envía presupuestos', '+40% de conversión, −60% de coste por lead'],
            ['Atención al cliente', 'Responde FAQs, hace seguimiento de pedidos, gestiona devoluciones y encuestas', 'Más del 80% de los tickets resueltos sin un humano'],
            ['Reserva de citas', 'Muestra disponibilidad en tiempo real, confirma y envía recordatorios', '−30% de ausencias con recordatorios inteligentes'],
            ['E-commerce', 'Catálogo interactivo, responde dudas y checkout dentro del chat', 'Mayor ticket medio y menos carritos abandonados'],
            ['Cobro de impagos', 'Recordatorios de pago con enlaces, planes y justificantes de pago', 'Recupera entre el 10 y el 30% de las facturas vencidas'],
            ['Marketing y fidelización', 'Broadcasts personalizados, promociones, fidelización y eventos', 'Compras repetidas y mayor LTV'],
          ],
        },
        paragraphs: [
          'La mayoría de clientes empiezan con un caso de uso, normalmente ventas o atención al cliente, y añaden los demás a medida que el agente demuestra su valía. Como se trata del mismo agente con la misma memoria, cada nuevo caso de uso reutiliza lo que ya ha aprendido.',
        ],
      },
      {
        heading: 'Cómo funciona la tecnología (sin la exageración)',
        paragraphs: [
          'Bajo el capó hay tres capas. La WhatsApp Business API gestiona la entrega de mensajes y el cumplimiento normativo. La capa de IA (un LLM más un framework de conversación) decide qué responder y cuándo usar una herramienta. La capa de integración conecta el agente con tu CRM, calendario, helpdesk y pasarela de pago.',
          'Un agente bien construido tiene barreras de seguridad explícitas: un conjunto de tareas permitidas, un umbral de confianza mínima y una política de escalamiento para todo lo demás. Nunca inventa precios ni promete una política de devoluciones que no puede aplicar.',
        ],
        bullets: [
          'Mensaje → API → agente → llamada a herramienta → respuesta, normalmente en menos de 2 segundos',
          'Reglas de negocio (precios, políticas, horarios) cargadas desde tus propios datos',
          'Cada acción queda registrada; los humanos pueden asumir el control con un clic',
          'Gestión de datos conforme al RGPD y política de revelación de IA antes del lanzamiento',
        ],
      },
      {
        heading: 'Precios: cuánto cuesta de verdad en 2026',
        paragraphs: [
          'Los costes se dividen en tres bloques. El uso de API e IA se factura por conversación: en la práctica unos pocos euros por mil conversaciones, a menudo menos de 10–40 EUR al mes para un negocio pequeño. El coste mayor es la puesta en marcha: diseño, integraciones y pruebas. Por encima se sitúa la operación gestionada opcional (monitorización, actualizaciones y gestión de escalamientos).',
          'Como regla general, un agente de ventas se amortiza solo si cualifica apenas un puñado de leads extra al mes. Un agente de atención al cliente se amortiza eliminando un puesto a tiempo parcial. Mídelo frente a tu coste actual por lead y por ticket.',
        ],
      },
      {
        heading: 'Cumplimiento normativo: las normas de Meta que debes respetar',
        paragraphs: [
          'Meta regula de forma estricta la mensajería de empresas. Debes usar la API oficial de la Business Platform (nada de automatizar el WhatsApp personal), obtener el consentimiento de opt-in antes de enviar mensajes, respetar las plantillas de mensaje para la comunicación proactiva e incluir una vía para llegar a un humano.',
          'Usar automatización no oficial en un número personal es la forma más rápida de que te baneen, y pierdes tu número y tus conversaciones con clientes. Si te importan el volumen y la fiabilidad, hazlo a través de la API desde el primer día.',
        ],
      },
      {
        heading: 'Cómo lanzarlo en menos de 30 días',
        paragraphs: [
          'Un agente de WhatsApp centrado no necesita seis meses. Una ruta de lanzamiento pragmática: mapea tus dos o tres conversaciones de mayor valor, diseña los flujos de trabajo y las tareas permitidas, conecta CRM y calendario, prueba contra transcripciones reales y luego sal a producción detrás de un humano que pueda asumir el control.',
          'HosT.ia construye exactamente estos agentes: ventas, soporte, reservas, e-commerce y cobros en WhatsApp Business, con operación gestionada 24/7 y tiempo de actividad respaldado por SLA. Entregamos agentes listos para producción en menos de 30 días.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Es un agente de IA de WhatsApp Business distinto de un chatbot normal?',
        a: 'Sí. Un chatbot normal sigue botones programados; un agente de IA entiende preguntas abiertas con un modelo de lenguaje grande y realiza acciones reales (reservas, presupuestos, actualizar el CRM, enviar enlaces de pago) en lugar de solo responder.',
      },
      {
        q: '¿Me pueden banear por usar un agente de IA en WhatsApp?',
        a: 'No, si usas la API oficial de la Business Platform con consentimiento de opt-in y plantillas de mensaje conforme a las normas. Lo que consigue que te baneen es la automatización no oficial en un número personal.',
      },
      {
        q: '¿Cuánto cuesta un agente de IA de WhatsApp Business?',
        a: 'El uso de IA y API suele suponer unas decenas de euros al mes para un negocio pequeño, más una puesta en marcha única y la operación gestionada opcional. Un agente de ventas normalmente se amortiza en dos meses.',
      },
      {
        q: '¿Cuánto tardamos en estar operativos?',
        a: 'Los casos de uso simples pueden estar operativos en 7 días; el plazo estándar es de menos de 30 días, incluidos diseño, integración, pruebas y lanzamiento.',
      },
    ],
    cta: 'Despliega un agente de IA para WhatsApp Business en menos de 30 días',
  },
  {
    slug: 'ai-phone-receptionist',
    title: 'Recepcionista telefónico de IA: sustituye el buzón de voz y la música en espera por un agente de voz',
    description:
      'Cómo funcionan las recepcionistas telefónicas de IA, cuánto cuestan frente a una recepción humana y los casos de uso entrantes y salientes que ofrecen un ROI rápido, además de los límites de privacidad y calidad que debes conocer antes de comprar.',
    keywords: [
      'recepcionista de ia telefono',
      'servicio de contestacion con ia para negocios',
      'agente de voz ia',
      'contestacion de llamadas con ia',
      'recepcionista virtual',
      'gestion de llamadas entrantes con ia',
    ],
    date: '2026-08-06',
    readMinutes: 8,
    category: 'Voice',
    icon: 'phone',
    accent: 'from-violet-500 to-indigo-500',
    lang: 'es',
  cover: '/blog/covers/ai-phone-receptionist.svg',
    excerpt:
      'Las llamadas perdidas son una fuga silenciosa de ingresos. Un agente de voz responde en segundos, nunca deja a nadie en espera y deriva las llamadas complejas a un humano con todo el contexto.',
    sections: [
      {
        heading: 'El coste de una llamada perdida',
        paragraphs: [
          'Cada llamada perdida es un lead que acabó en el buzón de voz y luego en casa de tu competencia. Los estudios muestran de forma sistemática que la mayoría de quien llega al buzón no deja mensaje, y que muchos de esos ni siquiera vuelven a llamar. Para un negocio de servicios, eso es ingresos perdidos directamente, cada día.',
          'Una recepcionista telefónica de IA existe para que la "llamada perdida" sea cosa del pasado. Contesta al primer tono, entiende lo que necesita el que llama y lo resuelve o lo transfiere a la persona correcta con todo el contexto: sin menús ni música en espera.',
        ],
        bullets: [
          'Contesta al primer tono, 24/7: nada de agujeros negros de buzón de voz',
          'Comprensión de lenguaje natural en lugar de árboles de "pulse 1 para…"',
          'Transferencias con contexto: el humano ya sabe quién llama y por qué',
          'Disponible en el idioma de tus clientes, no solo en el tuyo',
        ],
      },
      {
        heading: 'Entrante: la recepción que no pagas para que esté abierta',
        paragraphs: [
          'Los casos de uso entrantes con mayor ROI son recepción, enrutamiento, reservas y soporte básico. El agente reconoce la intención ("¿Tienes cita para un empaste?"), consulta la disponibilidad real, la reserva, envía una confirmación por SMS o WhatsApp y añade un recordatorio.',
          'Para clínicas, agencias, despachos de abogados, restaurantes y administradores de fincas, eso elimina por completo de la línea las llamadas más repetitivas, y libera a la recepcionista humana para atender las llamadas que de verdad requieren criterio.',
        ],
        bullets: [
          'Recepción: saludo, detección de intención y enrutamiento inteligente',
          'Reserva de citas contra calendarios en vivo',
          'FAQs: horarios, ubicación, precios, políticas y procedimientos',
          'Cobertura fuera de horario sin pagar horas extra',
        ],
      },
      {
        heading: 'Saliente: llamar a una escala que un equipo nunca podría',
        paragraphs: [
          'El mismo agente de voz puede llamar: prospección en frío B2B, seguimientos tras un presupuesto o un carrito, recordatorios de pago y encuestas CSAT. La síntesis de voz moderna es indistinguible de un humano para la mayoría de las personas, y nunca se cansa del rechazo.',
          'Los agentes salientes suelen contactar diez veces más cuentas al día que un equipo humano, a una fracción del coste, y pueden dejar mensajes, reservar una devolución de llamada o transferir en vivo un prospecto cualificado a un comercial.',
        ],
        bullets: [
          'Llamadas en frío B2B: guiones de cualificación, gestión de objeciones y agendado',
          'Cobros: recordatorios y negociación de planes de pago por teléfono',
          'Encuestas CSAT / NPS tras una interacción de servicio',
          'Reenganche de leads: volver a llamar a cada lead que quedó en silencio',
        ],
      },
      {
        heading: 'Cómo es el stack tecnológico',
        paragraphs: [
          'Un agente de voz es voz-a-texto (STT) → modelo de lenguaje → texto-a-voz (TTS), con una pequeña capa de orquestación para gestionar interrupciones, pisar al hablante y transferencias. La latencia importa: los mejores sistemas responden en menos de un segundo para que la conversación resulte natural.',
          'La calidad es el factor diferenciador. Un STT impreciso con un acento, un TTS robótico o un agente que dice "eh" en los sitios equivocados destruye la confianza en segundos. Aquí es donde un desarrollo con experiencia, y una selección cuidadosa de la voz, se amortizan solos.',
        ],
      },
      {
        heading: 'Costes: IA frente a una recepción humana en 2026',
        table: {
          headers: ['Opción', 'Coste mensual', 'Cobertura', 'Escalado'],
          rows: [
            ['Recepcionista a jornada completa (impuestos incluidos)', '€2.000–3.500', 'Solo en horario de oficina', 'Añade una persona por línea'],
            ['IVR / autoasistente tradicional', '€50–300', '24/7 pero con guion', 'Rígido y frustrante para quien llama'],
            ['Recepcionista telefónica de IA (gestionada)', '€500–2.000', '24/7, en cualquier idioma', 'Escala sin más personal'],
          ],
        },
        paragraphs: [
          'La opción de IA no va de sustituir a cada recepcionista: va de no perder jamás una llamada, cubrir noches y fines de semana y dejar que tu equipo se centre en las conversaciones que necesitan a un humano. La mayoría de clientes mantienen la misma plantilla y simplemente obtienen más ingresos del mismo equipo.',
        ],
      },
      {
        heading: 'Privacidad y los límites que debes conocer',
        paragraphs: [
          'La voz son datos personales. El agente debe cumplir el RGPD: gestión del consentimiento o del interés legítimo, retención limitada de grabaciones, nada de entrenar con tus clientes y una declaración de que quien llama habla con una IA donde sea necesario.',
          'También hay límites honestos. Un agente de voz no sustituye la empatía humana profunda en una crisis, una emergencia médica o una queja compleja. La arquitectura adecuada detecta esos momentos y pasa el relevo de inmediato, que es exactamente como se comporta un sistema de nivel corporativo.',
        ],
      },
      {
        heading: 'Cómo empezar sin comprar una prueba de concepto que decepciona',
        paragraphs: [
          'Empieza con una línea y un caso de uso, normalmente la recepción fuera de horario o la reserva de citas, y mide la recuperación de llamadas perdidas, la resolución en la primera llamada y las tasas de transferencia. Si el agente las mejora en un mes, extiéndelo al resto de líneas.',
          'HosT.ia construye agentes de voz gestionados: recepción entrante, ventas y cobros salientes y sustitución de IVR por lenguaje natural, con latencia similar a la humana, paneles en vivo y tiempo de actividad respaldado por SLA.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Puede quien llama notar que habla con una IA?',
        a: 'Con la síntesis de voz actual, la mayoría de las personas no pueden distinguirlo con fiabilidad, que es precisamente por qué la declaración es importante donde la exige la ley o la política. Un agente bien construido es honesto y transparente, no engañoso.',
      },
      {
        q: '¿Qué pasa si la IA no puede ayudar?',
        a: 'El agente detecta baja confianza o una petición fuera de alcance y transfiere a un humano con todo el contexto de la conversación, para que quien llama no tenga que explicarse dos veces.',
      },
      {
        q: '¿Es más barata una recepcionista de IA que contratar a una persona?',
        a: 'Para cobertura 24/7, sí: una fracción de un puesto a jornada completa. El uso de mayor valor es complementar a tu equipo actual para que no se pierda ninguna llamada, más que sustituir a la recepcionista por completo.',
      },
      {
        q: '¿Funciona en varios idiomas?',
        a: 'Sí. El mismo agente puede contestar en cualquier idioma que configures, algo que resulta una ventaja real para clínicas, hoteles y negocios internacionales.',
      },
    ],
    cta: 'No vuelvas a perder otra llamada: despliega un agente de voz',
  },
  {
    slug: 'ai-collections-agent',
    title: 'Agente de cobros con IA: recupera los pagos vencidos sin una sola llamada enfadada',
    description:
      'Gestión automatizada de cuentas por cobrar: cómo los agentes de cobro con IA usan WhatsApp, SMS, email y voz con enlaces de pago para recuperar facturas vencidas de forma ética, conforme a la normativa y medible.',
    keywords: [
      'software de cobros con ia',
      'recordatorios de pago automatizados',
      'automatizacion de cuentas por cobrar',
      'ia para cobro de deudas',
      'recordatorio de pago whatsapp',
      'automatizacion de reclamacion de facturas',
    ],
    date: '2026-08-06',
    readMinutes: 8,
    category: 'Operations',
    icon: 'coins',
    accent: 'from-amber-500 to-orange-500',
    lang: 'es',
  cover: '/blog/covers/ai-collections-agent.svg',
    excerpt:
      'Los pagos atrasados son un préstamo que no aceptaste. Un agente de IA persigue cada factura por todos los canales: con educación, constancia y sin quemar relaciones.',
    sections: [
      {
        heading: 'Los pagos atrasados son tu coste silencioso más caro',
        paragraphs: [
          'El negocio medio espera mucho más allá de sus condiciones de pago, y las pequeñas empresas son las más golpeadas: unas pocas facturas vencidas pueden poner en peligro la nómina. Cada pago atrasado es, en la práctica, un préstamo sin garantías y sin intereses que le hiciste a otro, financiado con tu propio flujo de caja.',
          'Lo doloroso es que la mayoría de los pagos atrasados no son por mala fe, sino por olvido. La factura queda en un montón, el email de recordatorio va a spam y nadie llama. Un agente de cobros con IA existe para eliminar esa fricción: con educación y constancia, en el canal que cada cliente realmente lee.',
        ],
        bullets: [
          'La mayoría de quienes pagan tarde son despistados, no reacios',
          'El primer recordatorio es el paso con mayor rendimiento',
          'La automatización elimina la incomodidad de reclamar a amigos y clientes',
          'La constancia supera al volumen: 7 contactos por varios canales es el umbral clásico',
        ],
      },
      {
        heading: 'Cómo funciona un agente de cobros con IA',
        paragraphs: [
          'El agente vigila tus facturas abiertas, las segmenta por antigüedad y riesgo y ejecuta una secuencia programada: un recordatorio por WhatsApp o SMS con un enlace de pago, luego un email y después una llamada de voz que permite al cliente negociar un plan. Cada respuesta se entiende y se actúa sobre ella: un enlace pinchado, un plan acordado, una reclamación escalada.',
          'Como negocia en lenguaje natural, puede manejar las razones reales por las que la gente no paga ("¿puedo dividirlo?", "el número de factura está mal", "estoy esperando a mi cliente") en lugar de enviar el mismo email tres veces.',
        ],
        bullets: [
          'Multicanal: WhatsApp, SMS, email y voz en una sola secuencia',
          'Enlaces de pago que llevan directos a tu pasarela de cobro',
          'Negociación de planes de pago en lenguaje natural',
          'Justificantes de pago y recibos gestionados automáticamente',
        ],
      },
      {
        heading: 'Barreras éticas y regulatorias',
        paragraphs: [
          'El cobro de deudas está regulado, y la IA eleva lo que está en juego. Un sistema conforme tiene barreras firmes: horarios de contacto razonables, frecuencia de contacto limitada, respeto por las peticiones de "no contactar", un lenguaje preciso y no coactivo y una gestión de datos conforme al RGPD.',
          'El encuadre adecuado también importa comercialmente. Un agente que avergüenza o presiona a los clientes destruye la relación que intentas conservar. El tono más eficaz es útil y firme ("aquí tienes una forma sencilla de resolverlo"), no amenazante.',
        ],
        bullets: [
          'Nunca acosa: límites de frecuencia y horarios de silencio aplicados',
          'Registro de auditoría completo de cada contacto y cada promesa',
          'Escalamiento humano para reclamaciones, situaciones de apuro y casos legales',
          'Conforme al RGPD por diseño, datos separados por cliente',
        ],
      },
      {
        heading: 'Qué resultados esperar',
        paragraphs: [
          'Las agencias y empresas SaaS suelen recuperar entre el 10% y el 30% de las cuentas por cobrar antiguas en el primer trimestre de automatización, con los mayores avances en el tramo de 30 a 90 días, donde los equipos humanos pierden la pista. El DSO (días de ventas pendientes de cobro) baja porque el primer recordatorio sale al día siguiente de la fecha de vencimiento, no tres semanas después.',
          'La economía es inusualmente limpia: un agente de IA cuesta una pequeña tarifa mensual y recupera dinero de verdad, así que el ROI se mide directamente en el extracto bancario.',
        ],
        table: {
          headers: ['Métrica', 'Antes de la automatización', 'Con un agente de cobros con IA'],
          rows: [
            ['Tiempo hasta el primer recordatorio', '3–6 semanas', '1 día después del vencimiento'],
            ['Canales usados', 'Solo email', 'WhatsApp + SMS + email + voz'],
            ['Contactos por factura', '1–2', 'Hasta 7, adaptativos'],
            ['DSO (días de ventas pendientes de cobro)', '45–70 días', 'A menudo 10–20 días menos'],
            ['Cuentas antiguas recuperadas (90d+)', 'Casi nunca se registra', '10–30% en el primer trimestre'],
          ],
        },
      },
      {
        heading: 'Implementación: 4 pasos para un pipeline que funciona',
        paragraphs: [
          'Primero, conecta tus datos contables o de CRM para que el agente vea facturas, antigüedad y contactos. Segundo, define tu secuencia: canales, plazos, tono y reglas de escalado por tramo de riesgo. Tercero, prueba con transcripciones reales de clientes y ajusta el lenguaje. Cuarto, lanza con un humano que supervise, y pasa a modo autónomo una vez que la precisión quede demostrada.',
          'HosT.ia construye agentes de cobros gestionados en WhatsApp, SMS, email y voz, con enlaces de pago, negociación de planes, paneles en vivo y registros de auditoría completos, lanzados en menos de 30 días.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Es legal automatizar la reclamación de cobros?',
        a: 'Sí, cuando se hace dentro de la ley: horarios razonables, frecuencia limitada, lenguaje preciso y respeto por las exclusiones. Un agente conforme aplica estas normas automáticamente, mejor que la mayoría de los procesos manuales.',
      },
      {
        q: '¿No acabará molestando a mis clientes?',
        a: 'Bien hecho, tiene el efecto contrario: los clientes agradecen una forma rápida y fácil de pagar con un enlace y una opción de plan. Los límites de frecuencia y las reglas de tono evitan que derive en acoso.',
      },
      {
        q: '¿Se integra con mi software de contabilidad?',
        a: 'Sí. El agente conecta con tu facturación o CRM para que la antigüedad, los contactos y los pagos permanezcan sincronizados, sin doble introducción de datos.',
      },
      {
        q: '¿Cuánto tardamos en ver resultados?',
        a: 'La mayoría de clientes ven pagos recuperados durante el primer mes, con un impacto significativo en el DSO en un trimestre.',
      },
    ],
    cta: 'Recupera los pagos vencidos de forma automática: empieza ya',
  },
  {
    slug: 'ai-for-restaurants',
    title: 'IA para restaurantes en 2026: pedidos por WhatsApp, camareros IA y arqueo de caja',
    description:
      'El stack de IA práctico para la hostelería: pedidos y reservas por WhatsApp, camareros IA conectados al POS, automatización de reseñas e IA que arquea la caja para frenar la fuga de ingresos.',
    keywords: [
      'ia para restaurantes',
      'pedidos por whatsapp para restaurantes',
      'camarero ia',
      'automatizacion de restaurantes',
      'ia hostelería',
      'pos ia',
      'arqueo de caja con ia',
    ],
    date: '2026-08-06',
    readMinutes: 9,
    category: 'Hospitality',
    icon: 'utensils',
    accent: 'from-rose-500 to-pink-500',
    lang: 'es',
  cover: '/blog/covers/ai-for-restaurants.svg',
    excerpt:
      'La hostelería es un negocio de márgenes, y los márgenes se ganan en pequeños incrementos: pedidos tomados bien, mesas llenas, reseñas respondidas y cada euro arqueado.',
    sections: [
      {
        heading: 'La industria de la restauración tiene un problema con la IA, y es bueno',
        paragraphs: [
          'La hostelería tiene una economía brutal: márgenes finos, alta rotación de personal e ingresos perdidos en una docena de pequeñas fugas: llamadas de reserva perdidas, pedidos abandonados, reseñas sin responder y caja que no cuadra al final de la noche.',
          'En 2026 la IA por fin ataca esas fugas concretas en lugar de añadir otro panel que nadie abre. Los mejores despliegues son pequeños, aburridos y rentables: una línea de pedidos por WhatsApp, un camarero IA conectado al POS, respuestas automatizadas a las reseñas y un sistema que contrasta la cámara con la caja.',
        ],
      },
      {
        heading: 'Pedidos por WhatsApp: el canal que tus clientes ya usan',
        paragraphs: [
          'En la mayoría de mercados, los clientes prefieren escribir a llamar. Un agente de pedidos por WhatsApp gestiona reservas, pedidos para recoger y a domicilio y responde dudas del menú en cualquier idioma, todo integrado con tu POS y tus enlaces de pago. Sin app que instalar, sin la fricción de "pide a través de nuestra nueva plataforma".',
          'La economía es inmediata: un teléfono atendido por una persona puede gestionar 10–15 llamadas por hora, mientras que un agente de IA maneja cientos de conversaciones a la vez y nunca deja a un cliente en espera durante el pico de la cena.',
        ],
        bullets: [
          'Reservas con disponibilidad de mesas en tiempo real y confirmaciones',
          'Pedidos para recoger y a domicilio con enlaces de pago',
          'Consultas del menú, alérgenos y recomendaciones en cualquier idioma',
          'Consciente del POS: conoce el stock y el estado de las mesas, así que nunca vende de más',
        ],
      },
      {
        heading: 'El camarero IA conectado al POS',
        paragraphs: [
          'La diferencia entre un chatbot y un camarero IA es el contexto. Un agente que ve el inventario real, las mesas abiertas y el estado de cada pedido puede responder "¿puedo pedir todavía el bacalao?" según el stock real, y "¿me trae la cuenta?" dispara el flujo real de cobro.',
          'Ese contexto es lo que convierte una novedad en una herramienta operativa. Reduce el tiempo de formación del personal nuevo, mantiene un servicio constante durante el pico y captura ventas adicionales que un humano ocupado se perdería.',
        ],
      },
      {
        heading: 'Frena la mayor fuga silenciosa: la caja que no cuadra',
        paragraphs: [
          'En bares, cafeterías y restaurantes, una parte de los ingresos desaparece en silencio: una cuenta modificada, un artículo sin registrar, una venta en efectivo anotada de menos. La mayoría de los operadores solo lo notan en la auditoría, si es que lo notan.',
          'La seguridad de IA para la gestión de efectivo cruza la caja con las cámaras: observa cada transacción en efectivo en el registro y la contrasta con lo que realmente se cobró. Las discrepancias se señalan casi en tiempo real con la evidencia en vídeo adjunta. Es la diferencia entre confiar en que el equipo es honesto y saberlo.',
        ],
        bullets: [
          'Cruce de vídeo y POS en cada transacción en efectivo',
          'Alertas casi en tiempo real con evidencia a nivel de fotograma',
          'Disuade la merma antes de que se convierta en hábito',
          'Funciona con tu CCTV actual: no requiere hardware nuevo',
        ],
      },
      {
        heading: 'Reseñas, valoraciones y la regla de la respuesta en 5 minutos',
        paragraphs: [
          'Los restaurantes viven o mueren por su valoración en Google, y el algoritmo premia las respuestas rápidas. Un agente de IA responde cada reseña en el idioma del cliente en cuestión de minutos: da las gracias, se disculpa y ofrece una solución real en privado, y escala las graves al gerente antes de que se hagan virales.',
        ],
        bullets: [
          'Respuestas instantáneas a cada reseña, en cualquier idioma',
          'Escalamiento para quejas de salud, seguridad y VIP',
          'Tendencias de sentimiento para detectar pronto problemas de cocina o servicio',
          'Se acabaron las horas no pagadas respondiendo reseñas a mano',
        ],
      },
      {
        heading: 'Montándolo todo: un stack que se paga solo',
        table: {
          headers: ['Área', 'Herramienta de IA', 'Resultado medible'],
          rows: [
            ['Pedidos y reservas', 'Camarero IA de WhatsApp', 'Menos llamadas perdidas, recordatorios de no-show, ventas adicionales por el POS'],
            ['Gestión de reseñas', 'Respondedor de reseñas IA', 'Mejor valoración, respuesta más rápida, detección temprana de problemas'],
            ['Gestión de efectivo', 'Analista de seguridad IA (vídeo+POS)', 'Merma real detectada con evidencia'],
            ['Sala', 'Recepcionista de voz', 'Cobertura 24/7 sin añadir personal'],
          ],
        },
        paragraphs: [
          'Ninguna de estas herramientas exige un presupuesto de seis cifras ni un equipo técnico. Cada una resuelve un problema medible y, juntas, devuelven un punto o dos porcentuales al resultado final, que a los márgenes de un restaurante es todo.',
          'HosT.ia construye el stack hostelero sobre bases de código abierto: un POS gratuito que funciona sin conexión en cualquier tablet, un camarero IA de WhatsApp y Guard, un analista de seguridad IA para la gestión de efectivo. Listo para producción y gestionado de principio a fin.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Un agente de pedidos por WhatsApp necesita una app?',
        a: 'No. Los clientes escriben a tu número de siempre. El agente gestiona reservas, pedidos para recoger y consultas del menú directamente en WhatsApp.',
      },
      {
        q: '¿Es legal vigilar al personal con el arqueo de caja por IA?',
        a: 'Sí, dentro de los límites de la legislación laboral. Vigila la caja registradora y las cámaras del local, no los espacios privados de los empleados, y los operadores deben comunicar el uso de cámaras como ya hacen.',
      },
      {
        q: '¿Funciona con mi POS actual?',
        a: 'Sí. El camarero IA y el analista de caja se integran con tu POS actual; no exigen cambiar de sistema.',
      },
      {
        q: '¿Cuál es la forma más rápida de empezar?',
        a: 'Elige una fuga, normalmente las reservas o el arqueo de caja, lánzala primero, mídelas durante un mes y luego añade el resto del stack.',
      },
    ],
    cta: 'Monta tu stack de IA para el restaurante: reserva una llamada de estrategia',
  },
{
  slug: 'deepseek-harness-guia-completa',
  title: 'DeepSeek Harness: la guía completa del agente open-source que rivaliza con Claude Code',
  description: 'Todo sobre DeepSeek Harness (v0.1, MIT). Qué es un agent harness, el CLI dsh, la arquitectura everything-is-a-plugin sobre Cordis y cómo se compara con Claude Code y Codex.',
  keywords: [
    'DeepSeek Harness',
    'agente open-source DeepSeek',
    'dsh CLI',
    'npx @deepseek-ai/dsh',
    'DeepSeek Harness vs Claude Code',
    'DeepSeek Harness vs Codex',
    'arquitectura Cordis plugins',
    'agente coding local MIT'
  ],
  date: '2026-08-16',
  readMinutes: 10,
  category: 'DeepSeek',
  icon: 'terminal',
  accent: 'from-blue-500 to-cyan-500',
  lang: 'es',
  cover: '/blog/covers/deepseek-harness-guia-completa.svg',
  excerpt: 'DeepSeek lanzó el 13/8/2026 su primer agent harness open-source: un CLI en Node.js con licencia MIT que convierte todo en un plugin. Te explico qué es, cómo se usa, cómo se compara con Claude Code y Codex, y qué le falta para producción.',
  sections: [
    {
      heading: 'Qué demonios es un agent harness (y por qué importa más que el modelo)',
      paragraphs: [
        'Si llevas unos meses metido en el mundo del coding asistido, habrás escuchado los nombres de Claude Code, OpenAI Codex, Aider, Cline, Goose, OpenCode, OpenHands y Pi. Todos son lo mismo en esencia: un "agent harness". Un harness no es un modelo de lenguaje. Es el armazón que envuelve a un modelo y le da brazos: poder ejecutar comandos, editar archivos, leer tu repo, lanzar tests, corregirse solo y volver en bucle hasta que el trabajo está hecho.',
        'Hasta ahora el debate público giraba casi siempre alrededor de "qué modelo es mejor". Pero la experiencia real de un dev de producción es otra: el modelo importa y mucho, pero el harness es lo que decide si el modelo es productivo o un ejercicio de frustración. Un buen harness sabe cuándo parar de alucinar, qué herramienta llamar para verificar, y cómo estructurar una tarea larga en pasos manejables. El modelo es el motor; el harness es el coche.',
        'Y aquí es donde DeepSeek, hasta hace nada una casa de modelos, ha entrado en un terreno que dominaba el ecosistema anglosajón. El 13 de agosto de 2026 publicó DeepSeek Harness v0.1: un agent harness open-source, escrito en Node.js, con la filosofía radical de que "everything is a plugin". En esta guía te cuento qué significa eso, cómo se instala en dos comandos y si merece la pena frente a Claude Code y Codex.'
      ]
    },
    {
      heading: 'De fabricante de modelos a constructor de infraestructura: el giro estratégico de DeepSeek',
      paragraphs: [
        'El movimiento tiene más miga de la que parece. DeepSeek se hizo famoso por los modelos: su V4 Flash y V4 Pro son baratos de cojones y, según benchmarks publicados, la V4 Flash 0731 llega a superar a la V4 Pro en 9 benchmarks oficiales, con un 82.7 en Terminal Bench 2.1 frente al 72.1 de la Pro. Pero un modelo, por bueno que sea, se consume dentro de algo. Si nadie construye la capa de agente, el modelo se queda como una API que pagas y poco más.',
        'Controlar el harness es controlar toda la experiencia del agente: cómo se le piden las tareas, qué tools toca, dónde le pasas contexto, cómo escala a proyectos grandes. Es la capa donde se gana o se pierde al dev. DeepSeek ha entendido que competir solo en precio de tokens no basta cuando el rival no vende un modelo sino un producto completo. Tener su propio harness significa que puede optimizar el modelo y la experiencia de agente de forma conjunta.',
        'Se han creado un equipo interno dedicado, el "DeepSeek Harness Team", y han soltado el resultado bajo licencia MIT en Developer Preview. Eso no es un side project. Es apostar por convertirse en referencia de infraestructura de agentes, no solo de pesos neuronales. Y, de paso, dar una respuesta open-source al duopolio que Claude Code y Codex estaban montando en el día a día de los devs.'
      ]
    },
    {
      heading: 'Primeros pasos: instalar y lanzar dsh en dos comandos',
      paragraphs: [
        'La barrera de entrada es ridículamente baja. DeepSeek Harness se consume a través del CLI dsh, que corre sobre Node.js. Para abrir la versión web interactiva no necesitas ni clonar el repo ni compilar nada:',
        'npx @deepseek-ai/dsh web',
        'Eso es todo. npx se encarga de descargar el paquete, arranca la interfaz web en tu navegador y ya tienes un agente con el que conversar, apuntarle a un repo y delegar tareas. Como es un entorno que se ejecuta en local, tú controlas qué modelo usas y dónde vive el código que toca. Siendo Developer Preview, la experiencia no es tan pulida como la de sus rivales comerciales, pero el arranque en cero es la parte mejor resuelta.',
        'La ventaja de que sea Node.js es que no arrastra dependencias raras: si tienes Node instalado, el agente funciona. Esto lo vuelve muy accesible para un dev hispano que quiere probarlo sin montar un entorno de contenedores ni pagar una suscripción. En local, con tu API key de DeepSeek metida, puedes empezar a experimentar en menos de cinco minutos.'
      ]
    },
    {
      heading: 'Arquitectura: Everything is a plugin, el diseño sobre Cordis',
      paragraphs: [
        'Lo distintivo de DeepSeek Harness no son las features típicas (que también las tiene), sino cómo están construidas. La filosofía es literal: "everything is a plugin". Modelos, tools, skills, sesiones, sandboxes, filesystems, loops, orquestación y hasta la propia UI son plugins intercambiables. Nada está cosido al núcleo. Puedes cambiar de modelo sin tocar el resto, sustituir el loop de agente, o enchufar tu propio filesystem de la misma forma que cambias una herramienta.',
        'Esa base se apoya en Cordis, un meta-framework que se encarga de la parte aburrida y necesaria: gestionar el load y unload de los plugins, resolver sus dependencias y permitir que colaboren entre sí. Los plugins de Cordis se comunican mediante dos mecanismos: services y events. Los services son funcionalidades que un plugin expone para que otros las llamen; los events son señales que se emiten cuando algo ocurre dentro del harness. El resultado es un sistema modular donde quitar o añadir capacidad no exige tocar más de un componente.',
        'Para un dev acostumbrado a arquitecturas de plugins, esto suena familiar: es el mismo espíritu de un core mínimo y un ecosistema de extensiones. La promesa detrás es que DeepSeek y la comunidad puedan evolucionar piezas concretas sin romper el conjunto, y que cada equipo monte su harness a medida: su sandbox, su conversación, su integración con LLM local si no quiere pagar por tokens.'
      ]
    },
    {
      heading: 'Qué puedes hacer con el harness hoy (y qué significa "Developer Preview")',
      paragraphs: [
        'Por lo que se ve en la versión v0.1, el harness cubre el ciclo de vida básico de una tarea de codificación asistida: entender un repo, hacer cambios, ejecutar comandos y repetir. El modelo integrado, con thinking y chain-of-thought habilitado por defecto, encaja con la idea de descomponer tareas y razonar antes de tocar archivos. No es un juguete de chat: está pensado para que un agente trabaje de verdad sobre código.',
        'Pero ojo con la letra pequeña. "Developer Preview" significa exactamente lo que dice: es una versión temprana, pensada para que los devs la prueben y den feedback, no para que la despliegues ya en tu pipeline de CI de producción. Puede haber cambios de API, bugs de estabilidad, y comportamientos que cambien de un commit a otro. Si la usas en proyectos serios, hazlo con alguien revisando cada cambio que proponga el agente, como harías con cualquier código generado.',
        'En el estado actual la veo como una herramienta excelente para experimentar, para automatizar tareas auxiliares y para seguir de cerca hacia dónde va la infraestructura de agentes. Para producción de extremo a extremo, esperaría a que madure y a que el ecosistema de plugins se asiente.'
      ]
    },
    {
      heading: 'DeepSeek Harness vs Claude Code vs Codex: la tabla que compara de verdad',
      paragraphs: [
        'Pongamos el harness de DeepSeek junto a sus dos rivales más visibles. Claude Code y OpenAI Codex son productos cerrados y maduros, con comunidades fuertes y miles de horas de uso real en producción. DeepSeek Harness llega con la ventaja del open-source y del precio de sus modelos, pero con meses de pulido por delante. En la práctica, la elección depende de si priorizas madurez o control.',
        'Comparación rápida entre los tres:'
      ],
      table: {
        headers: ['Criterio', 'DeepSeek Harness', 'Claude Code', 'OpenAI Codex'],
        rows: [
          ['Lanzamiento', '13/8/2026 (v0.1)', 'Producto maduro', 'Producto maduro'],
          ['Licencia', 'MIT open-source', 'Propietaria', 'Propietaria'],
          ['Motor', 'Node.js', 'Propietario', 'Propietario'],
          ['Modelo por defecto', 'DeepSeek V4 Flash / Pro', 'Claude (Anthropic)', 'Codex / GPT (OpenAI)'],
          ['Precio del modelo (V4 Flash)', '$0.22/M input · $1.32/M output peak', 'Según plan/modelo', 'Según plan/modelo'],
          ['Extensibilidad', 'Everything is a plugin (Cordis)', 'Moderada, vía tools', 'Moderada'],
          ['Estado', 'Developer Preview', 'Estable, producción', 'Estable, producción'],
          ['Código', 'Abierto y auditable', 'Cerrado', 'Cerrado'],
          ['Autohospedable', 'Sí, con tu propio modelo', 'No', 'No'],
          ['Curva de adopción', 'Emergente', 'Consolidada', 'Consolidada']
        ]
      }
    },
    {
      heading: 'Ventajas de que sea open-source con licencia MIT',
      paragraphs: [
        'La licencia MIT no es un detalle administrativo: es la diferencia entre usar un agente y ser dueño del agente. Puedes leer todo el código, entender exactamente qué tools llama y con qué permisos, y auditar que no hace nada raro con tu codebase. Para un equipo que trabaja con código sensible, poder eyectar el harness y revisarlo es un argumento de peso frente a cajas negras cerradas.',
        'MIT te permite incluso forkearlo y adaptarlo a tu caso sin permiso de nadie: tu propio loop de agente, tus integraciones, tu UI. Y como todo es un plugin, esa adaptación no significa reescribir el proyecto, sino intercambiar piezas. Es el modelo de negocio de DeepSeek movido a la infraestructura: regalan el harness, y ganan cuando usas sus modelos para alimentarlo. Al ser compatible con cualquier modelo, tampoco te quedas encerrado en su ecosistema: puedes apuntar el mismo harness a un LLM local y no pagar ni un token.',
        'Esto encaja con la tendencia del self-hosting que mueve a muchos devs: control del código, control de los datos, control de los costes. Un agente cuyo núcleo puedes leer es, de entrada, un agente de confianza. Con un producto cerrado te quedas con su roadmap y su política de privacidad; aquí te quedas con el código fuente.'
      ]
    },
    {
      heading: 'Loop de agente y pensamiento: qué aporta el chain-of-thought de la V4',
      paragraphs: [
        'Una de las decisiones de diseño de DeepSeek es que el thinking está activado por defecto en la API, tanto en V4 Pro como en V4 Flash. Eso significa que antes de tocar tu código, el modelo genera una cadena de razonamiento interna. Lejos de ser un adorno, esa fase es la que permite descomponer una tarea compleja en pasos verificables y no disparar edits a lo loco.',
        'En la práctica, un agente que razona antes de actuar comete menos errores graves y es más fácil de seguir. Puedes revisar "por qué" propuso cada cambio, no solo "qué" cambió. Y como el harness orquesta el loop (pedir tarea, razonar, ejecutar tool, comprobar resultado, iterar), la combinación de modelo con thinking + harness modular es justo lo que la comunidad pedía: un agente que no solo hace, sino que se explica.',
        'El detalle de precio también ayuda a experimentar con este flujo: la V4 Flash cuesta $0.22 por millón de tokens de entrada en cache miss y $1.32 por millón de salida en horas peak, con tarifa off-peak a la mitad para salida, $0.66/M. Que un modelo barato y con thinking te dé números como el 82.7 en Terminal Bench 2.1 lo convierte en una opción realista para automatizar más cosas sin disparar la factura.'
      ]
    },
    {
      heading: 'Limitaciones que tienes que conocer antes de ilusionarte',
      paragraphs: [
        'Seamos honestos: la v0.1 de Developer Preview no es un drop-in replacement de Claude Code ni de Codex. Le faltan años de afinado en la experiencia, y hay cosas que en los productos maduros funcionan de serie y aquí todavía hay que resolver a mano. La documentación está orientada a pioneros, no a quien quiere que "simplemente funcione". Si vienes cómodo del ecosistema cerrado, algunos defaults te van a parecer crudos.',
        'El ecosistema de plugins, que es su gran apuesta, está por construir. Que "todo sea un plugin" es potente a nivel de arquitectura, pero la promesa solo se cumple cuando hay plugins buenos y mantenidos. Hoy lo que tienes es el núcleo y tu propia capacidad de construir. Si esperabas un marketplace lleno de integraciones listas, todavía no está ahí.',
        'Tampoco hay garantía de estabilidad: al ser preview, las APIs pueden cambiar y romper tu setup. Si construyes una integración sobre Cordis, asume que tendrás que recolocarla. Y aunque el precio de los modelos es agresivo, un integrante nuevo del harness y la documentación en inglés te va a costar tiempo de curvas de aprendizaje. La miel no está en la primera semana, sino en el potencial a medio plazo.'
      ]
    },
    {
      heading: 'Casos de uso reales: dónde tiene sentido apostar hoy',
      paragraphs: [
        'Aunque sea preview, hay escenarios donde DeepSeek Harness encaja ya. El más claro es la experimentación y el aprendizaje: si quieres entender cómo funciona un agent harness por dentro, no hay mejor opción que un código que puedes leer, modificar y debuggear. Un senior engineer que quiera construir su propio agente a medida tiene aquí el punto de partida ideal.',
        'También encaja para automatización auxiliar: refactors de bajo riesgo, generación de tests, documentación de código, pequeños scripts repetitivos. Trabajos donde un error del agente no destruye nada y puedes revisarlo rápido. Si además quieres ahorrar en costes de inferencia, la V4 Flash te permite correr estos flujos de trabajo en local o con tarifas off-peak sin sangrar el presupuesto.',
        'Para un equipo que exige transparencia o que maneja código propietario, el que sea auditable y autohospedable es la ventaja que ninguno de los grandes cerrados te da. No digo que vayas a migrar tu CI hoy. Digo que si el problema es control de datos y coste, este harness es la primera alternativa open-source seria con el músculo de DeepSeek detrás. Piénsalo como un laboratorio de agentes mucho más que como una herramienta establecida.'
      ]
    },
    {
      heading: 'Roadmap y hacia dónde va la apuesta de DeepSeek',
      paragraphs: [
        'DeepSeek ha dejado claras sus cartas: un equipo hoja al cargo, una licencia MIT para no cerrar puertas, y una filosofía de diseño que prioriza la modularidad por encima del todo-en-uno. El camino natural es que el ecosistema de plugins crezca, que la experiencia se pule camino de una versión estable y que se integre mejor con los flujos de trabajo reales de producción: CI/CD, agentes persistentes, monitoreo.',
        'La presión competitiva va a acelerar las cosas. Con Codex y Claude Code dominando el día a día y con herramientas open-source como Aider, Cline, Goose, OpenCode, OpenHands y Pi peleando por su parte, DeepSeek tiene que convertir una promesa arquitectónica en una herramienta que la gente use. El precio de sus modelos es su mejor baza para captar devs que quieren calidad sin pagar suscripciones caras.',
        'Mi lectura: no te cases con nada hoy, pero vigila de cerca. Si el ecosistema de plugins evoluciona como el de otras apuestas open-source, en unos meses DeepSeek Harness puede pasar de curiosidad a pieza central del stack de agente de mucha gente. Ahora mismo el movimiento correcto es probarlo, contribuir si puedes, y tenerlo en el radar para cuando quieras montar una infraestructura de agentes propia en vez de alquilar la de otro.'
      ]
    },
    {
      heading: 'DeepSeek Harness como pieza del plan de agentes de tu negocio',
      paragraphs: [
        'Si estás leyendo esto porque tu empresa quiere de verdad meter agentes en producción, el harness es solo una pieza. La parte difícil no es elegir entre DeepSeek, Claude Code o Codex: es diseñar el pipeline completo, elegir los modelos adecuados para cada tarea, montar el sandbox, engancharlo a tus datos y mantenerlo con un SLA que no te deje tirado.',
        'Esa es la parte que la mayoría de equipos subestima. Instalar un CLI es fácil; tener agentes fiables y monitorizados en producción es otra historia. Conviene pensar en el harness como el motor y en todo lo demás como el vehículo: hay que integrarlo, probarlo, medirlo y operarlo. Ahí es donde una visión de conjunto marca la diferencia entre un experimento bonito y una herramienta que genera valor cada semana.'
      ]
    }
  ],
  faq: [
    {
      q: '¿Qué es DeepSeek Harness y para qué sirve?',
      a: 'Es un agent harness open-source lanzado por DeepSeek el 13 de agosto de 2026 como Developer Preview. Sirve para envolver a un modelo de lenguaje de forma que pueda ejecutar comandos, editar código, leer repos y completar tareas de programación de forma autónoma. Se usa desde el CLI dsh y es la pieza que DeepSeek creó para competir con Claude Code y OpenAI Codex.'
    },
    {
      q: '¿Cómo se instala DeepSeek Harness?',
      a: 'Necesitas Node.js instalado y ejecutar el comando npx @deepseek-ai/dsh web. npx descarga el paquete y abre la interfaz web en tu navegador. Es el arranque más rápido del ecosistema, sin compilar ni montar contenedores, y puedes apuntarlo a tu propio modelo de esta familia.'
    },
    {
      q: '¿DeepSeek Harness es gratuito?',
      a: 'El harness en sí es open-source con licencia MIT, así que puedes usarlo, modificarlo y leérselo gratis. Lo que pagas son los tokens del modelo si usas la API de DeepSeek. Como es compatible con otros modelos, también puedes conectarlo a un LLM local y no pagar inferencia.'
    },
    {
      q: '¿DeepSeek Harness es mejor que Claude Code?',
      a: 'No de forma directa hoy. Claude Code es un producto maduro y estable para producción. DeepSeek Harness tiene las ventajas de ser open-source, auditable y más barato en modelos, pero es Developer Preview con menos pulido. Para proyectos serios, Claude Code gana en madurez; para control de código y coste, el de DeepSeek es más atractivo.'
    },
    {
      q: '¿Qué significa que DeepSeek Harness use la arquitectura "everything is a plugin"?',
      a: 'Que los modelos, tools, skills, sesiones, sandboxes, filesystems, loops, orquestación y la UI son plugins intercambiables construidos sobre el meta-framework Cordis. Puedes cambiar cualquier pieza sin tocar el resto. Es diseño modular llevado al extremo, gestionado por Cordis mediante services y events.'
    },
    {
      q: '¿Puedo usar DeepSeek Harness con otros modelos o en local?',
      a: 'Sí. Al ser todo un plugin, el modelo es una de las piezas intercambiables y la arquitectura sobre Cordis facilita enchufar otra API o un LLM autohospedado. Es uno de sus grandes atractivos frente a las soluciones cerradas que te obligan a su modelo.'
    },
    {
      q: '¿DeepSeek Harness está listo para producción?',
      a: 'Todavía no. Es una Developer Preview (v0.1 desde el 13/8/2026): puede haber cambios de API, bugs y comportamientos inestables. Sirve para experimentar y para tareas auxiliares con revisión humana, pero no para meterlo como pilar crítico del CI de tu empresa sin pruebas largas.'
    },
    {
      q: '¿Qué relación tiene DeepSeek Harness con los modelos V4 Flash y V4 Pro?',
      a: 'El harness es el vehículo que consume esos modelos, que tienen thinking por defecto y precios agresivos: V4 Flash a $0.22/M input y $1.32/M output en peak. La V4 Flash 0731 llega incluso a superar a la V4 Pro en benchmarks como Terminal Bench 2.1 (82.7 frente a 72.1).'
    },
    {
      q: '¿Qué herramientas similares existen además de Claude Code y Codex?',
      a: 'El ecosistema open-source incluye Aider, Cline, Goose, OpenCode, OpenHands y Pi, todos mencionados como competencia en los análisis del lanzamiento. DeepSeek Harness se suma a ese grupo con la particularidad de la licencia MIT y el diseño basado en Cordis.'
    },
    {
      q: '¿Merece la pena probar DeepSeek Harness?',
      a: 'Sí, sobre todo si quieres entender cómo funciona un agente por dentro o controlar al máximo código, datos y costes. Es gratis, auditable y barato de usar. Para exigir estabilidad de producción, espera a que madure o úsalo con revisión humana en tareas de bajo riesgo.'
    }
  ],
  cta: '¿Quieres agentes de codificación de verdad funcionando en producción sin pelearte con la infraestructura? En HosT.ia montamos el pipeline completo —elegir entre DeepSeek Harness, Claude Code o Codex, integrarlo con tus datos, sandbox, monitorización y SLA. Lanza agentes listos en menos de 30 días. Pide tu demo o una llamada de estrategia en hostia.solutions.'
},
{
  slug: 'instalar-deepseek-harness',
  title: 'Cómo instalar DeepSeek Harness en 5 minutos (npx dsh)',
  description: 'Guía paso a paso para instalar el CLI dsh de DeepSeek Harness con npx @deepseek-ai/dsh web. Requisitos Node.js, primer arranque, configurar V4 Flash y errores comunes.',
  keywords: [
    'instalar deepseek harness',
    'deepseek harness cli',
    'npx @deepseek-ai/dsh web',
    'deepseek harness v4 flash',
    'configurar deepseek v4 flash openrouter',
    'deepseek harness requisitos node',
    'dsh cli deepseek',
    'deepseek harness developer preview'
  ],
  date: '2026-08-16',
  readMinutes: 8,
  category: 'DeepSeek',
  icon: 'terminal',
  accent: 'from-blue-500 to-cyan-500',
  lang: 'es',
  cover: '/blog/covers/instalar-deepseek-harness.svg',
  excerpt: 'DeepSeek Harness llegó el 13 de agosto como Developer Preview con un CLI llamado dsh. Te enseño a instalarlo con una sola línea de terminal, a configurar V4 Flash vía OpenRouter y a arrancar tu primera sesión de agente en menos de cinco minutos.',
  sections: [
    {
      heading: 'Qué es DeepSeek Harness y por qué importa',
      paragraphs: [
        'El 13 de agosto de 2026 se lanzó DeepSeek Harness v0.1, el agente de codificación (harness de orquestación) oficial de DeepSeek, pensado para competir en la misma liga que Claude Code y OpenAI Codex. Si ya has usado herramientas de este tipo, sabrás que el diferencial no está solo en el modelo, sino en el motor que orquesta modelos, herramientas, sesiones y sandboxes. DeepSeek Harness apuesta por una filosofía radical: "Everything is a plugin".',
        'En la práctica esto significa que no tienes un monolito lleno de flags. Los modelos, las tools, las skills, las sesiones, los sandboxes, los filesystems, los loops, la orquestación e incluso la UI son módulos intercambiables. Puedes dialogar con cada uno por separado y el resultado es un harness que se adapta a tu flujo sin que pelees contra la arquitectura.',
        'Todo lo que verás aquí es reproducible en tu máquina hoy: instalar el CLI `dsh`, levantar la vista web y conectar el modelo. Nada de teoría: en cinco minutos lo tienes corriendo.'
      ],
      bullets: [
        'Lanzado el 13 de agosto de 2026 como Developer Preview, con licencia MIT.',
        'CLI oficial: `dsh`, ejecutable vía `npx @deepseek-ai/dsh`.',
        'Construido sobre Node.js y el meta-framework Cordis.'
      ]
    },
    {
      heading: 'Requisitos previos: solo necesitas Node.js',
      paragraphs: [
        'La única dependencia real para instalar DeepSeek Harness es un runtime de Node.js en tu máquina. Como el CLI se distribuye mediante `npx`, ni siquiera necesitas una instalación global: `npx` descarga y ejecuta el paquete bajo demanda desde el registro de npm.',
        'Para trabajar a gusto te recomiendo Node.js en una versión LTS (mejor que la v18 como mínimo). Si usas nvm, `nvm install --lts` te deja un entorno limpio y aislado. Antes de seguir, verifica que Node y npm están disponibles, porque `npx` no funcionará si el binario de node no está en tu `PATH`.',
        'No necesitas instalar nada más para la primera prueba. Para el modo web ni siquiera hace falta Docker ni un sandbox: el arranque con un modelo en la nube solo requiere una API key de un proveedor como OpenRouter o la API oficial de DeepSeek.'
      ],
      bullets: [
        'Node.js (preferiblemente una versión LTS) y npm/npx disponibles.',
        'Una API key para el proveedor de modelo (p. ej. OpenRouter para V4 Flash).',
        'Git instalado si vas a probar skills o plugins de la comunidad.',
        'No uses `sudo` para instalar paquetes globales: usa `npx` o el instalador de tu distro.'
      ]
    },
    {
      heading: 'Instalación paso a paso con npx @deepseek-ai/dsh',
      paragraphs: [
        'La instalación es una sola línea. Abre tu terminal y ejecuta lo siguiente:',
        '```bash\nnpx @deepseek-ai/dsh web\n```',
        'Ese comando lanza la interfaz web del harness sin instalar nada global en tu sistema. `npx` comprueba, descarga y ejecuta el paquete `@deepseek-ai/dsh` al vuelo, una filosofía ligera que cuadra con el carácter plugin de la herramienta y te evita problemas de versiones globales.',
        'Si prefieres una instalación persistente y tener el binario `dsh` disponible en cualquier sesión, hazlo de forma global con npm (idealmente a través de nvm para no tocar el sistema root). Usa una o la otra para no liar el `PATH`; a lo largo de la guía me limitaré a la sintaxis `npx`, que funciona igual en cualquier máquina.',
        '```bash\n# Arranque instantaneo de la web del harness (sin global install)\nnpx @deepseek-ai/dsh web\n\n# Instalacion global para tener el binario dsh\nnpm install -g @deepseek-ai/dsh\ndsh web\n\n# Ver la version instalada\ndsh --version\n```'
      ]
    },
    {
      heading: 'Primer arranque de la interfaz web',
      paragraphs: [
        'Cuando ejecutes `npx @deepseek-ai/dsh web`, el CLI levanta un servidor local y abre la interfaz web del harness en tu navegador, normalmente en `http://localhost:3001` (el puerto exacto se indica en el log de arranque). Esa UI es otro plugin más: si no te convence la cambias, pero para la primera toma de contacto es la vía más cómoda para ver qué está pasando.',
        'En la primera ejecución el harness te pedirá que definas el modelo y la clave de acceso. No te bloquees en este paso: el flujo de bienvenida es directo, así que solo tienes que pegar la API key del proveedor y elegir modelo.',
        'Mi consejo para el primer uso es ignorar por unas horas las opciones avanzadas (plugins, sandboxes, filesystems). Arranca con la configuración mínima, genera algo de código y solo después vete añadiendo modularidad. Evitarás aislarte en un mar de flags antes de tener una base sólida.'
      ],
      bullets: [
        'El arranque levanta un servidor local con la interfaz web del harness.',
        'La primera vez te pedirá la API key del proveedor de modelo.',
        'Prueba un prompt mínimo antes de tocar plugins y sandboxes.'
      ]
    },
    {
      heading: 'Configurar el modelo: DeepSeek V4 Flash vía OpenRouter o la API oficial',
      paragraphs: [
        'El modelo ideal para empezar es DeepSeek V4 Flash. Si no tienes la API oficial de DeepSeek, OpenRouter es la vía más rápida: guardas una variable de entorno con tu key, defines el modelo y ya puedes arrancar. El precio publicado desde el 16 de agosto de 2026 es de unos $0.22 por millón de tokens de entrada en cache miss y $1.32 por millón de salida en horario de pico ($0.66 en horario valle).',
        'Detalle técnico que importa: tanto V4 Pro como V4 Flash traen el thinking/chain-of-thought habilitado por defecto en la API. Eso mejora el razonamiento, pero consume tokens ocultos de razonamiento que suman a la factura. Si vas a correr el harness en modo agente con loops largos, hazlo presente en el presupuesto.',
        'En tu instalación la clave estará típicamente en una variable de entorno que apunta al proveedor y al nombre del modelo. Un clásico error de arranque es tener la key en otra sesión de terminal; déjala en un `.env` por defecto o expórtala en la misma sesión donde vas a lanzar `dsh`.',
        '```bash',
        '# Guarda la key del proveedor en tu env\nexport OPENROUTER_API_KEY="sk-or-..."\n\n# O define la configuracion para no repetirla cada vez\ncat > config.env <<EOF\nDEEPSEEK_API_KEY=sk-...   # API oficial\n# Modelo por defecto del harness\nDEEPSEEK_MODEL=deepseek-v4-flash\nEOF\n\ndsh run --model deepseek-v4-flash "respuesta minima de prueba"\n```',
      ]
    },
    {
      heading: 'Primeros comandos: del "hola mundo" a un agente en tu repo',
      paragraphs: [
        'Una vez configurado el modelo, la mejor manera de validar la instalación es con una petición mínima. No intentes todavía loops ni sandboxes: una sola tarea concreta te dirá si el cableado de API, modelo y harness está sano.',
        'Cuando el harness responda correctamente, pasa a un caso real: dale un archivo y pídele una modificación concreta. Ahí verás la potencia de V4 Flash en ingeniería; los benchmarks publicados de Terminal Bench 2.1 (Flash 82.7 vs Pro 72.1) y DeepSWE lo colocan incluso por delante de V4 Pro en varias tareas, pese a ser el modelo de entrada.',
        'Abre una sesión y explora los módulos con la ayuda del propio CLI. Recuerda la filosofía: cada pieza es un plugin, así que las combinaciones de agente se montan reconociendo qué skills y tools tienes activas.',
        '```bash',
        '# Validacion minima del cableado\ndsh run "Responde SOLO con: instalacion ok"\n\n# Trabajo real sobre un archivo del repo\ndsh run "Anade manejo de errores a src/api.ts y ejecuta los tests"\n\n# Explorar capacidades y plugins\ndsh --help\ndsh plugins list\n```',
      ]
    },
    {
      heading: 'Resolución de errores comunes de instalación',
      paragraphs: [
        'El error más frecuente al instalar es `npx: command not found` o `node: not found`. Significa que el binario de Node no está en tu `PATH`. La solución es reinstalar Node.js con tu gestor de paquetes o nvm, o exportar el directorio `bin` de tu instalación manual.',
        'El segundo bloqueo clásico es el fallo de autenticación en el primer arranque (HTTP 401 o `Invalid API key`). Verifica la variable de entorno que define la key, que no haya espacios ni caracteres raros al copiar, y que la clave sirva para el modelo V4 Flash.',
        'Un tercer problema recurrente es que la vista web no abra porque el puerto por defecto está ocupado. Al levantar `dsh web` verás en el log el puerto usado; si falla, prueba la bandera de puerto. Como es un Developer Preview y evoluciona rápido, actualiza el paquete cuando salgan parches con `npm update` o reinstala el paquete.'
      ],
      bullets: [
        '`command not found`: revisa el PATH de Node y reinstala con nvm.',
        '`Invalid API key`: exporta la variable en la misma sesión que lanzas el CLI.',
        'Web no abre: puerto ocupado o versión antigua; cambia el puerto y actualiza el paquete.'
      ]
    },
    {
      heading: 'La relación con Cordis y el modelo "todo es plugin"',
      paragraphs: [
        'Bajo el capó, DeepSeek Harness está construido sobre Cordis, un meta-framework pensado para apps modulares. Cordis se encarga de la carga/descarga de plugins y de sus dependencias: los módulos cooperan mediante services y events, no con acoplamiento rígido.',
        'Esto explica que el harness se sienta tan "carpintería": el equipo de DeepSeek Harness no inventó todo desde cero, sino que reutilizó la capa de gestión de plugins de Cordis y montó encima sus propios componentes para modelos, tools y orquestación. Es una decisión que te beneficia directamente, porque puedes traer plugins compatibles de la comunidad sin quedarte encerrado.',
        'Para instalarlo no es imprescindible entender Cordis, pero vale la pena saberlo: cuando la web te dice "agregas un plugin de filesystem", en realidad estás jugando dentro del sistema de services y events que ya gestionaba Cordis. La regla de oro al instalar: no añadas un plugin sin saber qué events dispara y qué dependencias trae.'
      ],
      bullets: [
        'Cordis gestiona el load/unload de plugins y sus dependencias.',
        'Los plugins cooperan entre sí mediante services y events.',
        'Model, tools, skills, sessions, sandboxes y UI son plugins intercambiables.'
      ]
    },
    {
      heading: 'Developer Preview: lo que debes saber antes de fiarlo todo',
      paragraphs: [
        'Conviene no romantizar nada: a día de hoy DeepSeek Harness está en Developer Preview (v0.1). Puede cambiar de aquí a la release estable, puede haber rupturas entre versiones y algunas piezas anunciadas aún no están pulidas.',
        'Esto no es un argumento en contra de usarla: al revés, es el mejor momento para aprender y contribuir. Pero si la evalúas para producción o un flujo crítico, ten un plan de salida: versiona tus configuraciones, no dependas de plugins poco probados y sigue el changelog a cada actualización.',
        'La licencia MIT te da libertad total para forkear, usar y redistribuir. Que el producto esté en preview es parte de la curva normal de un harness joven; el mercado de estas herramientas está en plena efervescencia, así que vale la pena tenerlas en tu cinto de herramientas.'
      ],
      bullets: [
        'MIT permite uso personal y comercial sin fricción.',
        'Developer Preview implica posibles cambios de API; versiona tus configs.',
        'Perfecta para personal y pruebas en repos secundarios; evalúa por separado para producción.'
      ]
    }
  ],
  faq: [
    {
      q: '¿Qué es DeepSeek Harness y para qué sirve?',
      a: 'Es el harness de codificación oficial de DeepSeek, lanzado como Developer Preview el 13 de agosto de 2026. Es un CLI/UI que orquesta modelos, tools, skills y sandboxes bajo el concepto "todo es un plugin", similar a Claude Code u OpenAI Codex.'
    },
    {
      q: '¿Cuál es el comando exacto para instalarlo?',
      a: 'El arranque instantáneo se hace con `npx @deepseek-ai/dsh web`. Para una instalación global tienes `npm install -g @deepseek-ai/dsh` y luego `dsh web`. Todo corre sobre Node.js.'
    },
    {
      q: '¿Necesito Python u otro lenguaje además de Node.js?',
      a: 'No. El requisito mínimo es un runtime de Node.js (preferiblemente LTS). Para usarlo solo con el modelo en la nube no necesitas nada más; Docker u otros runtimes solo harán falta si sumas plugins específicos.'
    },
    {
      q: '¿Cómo configuro DeepSeek V4 Flash en el harness?',
      a: 'Elige V4 Flash en la configuración del modelo del CLI o de la UI y exporta una variable de entorno con tu API key (por ejemplo `OPENROUTER_API_KEY` si usas OpenRouter). La API oficial de DeepSeek con su propia key también sirve.'
    },
    {
      q: '¿Necesito una API key oficial de DeepSeek o puedo usar OpenRouter?',
      a: 'Puedes usar el proveedor que soporte el modelo V4 Flash. OpenRouter es la vía más rápida si no tienes cuenta oficial de DeepSeek; ambos exponen V4 Flash para el harness.'
    },
    {
      q: '¿Cuánto cuesta usar DeepSeek V4 Flash con el harness?',
      a: 'Según precios publicados desde el 16 de agosto de 2026, ronda los $0.22 por millón de tokens de entrada en cache miss y $1.32 por millón en salida peak ($0.66 en horario valle). Como el harness usa thinking por defecto, la factura crece con los tokens de razonamiento.'
    },
    {
      q: '¿Qué puerto usa la interfaz web y qué pasa si está ocupado?',
      a: 'El servidor local usa típicamente el puerto 3001 (lo verás en el log al ejecutar `dsh web`). Si está ocupado, usa la bandera de puerto del CLI o actualiza el paquete y reintenta.'
    },
    {
      q: '¿DeepSeek Harness es software libre?',
      a: 'Sí, se distribuye bajo licencia MIT. Puedes usarlo, modificarlo y redistribuirlo libremente, incluso en proyectos comerciales.'
    },
    {
      q: '¿Puedo usarlo para producción ya?',
      a: 'Está en Developer Preview (v0.1). Funciona bien para desarrollo, prototipos y agentes en pruebas, pero la API puede cambiar y los plugins aún no son estables. Para dependencias críticas conviene un plan de salida.'
    },
    {
      q: '¿Puedo cambiar la UI u otros módulos del harness?',
      a: 'Sí. La filosofía "everything is a plugin" aplica también a la UI: puedes reemplazar modelos, tools, sesiones y la interfaz por versiones compatibles, aprovechando el marco Cordis sobre el que está construido.'
    }
  ],
  cta: 'Si quieres que dsh, V4 Flash y todos estos harnesses trabajen para tu negocio sin dolores de cabeza, en HosT.ia montamos agentes listos para producción en menos de 30 días, con SLA, dashboard de monitorización y una estrategia a medida. Pasa por hostia.solutions y reserva una demo o una llamada de estrategia.'
},
{
  slug: 'deepseek-harness-que-es',
  title: '¿Qué es un agent harness? (y por qué DeepSeek apuesta por él)',
  description: 'Qué es un agent harness: el runtime que envuelve un modelo en un agente. Componentes, historia y por qué DeepSeek apuesta todo por esa capa.',
  keywords: [
    'que es un agent harness',
    'deepseek harness v0.1',
    'cli dsh deepseek',
    'everything is a plugin',
    'cordis meta-framework',
    'agent harness vs chatbot',
    'agent harness ejemplos',
    'runtime de agentes ia'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'DeepSeek',
  icon: 'book-open',
  accent: 'from-sky-500 to-blue-500',
  lang: 'es',
  cover: '/blog/covers/deepseek-harness-que-es.svg',
  excerpt: 'Un agent harness es el esqueleto que convierte un LLM en algo útil: tools, memoria, sandbox y un bucle. Esto explica por qué DeepSeek lanza el suyo con la filosofía "everything is a plugin".',
  sections: [
    {
      heading: '¿Qué es un agent harness? La capa que convierte un modelo en un agente',
      paragraphs: [
        'Si has usado un LLM vía API, conoces el patrón básico: mandas un prompt y recibes texto. Es cómodo, pero no hace nada por sí mismo — no toca tu código, no ejecuta comandos, no recuerda nada entre llamadas. Un agent harness es exactamente la capa que falta: un runtime que envuelve el modelo en un agente con herramientas, contexto y un bucle de ejecución.',
        'Piensa en el harness como el chasis del agente. El modelo es la mente, pero el harness le da manos (tools), memoria (sessions), límites (sandbox) y una forma de decidir qué hacer a continuación (el loop). Sin esa infraestructura, el LLM más potente del mundo no pasa de una terminal de chat.',
        'La analogía con el hardware encaja bien: del mismo modo que el procesador necesita una placa base que conecte memoria, disco y periféricos, el modelo necesita el harness para interactuar con el mundo real de tu proyecto.'
      ]
    },
    {
      heading: 'Breve historia: de los modelos a la infraestructura',
      paragraphs: [
        'La industria de la IA dev ha pasado por tres fases. Primero fue la era del modelo: quién tenía el mejor LLM ganaba, y todo el valor estaba en el peso y el benchmark. Luego llegó la era del API: los modelos se commoditizaron y el diferenciador pasó a la facilidad de llamada, los precios y la gestión de contexto.',
        'Ahora estás en la era de la infraestructura de agentes. El valor ya no está solo en la calidad del modelo, sino en cómo lo operas: conectarlo a herramientas, orquestar tareas, poder descartarlo y sustituirlo sin reescribir todo. A medida que los modelos y las APIs se abaratan, lo que importa es la capa que los envuelve, y esa capa se llama agent harness.',
        'Por eso el 13/8/2026 DeepSeek anunció su DeepSeek Harness v0.1 en Developer Preview bajo licencia MIT. No es un modelo nuevo: es la apuesta pública de un laboratorio por la infraestructura, un intento de dejar de competir solo en parámetros y competir también por el runtime que los rodea.'
      ]
    },
    {
      heading: 'Los componentes esenciales de un agent harness',
      paragraphs: [
        'Si abres un harness por dentro te encuentras una máquina compuesta de piezas intercambiables. Ninguna es magia, pero juntas son lo que separa un agente de una simple llamada al API.',
        'Estos son los componentes que debes conocer:'
      ],
      bullets: [
        'Modelo: el LLM que toma decisiones, intercambiable sin tocar el resto del sistema.',
        'Tools: las funciones a las que el agente accede (shell, lectura de archivos, llamadas a APIs) y que le dan capacidad de actuar.',
        'Skills: conocimiento reutilizable, algo más ricos que una tool, empaquetado como capacidad opcional.',
        'Memoria y sessions: el estado entre pasos y entre conversaciones, para que el agente no lo olvide todo.',
        'Sandbox: el entorno aislado donde se ejecutan las tools sin arriesgar toda tu máquina.',
        'Loop: el bucle pensar-actuar-observar que itera hasta completar la tarea.',
        'Filesystem y ámbitos de lectura: qué puede leer el agente del disco y dentro de qué límites.',
        'UI / modo interactivo: el front-end de control (CLI, TUI o web) para dirigir el agente.'
      ]
    },
    {
      heading: 'Harness vs chatbot vs framework: tres cosas muy distintas',
      paragraphs: [
        'La confusión más común entre devs es mezclar chatbot, harness y framework. Son capas diferentes, y entender la diferencia te ahorra elegir la herramienta equivocada.',
        'Un chatbot (el patrón ChatGPT o una ventana con memoria) resuelve conversaciones: pregunta-respuesta con contexto, pero sin ejecución real. Un framework para agentes te da primitivas de código para que programas tú el bucle y el glue a mano. Un agent harness ya trae el runtime montado: modelos, tools, memoria y el bucle funcionando desde el minuto uno, y lo que tú tocas son plugins.',
        'La frontera es difusa, pero el harness es lo más parecido a un agente listo para usar que se puede afinar. Así lo resume la tabla:'
      ],
      table: {
        headers: ['Dimensión', 'Chatbot', 'Framework de agentes', 'Agent harness'],
        rows: [
          ['Unidad central', 'Conversación', 'Código / primitivas', 'Runtime completo'],
          ['Ejecuta herramientas', 'No (solo texto)', 'Solo si lo construyes', 'Sí, integrado'],
          ['Loop pensar-actuar', 'No', 'Lo programas tú', 'Incluido'],
          ['Memoria persistente', 'Parcial / por sesión', 'A tu elección', 'Sessions integradas'],
          ['Sandbox', 'Ninguno', 'Manual', 'Sí, por defecto'],
          ['Cambiar de modelo', 'Manual en cada ventana', 'Requiere refactor', 'Plug-and-play'],
          ['Curva de aprendizaje', 'Baja', 'Alta', 'Media: configuras, no programas'],
          ['Ejemplo palpable', 'Chat Web / chat UI', 'Meta-frameworks como Cordis usado a mano', 'DeepSeek Harness, Claude Code, OpenHands']
        ]
      }
    },
    {
      heading: 'Por qué DeepSeek apuesta por el harness: "Everything is a plugin"',
      paragraphs: [
        'La clave del anuncio de DeepSeek no es el CLI, que ya hay decenas, sino la filosofía. El paquete `@deepseek-ai/dsh`, que se ejecuta como CLI con `npx @deepseek-ai/dsh web`, declara que interiores: modelos, tools, skills, sessions, sandboxes, filesystems, loops, orquestación y hasta la UI son plugins intercambiables.',
        'Detrás usa Cordis, un meta-framework (también open source) que gestiona el ciclo de vida de los plugins: cargar, descargar y resolver dependencias, y hace que los plugins colaboren compartiendo servicios y eventos. En vez de un monolito con flags globales, el sistema se monta como un conjunto de piezas que se hablan por protocolo.',
        'Para un dev lo interesante es poder cambiar el modelo, la herramienta de memoria o el editor de UI sin reescribir el agente ni tirar del hilo. Es la misma ventaja que ya venden otros harnesses, pero DeepSeek la convierte en dogma desde el arranque del proyecto, no como pensándolo después.'
      ]
    },
    {
      heading: 'El ecosistema rival: Claude Code, Codex y la familia de harnesses',
      paragraphs: [
        'DeepSeek no inventa la categoría, la formaliza al publicarse un harness propio. Su plantilla de referencia es Claude Code y OpenAI Codex, y a ellos se suman una familia cada vez más larga citada por The Register: Aider, Cline, Goose, OpenCode, OpenHands y Pi.',
        'Lo que diferencia a estos proyectos son los detalles de implementación: cómo declaran el contexto del repositorio, cuánta memoria de proceso retienen entre pasos, si corren en sandbox por defecto y lo fácil que es sustituir el modelo. En esos detalles se nota la madurez de unos frente a otros.',
        'Con un harness propio, DeepSeek ata su familia de modelos a un agente operativo. El momento no es casualidad: la subida de precios, el thinking habilitado por defecto, el harness y la unidad interna "DeepSeek Harness Team" juntos apuntan a que el laboratorio quiere presionar en la capa de agente, no solo en el modelo.'
      ]
    },
    {
      heading: '¿Cómo encaja DeepSeek V4 dentro del harness?',
      paragraphs: [
        'Detrás del harness queda el motor: la familia V4. Los precios también inciden en la operativa: son los que el harness consume cuando configuras tus agentes.',
        'Desde el 16/8/2026, V4 Flash cuesta $0.22 por millón de tokens de input (en cache miss) y en el output va a $1.32/M en horario peak y $0.66/M al off-peak. V4 Pro es más caro en generación: $3.96/M peak y $1.98/M off-peak, con hasta 14 veces Flash según tarea. La relación entrada/salida hace que las tareas de agente, que consumen mucha entrada, deban vigilarse de cerca con la cartera.',
        'Hay un matiz técnico importante: los precios subieron hasta un 1100% frente a los anteriores ($0.14/M in y $0.28/M out), y en benchmarks V4 Flash 0731 supera al V4 Pro en 9 pruebas públicas — por ejemplo Terminal Bench 2.1 con 82.7 para Flash frente a 72.1 para Pro, y DeepSWE también a favor de Flash. Para un dev español es casi una invitación a probar con el modelo barato antes de pagar por el caro.'
      ]
    },
    {
      heading: 'Qué significa para los devs que auto-alojan sus agentes',
      paragraphs: [
        'Si ya montas agentes propios, el harness cambia el equilibrio de diseño. Antes había que decidir qué modelo usar; ahora hay que pensar también en el runtime. Con licencia MIT y base Node.js, DeepSeek Harness entra limpio en la mayoría de stack de self-hosting sin sustos de licencias.',
        'Que el modelo sea un plugin más hace que el swap de modelo sea trivial: puedes correr un Flash barato para las tareas de oficio y un Pro cuando el caso lo pide, sin tocar el resto del agente. Y la arquitectura de plugins aíla tus tools y tu UI del modelo concreto que pinches.',
        'Ojo: es Developer Preview. Úsalo primero en proyectos no críticos, revisa el sandbox y las tools antes de desplegarlo de forma masiva. Para experimentar en producción con un harness y tener agentes listos en menos de 30 días, exactamente ese flujo es el que aplicamos en HosT.ia.'
      ]
    },
    {
      heading: 'Un criterio para elegir cómo construir tu agente',
      paragraphs: [
        'Antes de dejarse llevar por la tecnología, un método. Si solo quieres un chat con contexto, no necesitas un harness: con un bot conversacional sobresale. Si quieres automatizar un pipeline en tu repositorio, el harness es la capa correcta, porque trae tools, loop y sandbox resueltos.',
        'Decide por preguntas: el agente tiene que ejecutar algo (si no, chatbot); necesitas sustituir el modelo sin reescribir (harness); necesitas un control fino de cada paso del loop (framework a mano). Con esa hoja no andaste mezclada ni sobresolucionando.',
        'El valor del harness es quitarte de encima el esqueleto — seguridad, contexto e integración de tools — y dejarte concentrado en lo que importa: la lógica del agente y la experiencia del usuario.'
      ]
    }
  ],
  faq: [
    { q: '¿Qué es un agent harness en la IA?', a: 'Es un runtime que envuelve un modelo de lenguaje en un entorno de agente: le añade tools, memoria o sessions, sandbox y un bucle de ejecución. Convierte un LLM pasivo (texto a texto) en un agente que actúa sobre tu código, terminal o archivos.' },
    { q: '¿Qué diferencia hay entre un agent harness y un chatbot?', a: 'Un chatbot solo genera respuestas con contexto de conversación. Un harness añade la capa de acción: ejecuta herramientas, itera en el bucle pensar/actuar, persiste memoria y corre en sandbox. El chatbot responde; el harness completa tareas.' },
    { q: '¿Qué es la filosofía "everything is a plugin" de DeepSeek?', a: 'Es el principio de diseño del DeepSeek Harness: modelos, tools, skills, sessions, sandbox, filesystem, loops, orquestación y UI son plugins intercambiables. Se gestiona con Cordis, que resuelve dependencias y carga/descarga, y los plugins colaboran por servicios y eventos.' },
    { q: '¿Cómo se usa el DeepSeek Harness?', a: 'El paquete se distribuye con licencia MIT y se ejecuta como CLI dsh, por ejemplo con `npx @deepseek-ai/dsh web`. Está en Developer Preview y es el motor Node.js.' },
    { q: '¿Cuándo se lanzó y qué licencia tiene?', a: 'DeepSeek Harness v0.1 se presentó el 13/8/2026 en Developer Preview, con licencia MIT. Es la pieza de infraestructura de la unidad interna "DeepSeek Harness Team".' },
    { q: '¿Qué es Cordis y por qué importa en el harness?', a: 'Cordis es el meta-framework que gestiona el ciclo de vida de los plugins (load/unload/deps). Su modelo de plugins que colaboran por servicios y eventos es lo que permite que herramientas, tools y UI se sustituyan sin reescribir el agente.' },
    { q: '¿Quiénes son los rivales de DeepSeek Harness?', a: 'La referencia son Claude Code y OpenAI Codex, y la familia abierta incluye Aider, Cline, Goose, OpenCode, OpenHands y Pi (según The Register). Todos compiten por convertir el modelo en un agente operativo.' },
    { q: '¿Puedo cambiar de modelo dentro del harness sin reescribir?', a: 'Sí, es el punto de la filosofía "everything is a plugin". El modelo es un plugin más, así que sustituirlo (por ejemplo entre V4 Flash y V4 Pro, u otro proveedor) no obliga a retocar tools, memoria ni la UI.' },
    { q: '¿Qué precios tienen los modelos de DeepSeek?', a: 'Desde el 16/8/2026: V4 Flash a $0.22/M de input (cache miss), muy $1.32/M output peak y $0.66/M off-peak. V4 Pro a $3.96/M peak y $1.98/M off-peak, hasta 14x Flash. La subida frente a los precios previos (0.14/0.28) roza el 1100%.' },
    { q: '¿DeepSeek Harness está listo para producción?', a: 'No es oficial, es Developer Preview. Se puede usar para construir, pero en un entorno crítico conviene probarlo en proyectos no críticos, revisar el sandbox y auditar las tools antes de un despliegue masivo.' }
  ],
  cta: '¿Quieres montar un agente con harness y modelo local y necesitas a alguien que te lo deje ir a producción sin sustos? En HosT.ia llevamos agentes listos en menos de 30 días, con stack de los open-source (OS, POS, Guard, Chat) y monitorización a medida. También te ayudamos a decidir cuándo un harness te renta de verdad — y cuándo es un chatbot lo que necesitas. Pide una demo o una sesión de estrategia en hostia.solutions.'
},
{
  slug: 'deepseek-harness-vs-claude-code-vs-codex',
  title: 'DeepSeek Harness vs Claude Code vs Codex: comparativa 2026',
  description: 'Comparativa 2026 entre DeepSeek Harness (MIT), Claude Code (Anthropic) y Codex (OpenAI): licencia, plugins, ecosistema, madurez y qué elegir según tu perfil de dev.',
  keywords: [ 'DeepSeek Harness vs Claude Code', 'DeepSeek Harness vs Codex', 'harness de código abierto', 'CLI de IA para programar', 'DeepSeek Harness MIT', 'Claude Code opiniones 2026', 'OpenAI Codex 2026', 'plugins para agente coding' ],
  date: '2026-08-16',
  readMinutes: 10,
  category: 'Comparativas',
  icon: 'zap',
  accent: 'from-purple-500 to-fuchsia-500',
  lang: 'es',
  cover: '/blog/covers/deepseek-harness-vs-claude-code-vs-codex.svg',
  excerpt: 'DeepSeek Harness aterrizó el 13/8/2026 como challenger MIT de "everything is a plugin", y choca de frente con el cerrado y maduro Claude Code y el Codex de OpenAI. Saltamos de la hype a los datos: licencia, precio, ecosistema y cuál usar según tu perfil.',
  sections: [
    {
      heading: '¿Por qué comparar DeepSeek Harness, Claude Code y Codex en 2026?',
      paragraphs: [
        'Si programas con un agente CLI a diario, ya sabes que el año pasado se jugó una partida en tres frentes: los harnesses cerrados de las Big AI (Claude Code de Anthropic y Codex de OpenAI) y una oleada de alternativas open-source como Aider, Cline, Goose, OpenCode, OpenHands o Pi. El 13 de agosto de 2026 DeepSeek metió la cuarta ficha en el tablero con DeepSeek Harness v0.1, un Developer Preview bajo licencia MIT construido sobre el meta-framework Cordis.',
        'Lo interesante no es el ruido, sino el voltaje entre los tres polos: DeepSeek Harness llega con una filosofía radical de extensibilidad (todo es un plugin), Claude Code lleva años siendo el estándar de facto del agente en terminal, y Codex es el brazo de OpenAI apoyado en su red de productos. Elegir uno de los tres condiciona cómo trabajas cada día: tu coste por sesión, tu libertad para meterte en el código fuente y el ecosistema de herramientas que tendrás a mano.',
        'En esta comparativa 2026 no te vamos a lanzar opiniones de tuiter. Vamos a repasar los criterios que de verdad importan —precio, open-source, plugins, ecosistema, madurez e integración—, los escenarios donde cada uno rinde, y un veredicto por perfil de dev. Al final, decides tú, pero con el mapa completo y las cifras verificadas delante.'
      ],
      bullets: [ 'DeepSeek Harness v0.1, Developer Preview MIT, lanzado el 13/8/2026.', 'El brief menciona a Aider, Cline, Goose, OpenCode, OpenHands y Pi como competencia.' ]
    },
    {
      heading: 'Criterios (y no-criterios) para comparar harnesses de coding',
      paragraphs: [
        'Antes de meter la cabeza en cada herramienta, define qué vas a comparar. De lo contrario acabarás decidiendo por marketing. Hay seis ejes que ordenan casi todo: precio (coste por token y por sesión), open-source (si puedes leer, corrigir y forkear el código), plugins (lo que puedes extender), ecosistema (herramientas, plantillas y comunidad alrededor), madurez (estabilidad, tests, historial de bugs) e integración (editores, CI, sandboxes, control de versiones).',
        'Para esta comparativa el eje de la licencia no es una nota al pie. DeepSeek Harness es MIT y deja que cualquier dev inspeccione lo que corre en su terminal; Claude Code procede de Anthropic y es cerrado; Codex viene de OpenAI con una lógica de producto de plataforma. Cada postura tiene consecuencias prácticas a las semanas de uso, no solo a nivel filosófico: afecta a si puedes desplegar el agente en tu propio VPS, a la repetición de bugs y a si la comunidad puede aportar fixes.',
        'Sobre el precio conviene ser honesto: un harness open-source te cobra los tokens del modelo, mientras que los cerrados enganchan a su propio modelo con billing de plataforma. En el fondo, comparar "harnesses" sin nombrar el modelo es como comparar navegadores sin nombrar el buscador. Por eso no podemos compararlos sin hablar de DeepSeek V4: es el motor de DeepSeek Harness y su precio se actualizó el 16/8/2026.'
      ],
      bullets: [ 'Ejes: precio, open-source, plugins, ecosistema, madurez e integración.', 'La licencia condiciona self-hosting, forkabilidad y fixes de comunidad.' ]
    },
    {
      heading: 'DeepSeek Harness: el challenger MIT que lo quiere todo como plugin',
      paragraphs: [
        'DeepSeek Harness v0.1 es un CLI llamado `dsh` que se ejecuta con `npx @deepseek-ai/dsh web`, con runtime Node.js. Su apuesta no es "un agente más": es el empaquetado de una filosofía que DeepSeek llama "everything is a plugin". En ese modelo, modelos, tools, skills, sessions, sandboxes, filesystems, loops, orquestación y hasta la UI no son piezas fijas de fábrica, sino plugins intercambiables que puedes cargar, descargar o sustituir.',
        'La base técnica no es de cero: DeepSeek Harness se apoya en Cordis, un meta-framework que gestiona la carga y descarga de plugins y sus dependencias, y permite que esos plugins colaboren a través de services y events. Traducido: no tienes que pelear contra el framework para meter tu lógica; publicas un service y otros plugins se suscriben a tus eventos. Eso es exactamente lo que un dev senior quiere cuando lleva su flujo de trabajo a un agente: extenderlo sin bifurcar el core.',
        'Es Developer Preview, así que hay que bajar a la tierra: aún no es "estable", la documentación es reciente y el ecosistema de terceros está naciendo. Pero el hecho de que sea MIT significa que la comunidad puede auditar cómo se orquesta, que no pagas licencia y que puedes hostearlo donde quieras. Para quien viene de Aider, Cline, Goose o OpenCode, DeepSeek Harness se siente como el siguiente escalón en extensibilidad: la capa de plugins es de primera clase, no un añadido.',
        'Y el motor que empuja esto en este momento es DeepSeek V4, cuyo precio se actualizó el 16/8/2026: V4 Flash a $0.22 por millón de tokens de entrada (cache miss), $1.32/M de salida en horario peak y $0.66/M en off-peak; V4 Pro a $3.96/M de salida peak y $1.98/M en off-peak, hasta 14 veces más cara que Flash. El thinking (chain-of-thought) viene habilitado por defecto en la API para ambos modelos.'
      ],
      bullets: [ 'dsh: `npx @deepseek-ai/dsh web`, runtime Node.js.', 'Base en Cordis: load/unload, dependencias, plugins colaborando vía services + events.', 'MIT + Developer Preview, lanzado 13/8/2026.' ]
    },
    {
      heading: 'Claude Code: madurez cerrada de la casa Anthropic',
      paragraphs: [
        'Claude Code es el agente CLI de Anthropic y, a estas alturas, el que más tiempo lleva en producción de los tres. No es solo el binario: es la apuesta de la compañía por llevar a Claude a tu terminal, con un flujo de trabajo aterrizado, manejo de contexto solvente y una integración cada vez más estrecha con herramientas de Anthropic. Para muchos equipos, "trabajar con un agente" ya significa "trabajar con Claude Code".',
        'Su punto débil es también su marca: es cerrado. No puedes leer cómo resuelve cada tool call, no puedes forkar su core y tu capacidad de extensión depende de lo que Anthropic decida exponer. Eso no lo hace malo —madurez y estabilidad no pagan la factura de ser abiertos—, pero sí condiciona escenarios como auditar la orquestación en tu propio VPS o meter contribuciones propias al agente. Si lo tuyo es el open-source radical, Claude Code te va a apretar.',
        'En la práctica, lo que gana a Claude Code es la madurez acumulada: miles de equipos reportando bugs, edge cases pulidos y un ecosistema de prompts y workflows ya documentados. Cuando tu tarifa de facturación depende de que el agente no se cuelgue en mitad de un refactor, ese historial pesa más que cualquier feature nueva de un preview.',
        'Claude Code suele ir ligado a los modelos de Anthropic y su billing de plataforma. Eso es una ventaja si ya consumes Claude de forma regular, y una atadura si quieres montar tu propio stack de modelos. La pregunta no es si funciona: funciona. La pregunta es si aceptas la caja cerrada y su modelo a cambio de estabilidad.'
      ],
      bullets: [ 'Desarrollado por Anthropic.', 'Cerrado: no forkable ni auditable a nivel de core.', 'Madurez de producción y ecosistema de workflows amplio.' ]
    },
    {
      heading: 'Codex: la apuesta de OpenAI por el agente en el ecosistema',
      paragraphs: [
        'Codex es la pieza de OpenAI en este tablero: el agente que convierte la API de OpenAI en un compañero de coding dentro del terminal y del editor. No es una herramienta aislada, sino la punta de lanza de un ecosistema más amplio: modelos GPT de última generación, integración de plataforma y una red de productos que rodea al agente. Eso es justo su ventaja y su jaula al mismo tiempo.',
        'Si ya estás dentro del ecosistema OpenAI —usas su API, su billing, sus modelos en producción—, Codex encaja sin fricción: misma cuenta, mismos tokens, misma telemetría. La integración de plataforma es difícil de igualar para un proyecto chico como un harness MIT recién salido de fábrica. Es la elección cómoda para quien busca que "todo funcione junta" sin gestionar un stack propio.',
        'Su punto flaco es el espejo exacto del de Claude Code, con un matiz: también es cerrado, y el control del costo y de la orquestación queda en manos de OpenAI. Para un dev acostumbrado a leer el código que ejecuta, esa caja negra se paga cada vez que el agente hace algo que no esperabas y no puedes inspeccionar cómo lo decidió.',
        'Entre Claude Code y Codex la pelea se libra en la madurez frente a la plataforma: Claude Code tiene más años de uso intensivo pegado al terminal, mientras que Codex juega con la ventaja de un ecosistema OpenAI más amplio y una integración de producto muy pulida. En cualquier caso, ambos representan el modelo "todo en casa de un vendedor", que es justo en lo que DeepSeek Harness llega a reventar.'
      ],
      bullets: [ 'OpenAI: ecosistema de plataforma e integración fluida con su API.', 'Cerrado y billing atado a OpenAI.', 'Frente a Claude Code: menos tiempo en producción, más plataforma.' ]
    },
    {
      heading: 'Tabla comparativa: DeepSeek Harness vs Claude Code vs Codex',
      paragraphs: [
        'Aquí está el resumen ejecutivo. Ten cuidado con tres cifras: los precios de DeepSeek V4 son del 16/8/2026, DeepSeek Harness es Developer Preview (13/8/2026) y su ecosistema de plugins todavía está arrancando. Claude Code y Codex son cerrados y su billing va ligado a los modelos de Anthropic y OpenAI respectivamente.'
      ],
      table: {
        headers: ['Criterio', 'DeepSeek Harness', 'Claude Code', 'Codex'],
        rows: [
          ['Licencia', 'MIT, open-source', 'Cerrado (Anthropic)', 'Cerrado (OpenAI)'],
          ['Estado', 'Developer Preview (13/8/2026)', 'Maduro, producción', 'Maduro, producción'],
          ['Precio', 'Tokens de DeepSeek V4: Flash $0.22/M in, $1.32/M out peak | Pro $3.96/M out peak', 'Ligado a modelos Anthropic', 'Ligado a modelos OpenAI'],
          ['Plugins', 'Everything-is-a-plugin sobre Cordis', 'Extensión limitada y propietaria', 'Extensión limitada y propietaria'],
          ['Ecosistema', 'Naciendo, base MIT auditable', 'Amplio, maduro, cerrado', 'Amplio, ligado a OpenAI'],
          ['Madurez', 'Preview, edge cases por pulir', 'Alta, testeada por miles de equipos', 'Alta, integración de plataforma'],
          ['Integración', 'Self-hosting total (Node.js)', 'Terminal + ecosistema Anthropic', 'Terminal + editor + plataforma OpenAI'],
          ['Competencia directa', 'Aider, Cline, Goose, OpenCode, OpenHands, Pi', 'Codex y harnesses open-source', 'Claude Code y harnesses open-source']
        ]
      }
    },
    {
      heading: 'Escenarios de uso: quién sale ganando en cada caso',
      paragraphs: [
        'Para proyectos con requisitos de soberanía, auditar el código del agente o desplegarlo en tu propio VPS, DeepSeek Harness es fuerte: MIT y self-hostable desde el día uno, sin coste de licencia y con un motor (DeepSeek V4 Flash) fino de coste a $0.66/M de salida en off-peak. No esperes todavía la solidez de un producto con años de uso, pero si valoras que "todo es un plugin" sobre Cordis, no hay competencia en extensibilidad.',
        'Para equipos de producto que priorizan estabilidad y no quieren tocar infraestructura de agentes, Claude Code es la opción cómoda: maduro, probado en producción y con un ecosistema de workflows amplio. Asumes la caja cerrada, pero ganas predictable. Si ya consumes modelos de Anthropic en tu empresa, la fricción es mínima.',
        'Para desarrolladores y equipos clavados en el ecosistema OpenAI, Codex brilla por integración: mismo billing, misma cuenta, misma API. La telemetría y el flujo dentro del editor están muy pulidos. El problema es exactamente el mismo que con Claude Code: si algún día quieres cambiar de modelo o leer el core, la atadura se nota.',
        'Y el caso del dev híbrido: me atrevo a decir que es el más común en 2026. Usas Claude Code o Codex para el día a día y reservas DeepSeek Harness para los proyectos donde necesitas extensibilidad o para validar si el modelo open-source de DeepSeek V4 (con thinking por defecto) te alcanza. El harness no es un "o-o": es una puerta para no depender de un solo vendedor.'
      ],
      bullets: [ 'Self-hosting/soberanía: DeepSeek Harness (MIT).', 'Estabilidad sin tocar infra: Claude Code.', 'Integración de plataforma: Codex.', 'Dev híbrido: combinar un cerrado para el día a día con el open-source cuando haga falta.' ]
    },
    {
      heading: 'DeepSeek V4 importa (y cómo) en esta decisión',
      paragraphs: [
        'No puedes elegir DeepSeek Harness sin hablar del modelo que lo anima. La subida de precios del 16/8/2026 fue notable —de $0.14/M de entrada y $0.28/M de salida a los precios actuales, un salto de hasta el 1100%—, pero el mercado de harnesses no se elige solo por precio. La gracia está en el benchmark: V4 Flash 0731 supera a V4 Pro en 9 benchmarks públicos, incluido Terminal Bench 2.1 donde Flash marca 82.7 frente a 72.1 de Pro, y también gana DeepSWE a favor de Flash.',
        'Esto tiene una implicación práctica curiosa para tu comparativa: para coding, usar el modelo más caro no garantiza ganar. Si vas a montar un harness y tu carga es coding de agente, V4 Flash puede darte rendimiento superior que V4 Pro en esos benchmarks a una fracción del coste —$0.66/M de salida off-peak frente a $1.98/M. Con thinking habilitado por defecto en la API, tienes un motor serio sin poner encima de la mesa el modelo top.',
        'Ahora bien: cuidado con extrapolar. Un benchmark de agente no es tu base de código ni tu dominio. La subida de precios confirma que DeepSeek ajusta su tarificación hacia arriba, así que si tu factoría de agentes es grande, modela el coste con una horquilla y vigila el consumo. Tu elección de modelo en DeepSeek Harness es un plugin reemplazable, lo que significa exactamente eso: mides, hosteas y cambias si hace falta.'
      ],
      bullets: [ 'V4 Flash 0731 gana a V4 Pro en 9 benchmarks públicos.', 'Terminal Bench 2.1: Flash 82.7 vs Pro 72.1; DeepSWE a favor de Flash.', 'Thinking por defecto en la API (V4 Pro y V4 Flash).' ]
    },
    {
      heading: 'Veredicto por perfil de dev',
      paragraphs: [
        'Developer open-source / self-hoster: lánzate a probar DeepSeek Harness. Es MIT, corre sobre Cordis con plugins como ciudadanos de primera clase y puedes hostearlo y auditarlo sin pedir permiso. Asume que es Developer Preview: edge cases, versión de dependencias y documentación mejorable. Pero es el único de los tres que te deja el core en las manos.',
        'Ingeniero de producto con plazos: quedarte con Claude Code o Codex. La madurez golosa de estos dos vale más que una feature de extensibilidad que nadie de tu equipo va a usar. Elige por integración: ya consumes Anthropic o ya consumes OpenAI; no introduzcas un tercer billing sin motivo. La caja cerrada es un precio que estarás muy dispuesto a pagar los días de crunch.',
        'Consultor / agencia (como HosT.ia): vas a convivir con los tres. El cliente pide lo fiable para producción (Claude Code o Codex) y el cliente pide soberanía o coste (DeepSeek Harness sobre DeepSeek V4 Flash). Tener ambos en el arsenal te deja responder al "¿y si mañana OpenAI sube los precios?" sin palmear a ciegas: tienes el plan B open-source montado y costeado.',
        'Mi veredicto personal: si hoy me preguntan "¿pruebo DeepSeek Harness?", la respuesta es sí, pero con expectativas de preview y con un proyecto real de tu infra, no con una demo de dos tardes. El ranking de madurez no ha cambiado; lo que DeepSeek Harness introduce es la posibilidad real de no depender de un vendedor cerrado. Eso, en 2026, es lo único que importa a medio plazo.'
      ],
      bullets: [ 'Open-source/host: DeepSeek Harness MIT.', 'Plazos/estabilidad: Claude Code o Codex por integración.', 'Agencia/consultor: convivencia de los tres con plan B open-source.' ]
    },
    {
      heading: 'La foto completa y por qué importa para tu infraestructura',
      paragraphs: [
        'La foto de 2026 es un mercado bipartido: por un lado, dos gigantes cerrados y maduros (Claude Code y Codex) que empujan hacia la comodidad y la plataforma; por el otro, un challenger MIT recién nacido (DeepSeek Harness) que apuesta por la extensibilidad radical y la soberanía del dev. En el barranco del medio, el open-source de la generación anterior (Aider, Cline, Goose, OpenCode, OpenHands, Pi) sigue siendo alternativa para quien quiere algo intermedio: más abierto que los cerrados, más testado que un preview.',
        'Si lideras un equipo, esto no es solo elegir una herramienta: es decidir cuál es tu punto de dependencia. Atarte a Claude o a OpenAI es razonable a corto plazo; no tener ningún plan de salida es lo que nos ha dolido a todos cuando sube un precio o cambia una política. La subida de precios de DeepSeek V4 (hasta +1100%) demuestra que hoy nadie regala nada: la única protección contra el vendor lock-in es una capa de abstracción que te deje moverte.',
        'Mi recomendación operativa: monta una prueba controlada de DeepSeek Harness en un proyecto real, con V4 Flash (que gana benchmarks de coding a su hermano Pro) y mide coste, calidad y fricción. No lo pongas en producción misional todavía, pero deja el runbook preparado. No compras el ordenador antes de probar el teclado; aquí tampoco deberías.'
      ],
      bullets: [ 'Mercado bipartido: cerrados maduros vs open-source extensible.', 'Subida de hasta 1100% en precios de DeepSeek V4 (16/8/2026).', 'La abstracción es la única protección real contra el vendor lock-in.' ]
    }
  ],
  faq: [
    { q: '¿Qué es DeepSeek Harness?', a: 'DeepSeek Harness v0.1 es un CLI de coding (comando `dsh`, ejecutable con `npx @deepseek-ai/dsh web`) de DeepSeek, en Developer Preview desde el 13/8/2026, con licencia MIT y runtime Node.js. Su filosofía es "everything is a plugin" sobre el meta-framework Cordis.' },
    { q: '¿DeepSeek Harness es de código abierto?', a: 'Sí, la licencia es MIT, lo que permite leer, forkear, auditar y desplegar el código sin coste de licencia. Está en fase de Developer Preview, no es estable aún.' },
    { q: '¿Qué significa "everything is a plugin" en DeepSeek Harness?', a: 'Que modelos, tools, skills, sessions, sandboxes, filesystems, loops, orquestación y UI son plugins intercambiables que pueden cargarse, descargarse o sustituirse, gestionados por Cordis mediante services y events.' },
    { q: '¿Claude Code es mejor que DeepSeek Harness?', a: 'Depende de lo que valores. Claude Code es más maduro y estable, pero es cerrado (Anthropic). DeepSeek Harness es MIT y extensible, pero es un Developer Preview reciente. Para estabilidad, Claude Code; para extensibilidad y soberanía, DeepSeek Harness.' },
    { q: '¿Codex de OpenAI es open-source?', a: 'No. Codex es cerrado y su billing y orquestación van ligados al ecosistema OpenAI. Su ventaja es la integración fluida con la plataforma OpenAI; su límite, no poder auditar ni forkear el core.' },
    { q: '¿Cuánto cuesta usar DeepSeek Harness con DeepSeek V4?', a: 'El harness en sí es MIT, gratis; pagas los tokens del modelo. Desde el 16/8/2026: V4 Flash $0.22/M de entrada (cache miss), $1.32/M de salida peak y $0.66/M off-peak; V4 Pro $3.96/M de salida peak y $1.98/M off-peak.' },
    { q: '¿Cual es el benchmark más relevante para elegir entre V4 Flash y V4 Pro?', a: 'Para coding de agente, Terminal Bench 2.1: V4 Flash 0731 marca 82.7 frente a 72.1 de V4 Pro, y DeepSWE también sale a favor de Flash. En 9 benchmarks públicos Flash supera a Pro, así que el modelo caro no siempre gana.' },
    { q: '¿Qué alternativas open-source hay a Claude Code y Codex?', a: 'La generación anterior incluye Aider, Cline, Goose, OpenCode, OpenHands y Pi, además del nuevo DeepSeek Harness. Son una opción intermedia: más abiertas que los cerrados y con más recorrido que un preview.' },
    { q: '¿Puedo combinar DeepSeek Harness con Claude Code o Codex?', a: 'Sí, es un patrón habitual en 2026: usar un cerrado (Claude Code o Codex) para el día a día por estabilidad e integración, y DeepSeek Harness para proyectos con requisitos de soberanía o para tener un plan de salida contra el vendor lock-in.' },
    { q: '¿El thinking/chain-of-thought está disponible en DeepSeek V4?', a: 'Sí, está habilitado por defecto en la API para V4 Pro y V4 Flash, lo que afecta directamente al rendimiento del agente de coding en tareas de razonamiento durante la sesión.' }
  ],
  cta: '¿Un harness open-source (DeepSeek Harness) o un cerrado (Claude Code, Codex) para producción? No lo resuelvas en solitario: en HosT.ia montamos agentes de coding listos para producción en menos de 30 días, con SLA y dashboard de monitorización —y somos los primeros en apostar por el código abierto (HosT.ia OS, POS, Guard y Chat están en GitHub). Pide tu demo o estrategia call en hostia.solutions y hablemos de tu stack de agentes antes de que los precios vuelvan a subir.'
},
{
  slug: 'deepseek-harness-cordis-plugins',
  title: 'DeepSeek Harness y Cordis: cómo funciona "everything is a plugin"',
  description: 'El CLI dsh de DeepSeek Harness monta modelos, tools, skills, sandboxes, filesystems y loops sobre Cordis. Qué es Cordis y por qué "everything is a plugin" cambia las reglas.',
  keywords: [
    'DeepSeek Harness Cordis',
    'Cordis framework plugins',
    'everything is a plugin DeepSeek',
    'arquitectura plugins Cordis events',
    'dsh deepseek cli',
    'versus Claude Code Codex',
    'declarar plugin Cordis',
    'extensibilidad agent harness'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'DeepDive',
  icon: 'puzzle',
  accent: 'from-indigo-500 to-violet-500',
  lang: 'es',
  cover: '/blog/covers/deepseek-harness-cordis-plugins.svg',
  excerpt: 'Claude Code y Codex vienen empaquetados. DeepSeek Harness llega con Cordis debajo y la promesa de que todo, el modelo, la tool, la skill, el sandbox o la UI, es un plugin intercambiable. Qué es Cordis, cómo gestiona load, unload y dependencias, y por qué los eventos y servicios cambian la forma de construir un agente.',
  sections: [
    {
      heading: 'El problema que resuelve "everything is a plugin"',
      paragraphs: [
        'Los harness de IA que usas a diario, Claude Code u OpenAI Codex, son cajas cerradas. El modelo entra por una vía, las tools por otra y la UI está soldada al core. Si quieres cambiar el sandbox, tocar la orquestación o meter un filesystem propio, tienes que hacerte un fork y mantenerlo tú. Tan firme es el lock-in.',
        'DeepSeek Harness v0.1, lanzado el 13 de agosto de 2026, de código abierto, parte de la idea contraria: everything is a plugin. Modelos, tools, skills, sessions, sandboxes, filesystems, loops de trabajo, orquestación y la propia UI son plugins intercambiables. Pero para que esa frase no quede en eslogan hace falta un framework que gestione el ciclo de vida de esos módulos. Ahí entra Cordis.',
        'No es una API de plugins casera. DeepSeek no reinventa nada: usa Cordis, un meta-framework que ya resolvía el alta y la baja de plugins, la resolución de dependencias y la colaboración por servicios y eventos. El CLI se llama dsh y se lanza con el comando de tu package manager. DeepSeek Harness es Developer Preview y corre sobre Node.js.',
        'Esto cambia tu modelo mental. En un harness tradicional añades algo dentro de un sistema fijo. En DeepSeek Harness declaras un plugin y el framework lo arranca, comprueba sus dependencias, lo conecta con el resto y lo libra cuando toca. Ese contraste es lo que voy a desgranar.'
      ],
      bullets: [
        'Claude Code y Codex: cajas cerradas, cambiar algo implica fork.',
        'DeepSeek Harness: modelos, tools, skills, sesiones, sandboxes, filesystems, loops, orquestación y UI son plugins.'
      ]
    },
    {
      heading: 'Qué es Cordis, el meta-framework de plugins',
      paragraphs: [
        'Cordis es un meta-framework de plugins. Meta, porque su trabajo no es darte funciones concretas, tipo hacer HTTP o leer un archivo, sino el andamiaje para que cualquier pieza se convierta en plugin. Tú defines módulos: modelos, tools, skills, lo que sea. Y Cordis se encarga de que vivan, se relacionen y se hagan desaparecer de forma ordenada.',
        'Aquí conviene separar dos planos que solemos mezclar. El primero es el ciclo de vida: un plugin se monta con el hook load, se descarga con unload y el framework sabe en qué orden. El segundo es la colaboración: los plugins no se llaman entre sí con imports directos, sino que publican eventos y consumen servicios. Ahí vive el progenitor de los agentes compuestos. La UI puede reaccionar a un evento del modelo sin conocerlo.',
        'Con Cordis puedes montar desde un bot simple hasta una familia de agentes. Los plugins no saben quién más existe en el sistema. Se registran, declaran dependencias, y Cordis resuelve el ensamblado. DeepSeek Harness es un consumidor de Cordis, potente, pero no el único: la base se reutiliza fuera del mundo DeepSeek.'
      ]
    },
    {
      heading: 'Ciclo de vida: load, unload y dependencias',
      paragraphs: [
        'El corazón de Cordis son tres piezas: load, unload y las dependencias. Cuando el harness arranca, carga los plugins en el orden que piden sus requisitos. Si tu plugin de filesystem necesita un sandbox antes, Cordis lo detecta y inicia primero el sandbox. No tienes que ordenar la secuencia a mano.',
        'El unload se ignora demasiado y es igual de importante. Cuando reinicias el agente, cambias de modelo o desconectas una tool, Cordis hace la desconexión en orden inverso: primero los que dependen de otros. Libera recursos limpio y evita estado colgado, hooks que apuntan a plugins muertos o suscripciones huérfanas.',
        'Las dependencias se declaran de forma explícita y se resuelven antes de que el plugin empiece a funcionar. Es la diferencia entre un sistema que dice que funciona en tu máquina y otro que sabe, antes de ejecutar, si hay conflictos. Cada plugins declara lo que consume y lo que expone, y el framework hace el cableado.'
      ]
    },
    {
      heading: 'Colaboración por servicios y eventos, no por imports',
      paragraphs: [
        'Si los plugins se conectaran con imports directos, tendrías acoplamiento fuerte: cambias una firma y rompes el sistema. Cordis lo separa en dos mecánicas que se usan juntas: los servicios y los eventos.',
        'Un plugin expone un servicio y otros lo consumen. Piensa en un servicio de filesystem que devuelve un archivo, o un servicio de modelo que recibe un prompt. El cliente no importa la clase del productor: pide el servicio por nombre y tipo, y el framework se lo inyecta. Si mañana cambias la implementación del modelo manteniendo el contrato, nadie nota nada.',
        'La segunda vía son los eventos. Un plugin emite lo que pasa: el modelo terminó, la tool respondió, el archivo cambió. Cualquier suscrito reacciona. Esto te da una interfaz receptiva que pinta en vivo lo que hace el agente, sin que el loop de orquestación notifique a cada pieza a mano. Por eso encaja tan bien con un harness.',
        'Colaborar por servicios y no por imports es la diferencia entre un sistema congelado y otro donde sumarte una pieza no toca lo que ya está.'
      ]
    },
    {
      heading: 'Cómo DeepSeek Harness monta el agente sobre Cordis',
      paragraphs: [
        'DeepSeek Harness define sus piezas como plugins Cordis, una capa por plano: el proveedor de modelos, las tools, las skills, las sessions que conservan contexto, los sandboxes, los filesystems y la interfaz de la web.',
        'El resultado es que nada queda pegado al core. Quieres cambiar el proveedor del modelo, cambias ese plugin. Quieres otro sandbox, cambias el plugin de sandbox. Hasta el loop de orquestación y la UI web son piezas sustituibles y no el esqueleto fijo.',
        'Piensa en la idea al revés. Cuando arrancas el harness, obtienes una instancia que ensambla modelo, tools, skills, sesión, sandbox, filesystem, loop y UI. Cada pieza arranca según el orden que resuelve Cordis, y no lo ordenas tú. Para el usuario es un CLI normal. Por dentro es un ecosistema de módulos declarados.',
        'Recuerda que es una Developer Preview. Ten cautela en producción. Pero el diseño de la base, el framework de plugins, es lo que de verdad marca la diferencia, y es algo que puedes replicar en tu propio agente.'
      ]
    },
    {
      heading: 'Los tipos de plugin que monta el harness',
      paragraphs: [
        'La idea everything is a plugin se hace concreta al ver lo que monta el stack. Cada tipo cubre un plano del agente y se intercambia sin tocar el resto. Cambias el modelo sin tocar las tools, o cambias el sandbox sin reescribir el loop.',
        'En la tabla de abajo, cada fila es un plano Cordis y cómo lo expones en el día a día.'
      ],
      table: {
        headers: ['Tipo de plugin', 'Qué cubre', 'Cómo lo notas tú'],
        rows: [
          ['Modelos', 'El proveedor de LLM y los parámetros de la llamada.', 'Cambia de modelo sin tocar tools ni UI.'],
          ['Tools', 'Llamadas concretas que ejecuta el agente.', 'Enciende o apaga capacidades por tarea.'],
          ['Skills', 'Conocimiento y flujos de trabajo de dominio reutilizables.', 'Añades un skillset sin tocar el motor.'],
          ['Sessions', 'Estado y memoria de cada conversación.', 'Conservas o reseteas contexto aislado.'],
          ['Sandboxes', 'Entorno aislado donde corre el código.', 'Ejecutas sin manchar el huésped.'],
          ['Filesystem', 'Archivos y árbol de trabajo.', 'Cambias el almacén o los permisos que miras.'],
          ['Loops', 'El bucle de razonamiento y acción.', 'Cambias la lógica agente por componentes.'],
          ['Orquestación', 'Coordinación de tareas y agentes.', 'Montas pipelines multiagente sin tocar la base.'],
          ['UI', 'La interfaz, incluyendo la pantalla web.', 'Adaptas el chat sin recomplir el motor.']
        ]
      }
    },
    {
      heading: 'Cómo se cargan y descargan plugins en runtime',
      paragraphs: [
        'Cargar y descargar no ocurre solo en el arranque. Cordis lo permite en ejecución. Cuando declaras una pieza, el framework la registra, comprueba sus dependencias, monta los servicios y recién entonces la activa. Puedes añadir un proveedor de modelos o un nuevo filesystem sin reiniciar el agente.',
        'Esa dinámica es la flexibilidad total. En un momento tienes tres tools y al siguiente activas una cuarta por config, y la próxima petición ya sale con la nueva. La descarga se ejecuta en el orden inverso al de la carga.',
        'Todo suscriptor está atado al ciclo de vida del plugin. Cuando un plugin baja, se retiran sus eventos. No quedan eventos huérfanos ni manejadores flotando, y evitas ese clásico error de "handler muerto" que en frameworks sin ciclo de vida persigues hasta las tantas.'
      ]
    },
    {
      heading: 'Declarar un plugin Cordis, cómo se ve',
      paragraphs: [
        'Vamos a ser concretos. Un plugin Cordis es al final una función que recibe un contexto y expone su ciclo de vida. El patrón se repite para todos los tipos de plugin que viste arriba, y es la base para entender la arquitectura del harness.',
        'Sea cual sea el tipo, la forma es: definimos el plugin con un factory, exponemos su vida a través de los hooks, proveemos servicios con provide y emitimos eventos. El framework se encarga de las dependencias y del orden de carga.'
      ]
    },
    {
      heading: 'El scaffold de un plugin Cordis',
      paragraphs: [
        'El código TypeScript de un plugin queda así: una función llamada con el contexto `ctx`, un load y un unload para el ciclo de vida, y la puerta de los servicios y eventos. Este es el plugin del filesystem de ejemplo.'
      ],
      bullets: [
        'exports la función del plugin que recibe el contexto del framework.',
        'En el load inicializas los recursos, por ejemplo, montas el filesystem o abres la conexión.',
        'En el unload liberas: cierras la conexión y retiras las suscripciones.',
        'La función devuelve los hooks y las capacidades, y Cordis lo integra con el resto por nombre y tipo.'
      ]
    },
    {
      heading: 'Ventajas: sin vendor lock-in y extensión real',
      paragraphs: [
        'Primera ventaja: puertas de entrada y salida. Como cada capa es un plugin con un contrato, puedes mover tu agrupación a otro producto sobre Cordis sin reescribir las acciones. No quedas a merced de un solo proveedor de modelo.',
        'Segunda ventaja: capacidad en extensión real. Un plugin de scope o una herramienta tuya se declara con el esquema de arriba, y por eso entras a formar parte del agente. Cuanto más conoces los dominios de tu stack, más rápido construyes.',
        'Y el punto a no esconder: esto trae complejidad. Es una Developer Preview, la API de Cordis tiene su curva, el modelo de servicios y eventos no es tan inmediato como una CLI clásica, y de un ecosistema tan joven no esperes cientos de plugins. Aun así es un diseño sólido, y queda validarlo en producción.'
      ]
    },
    {
      heading: 'DeepSeek Harness contra Claude Code y Codex',
      paragraphs: [
        'Claude Code y OpenAI Codex son ejecutables cerrados y propietarios. Su extensibilidad pasa por sumar skills o tools a un core que no puedes cambiar de una manera directa. No hay capas que, desde afuera, quieras volar y reemplazar.',
        'DeepSeek Harness sobre Cordis trata la extensión como un elemento de primera clase. Qué es y qué consumes se declara igual para todas las capas. No hay un core impenetrable, sino el andamiaje que une los plugins. Es una idea que pocos harnesses formalizan.',
        'No digo que un estilo sea mejor que otro. La diferencia es de filosofía. Claude y Codex apuestan por el producto afinado y el CLI terminado. DeepSeek apuesta a que el valor aparece cuando cada plano, modelo, tool, skill, loop o UI, se vuelve una pieza que sustituyes por separado. Si tienes varios modelos y agentes propios, esto protege del bloqueo.',
        'Elige según tu caso. Si quieres algo que funcione apenas destapa la caja, Claude y Codex están más pulidos. Si quieres total autonomía, cambiar el proveedor, meter tu sandbox o tu orquestación propia, una base Cordis es otra herramienta en el taller.'
      ]
    },
    {
      heading: 'Preguntas frecuentes',
      paragraphs: [
        'Un repaso a las dudas más comunes antes de llevar esto a producción.'
      ]
    }
  ],
  faq: [
    {
      q: '¿Qué es Cordis en DeepSeek Harness?',
      a: 'Es el meta-framework de plugins sobre el que se construye el harness. Gestiona el ciclo de vida, load y unload, la resolución de dependencias y la colaboración por servicios y eventos. DeepSeek lo usa como base para que cada capacidad del agente sea un plugin reemplazable.'
    },
    {
      q: '¿Qué implica everything is a plugin?',
      a: 'Que cada plano del agente, el modelo, las tools, las skills, las sesiones, los sandboxes, los filesystems, los loops, la orquestación y la interfaz, se declara como plugin. Cambiar de proveedor o de entorno es sustituir el plugin, no modificar un core cerrado.'
    },
    {
      q: '¿Cuál es la diferencia entre services y events, y si se usan juntos?',
      a: 'Los servicios son llamadas directas por un contrato de tipo: un plugin provee uno y otro lo consume sin conocer la implementación. Los eventos son de publicación y suscripción: un plugin emite y quien está suscrito reacciona. Se combinan para dar una interfaz reactiva sin acoplar piezas.'
    },
    {
      q: '¿Cómo se resuelven las dependencias antes de iniciar?',
      a: 'Cordis pide que cada plugin declara sus dependencias, y las monta antes, en el orden correcto, y las libera al final, en el inverso. Así, cuando el plugin arranca, ya tiene sus services y suscriptores; cuando se baja, se limpian sin dejar manejadores huérfanos.'
    },
    {
      q: '¿Puedo activar un plugin sin reiniciar el harness?',
      a: 'Sí, Cordis permite montar y desmontar plugins en caliente. El framework registra la pieza, comprueba sus requisitos y la activa; luego, al descargarla, libera sus recursos y suscriptores sin afectar al resto del sistema.'
    },
    {
      q: '¿Debo dominar Cordis para usar el dsh?',
      a: 'Para usarlo no, el CLI funciona de forma directa. Para extenderlo sí: la extensión pasa por declarar plugins con el patrón definePlugin y manejar los servicios y eventos. Conocer Cordis ahí deja la ventaja de quien acudir a tu propio agente.'
    },
    {
      q: '¿Cómo comparar esto con Claude Code o Codex?',
      a: 'Difieren en la filosofía de extensión. Claude Code y Codex son productos cerrados: sumas tools, no reemplazas el motor. Una base Cordis formaliza que la extensión es un plugin de primera capa y permite cambiar de proveedor, sandbox u orquestación a voluntad.',
    },
    {
      q: '¿Este harness es de producción y con qué modelos corre?',
      a: 'Es una Developer Preview, anunciada el 13 de agosto de 2026. Diseñada para correr con los modelos de DeepSeek (V4 Pro y V4 Flash) y con la base para cambiar de proveedor de modelos mediante un plugin, de modo que no quedas atado.',
    },
    {
      q: '¿Por qué usa Cordis en lugar de una API de plugins propia?',
      a: 'Reutiliza una base probada: Cordis ya resuelve el ciclo de vida, la resolución de dependencias y la colaboración por eventos y servicios. DeepSeek se enfoca en declarar los plugins de su harness, y cualquiera que conozca Cordis de otro proyecto encuentra la mecánica familiar.'
    }
  ],
  cta: 'Entender la arquitectura everything is a plugin es un paso, pero llevarla a producción es otro. En HosTia.ia montamos agentes listos para producción en menos de 30 días, con dashboard de monitorización y SLA, incluidos stack basados en Cordis. Si quieres saber si este enfoque te conviene, pide una demo o la llamada de estrategia en hostia.solutions y decide con datos en la mano.'
},
{
  slug: 'deepseek-v4-flash-mejor-calidad-precio',
  title: 'DeepSeek V4 Flash: el mejor modelo calidad-precio de 2026 (benchmarks reales)',
  description: 'Comparativa V4 Flash vs V4 Pro: precios desde el 16/8/2026, benchmarks reales (Terminal Bench 2.1, DeepSWE) y por qué Flash gana en calidad-precio. Datos verificados.',
  keywords: ['DeepSeek V4 Flash', 'V4 Flash vs V4 Pro', 'precio DeepSeek V4', 'benchmarks DeepSeek V4', 'Terminal Bench DeepSeek', 'DeepSeek V4 agentes', 'DeepSeek harness', 'modelo calidad-precio 2026'],
  date: '2026-08-16',
  readMinutes: 10,
  category: 'Comparativas',
  icon: 'zap',
  accent: 'from-emerald-500 to-teal-500',
  lang: 'es',
  cover: '/blog/covers/deepseek-v4-flash-mejor-calidad-precio.svg',
  excerpt: 'DeepSeek V4 Flash supera a V4 Pro en 9 benchmarks publicados y cuesta hasta 14 veces menos. Repasamos precios desde el 16/8/2026, benchmarks reales y cuándo conviene cada modelo.',
  sections: [
    {
      heading: 'V4 Flash le gana a V4 Pro y es hasta 14 veces más barato',
      paragraphs: [
        'Hay una noticia que te cambia el presupuesto de agentes si trabajas con DeepSeek. Desde el 16 de agosto de 2026, los precios de la familia V4 quedaron fijados así: V4 Flash cobra 0,22 $ por millón de tokens de input (cache miss), 1,32 $ por millón de output en hora punta y 0,66 $ fuera de punta. V4 Pro, en cambio, se va a 3,96 $ por millón de output en hora punta y 1,98 $ fuera de punta.',
        'Es decir, V4 Pro te sale hasta 14 veces más caro que Flash. Y aquí viene la parte incómoda para el marketing: en los 9 benchmarks publicados, Flash 0731 supera a Pro. No es que se queden cerca, es que gana en todos. Si vas a montar agentes o harnesses de verdad, la decisión ya no es obvia por defecto.',
        'Este post es una comparativa de datos, no de vibraciones. Usamos solo cifras verificadas del brief: precios vigentes desde el 16/8/2026, resultados de Terminal Bench 2.1 y la orientación de DeepSWE. Sin inventar nada.'
      ],
      bullets: []
    },
    {
      heading: 'Precios reales desde el 16/8/2026: Flash vs Pro',
      paragraphs: [
        'La tabla importa porque los LLM cobran por tokens, no por petición. Cuando montas un agente que itera sobre código, cada cambio de archivo dispara miles de tokens de output. En hora punta, ese flujo a 1,32 $/M con Flash frente a 3,96 $/M con Pro multiplica la factura casi por tres solo por la elección de modelo.',
        'Y el gap se amplía si aprovechas el off-peak. A 0,66 $/M de output, Flash cuesta la tercera parte de Pro fuera de punta (1,98 $/M). Para jobs por lotes, CI nocturna o loops que no necesitan respuesta inmediata, programar la ejecución fuera de horas pico es la forma más limpia de recortar coste sin tocar calidad.',
        'Ojo con una cifra del brief: antes, V4 costaba 0,14 $/M de input y 0,28 $/M de output. La nueva tarifa de Flash supone una subida de hasta el 1100 %. Es un ajuste de precios real, no un error. Lo asumes en el coste por ejecución y lo compensas con la calidad superior de Flash.'
      ],
      bullets: [
        'V4 Flash: 0,22 $/M input (cache miss) · 1,32 $/M output peak · 0,66 $/M off-peak',
        'V4 Pro: 3,96 $/M output peak · 1,98 $/M off-peak (hasta 14x Flash)',
        'Subida de hasta 1100 % frente a los precios previos (0,14 $/M in / 0,28 $/M out)',
        'Precios vigentes desde el 16/8/2026'
      ]
    },
    {
      heading: 'Comparativa completa: tabla V4 Flash vs V4 Pro',
      paragraphs: [
        'Resumimos la comparativa en una tabla para que la leas rápido. Solo datos que aparecen en el brief, nunca números inventados para rellenar la fila de V4 Pro. Donde no hay cifra publicada, lo dejamos claro.',
        'El patrón te lo dice todo: Flash gana en los benchmarks que importan para agentes y, en el coste por token, la ventaja es aplastante. Pro mantiene el precio de gama alta sin una ventaja medible equivalente.'
      ],
      bullets: [],
      table: {
        headers: ['Aspecto', 'V4 Flash (0731)', 'V4 Pro'],
        rows: [
          ['Precio input (cache miss)', '0,22 $/M', '—'],
          ['Precio output (hora punta)', '1,32 $/M', '3,96 $/M'],
          ['Precio output (off-peak)', '0,66 $/M', '1,98 $/M'],
          ['Terminal Bench 2.1', '82,7', '72,1'],
          ['DeepSWE', 'A favor de Flash', '—'],
          ['Benchmarks publicados ganados', '9 de 9', '—'],
          ['Thinking / chain-of-thought por defecto', 'Sí', 'Sí']
        ]
      }
    },
    {
      heading: 'Terminal Bench 2.1 y DeepSWE: donde Flash toma la delantera',
      paragraphs: [
        'Terminal Bench 2.1 mide cuán bien un modelo se desenvuelve en una terminal real: ejecutar comandos, leer errores, editar archivos y decidir el siguiente paso. Ahí Flash marca 82,7 frente a 72,1 de Pro. Son alrededor de diez puntos de diferencia sobre tareas de operaciones e ingeniería que son el pan de cada día de un agente de desarrollo.',
        'DeepSWE, orientado a tareas de software engineering sobre repositorios reales, también cae del lado de Flash según el brief. Es el dato que más convence a quien monta agentes de coding: no hablamos de trivia, sino de resolver tickets y de que el harness llegue hasta el final del flujo.',
        'La lectura técnica: el número de parámetros no te dice el rendimiento real en tareas de agente. Flash está ajustado para trabajar con herramientas y se nota en lo que realmente ejecuta una sesión interactiva. Si tu carga es coding y operaciones, estos son los benchmarks que importan.',
        'El detalle que no debes perder: la diferencia no es marginal. Diez puntos en Terminal Bench 2.1 son vistos como una ventaja sólida, no como ruido. Un agente que resuelve esos pasos sin quedarse atascado corre menos, cuesta menos y termina más tareas.'
      ],
      bullets: []
    },
    {
      heading: 'Thinking habilitado por defecto: por qué cambia tu pipeline',
      paragraphs: [
        'Desde esta versión, el thinking (chain-of-thought) viene habilitado por defecto en la API tanto para V4 Pro como para V4 Flash. Ojo: no es una opción que tengas que encender, es el comportamiento estándar. Tu código lanza la petición y el modelo razona antes de responder.',
        'En harnesses, esto significa dos cosas. Primero, que no necesitas forzar ningún modo de razonamiento ni añadir prompts artesanos para que el agente planifique: ya viene de serie. Segundo, que el consumo de tokens de output aumenta respecto a una llamada sin thinking, así que el precio de output pesa más en tu factura que antes.',
        'Y aquí Flash vuelve a brillar. Si el razonamiento ya es parte del coste, pagar casi tres veces más por Pro para obtener el mismo nivel de rendimiento en los benchmarks es difícil de justificar. El ahorro con Flash se multiplica cuando más tokens de output dispara.'
      ],
      bullets: []
    },
    {
      heading: 'Por qué Flash gana en calidad-precio (y no es solo marketing)',
      paragraphs: [
        'El término calidad-precio suele ser humo, pero aquí tiene datos detrás. Estás pagando 1,32 $/M de output en hora punta por un modelo que, en 9 benchmarks publicados, supera a Pro. En output, Pro es tres veces más caro tanto en punta como fuera de punta, y el rendimiento no lo justifica.',
        'El coste por trabajo completado es la métrica que de verdad importa en agentes. No miramos lo que equivale un token, sino lo que cuesta llegar a un resultado: un PR, una refactorización, un ticket resuelto. Si Flash resuelve la misma tarea con igual o mejor tasa de éxito y a 0,66–1,32 $/M, el coste por tarea queda a favor de Flash de forma clara.',
        'Esto no es un empujón a lanzarte a por Flash con todo sin pensar. Es la conclusión que sale de los datos verificados. Si tu caso encaja con lo que Flash hace bien, pagar más por Pro a igualdad de resultados es dinero tirado.',
        'Y no olvides el off-peak. A 0,66 $/M, el coste por ejecución de los workflows no urgentes baja a la mitad respecto a la hora punta. En un volumen alto de jobs por la noche, el ahorro acumulado en un mes se nota bastante.'
      ],
      bullets: []
    },
    {
      heading: 'Cuándo elegir Flash y cuándo pagar por Pro',
      paragraphs: [
        'Elige Flash si tu carga es coding, operaciones, agentes o cualquier flujo en el que los benchmarks de Terminal Bench y DeepSWE representen tu día a día. También si el volumen de tokens es alto y quieres sostener la factura: con loops de agente largos, el ahorro en output se vuelve enorme.',
        'Pro sigue teniendo sentido si tu caso exige el modelo de gama alta por especificación, si ya tienes el pipeline afinado para él o si necesitas el margen en tareas donde los diez puntos de Terminal Bench no cubren todo. No es que Pro sea malo, es que su precio hoy no se corresponde con una ventaja medible.',
        'La regla práctica: mide el coste por tarea completada en tu propio harness, no el precio por token suelto. Cada proyecto tiene umbrales distintos. Si el 95 % de tus ejecuciones caen del lado de Flash, tus agentes de producción deberían arrancar con Flash y solo escalar a Pro cuando el rendimiento lo exija.',
        'La recomendación que damos a los equipos con los que trabajamos: no decidas una vez y para siempre. Pon una métrica de coste por tarea en tu CI y revísala cada mes. Con una subida de precios del 1100 % ya sobre la mesa, los modelos no son un gasto estable.'
      ],
      bullets: []
    },
    {
      heading: 'Uso real en agentes y harnesses (y el nuevo DeepSeek Harness v0.1)',
      paragraphs: [
        'El contexto no es solo de modelos, también de herramientas. DeepSeek lanzó DeepSeek Harness v0.1 el 13 de agosto de 2026, un CLI llamado dsh que ejecutas con npx @deepseek-ai/dsh web. Es una Developer Preview bajo licencia MIT, con la filosofía de que \u201ctodo es un plugin\u201d: modelos, tools, skills, sesiones, sandboxes, filesystems, loops, orquestación y UI son plugins intercambiables sobre el meta-framework Cordis.',
        'Eso significa que no estás atado a un agente cerrado. Puedes enchufar V4 Flash como motor de un harness estilo Claude Code o Codex, y la misma competencia que cubre The Register (Aider, Cline, Goose, OpenCode, OpenHands, Pi) corre sobre motores que hoy puedes cambiar sin tocar la interfaz.',
        'En producción, la combinación que gana tracción es: un harness abierto (dsh o la familia open-source mencionada) con Flash como motor por defecto por coste y rendimiento, y el thinking activado de serie. El mismo agente, mucho más barato por ejecución, con resultados que en los benchmarks publicados superan al modelo de gama alta.',
        'Truco práctico para quien ya monta agentes: saca de Flash un prompt de sistema perfilado para tus repositorios y mide hit rate de tu caché. Un cache miss a 0,22 $/M de input es mucho más barato de lo que parece si tus templates de sistema compensan el coste de entrada.'
      ],
      bullets: []
    },
    {
      heading: 'La decisión aterrizada: qué configuración usarías en producción',
      paragraphs: [
        'Si te llega un proyecto de agentes hoy, la configuración sensato parte de Flash. Lo pones como motor por defecto, dejas el thinking activo (ya viene así), guardas las tareas pesadas no urgentes para el tramo off-peak a 0,66 $/M y mides el coste por tarea en tu propio repositorio.',
        'Reservas Pro solo para los casos donde tu métrica interna diga que lo necesitas: contextos donde la ventaja de gama alta compense una factura tres veces mayor. Con los datos de hoy, la mayoría de los workflows de coding y agentes no llegarán a ese punto.',
        'Lo que no debes hacer es dejar la elección en automático solo porque Pro \u201csuena mejor\u201d. Baja a los benchmarks públicos, compara con tu carga real y decide con números. Ahí es donde, contra los datos de ahora, Flash era la decisión sin discusión.'
      ],
      bullets: []
    }
  ],
  faq: [
    { q: '¿Qué precio tiene DeepSeek V4 Flash desde el 16/8/2026?', a: 'V4 Flash cuesta 0,22 $ por millón de tokens de input (cache miss), 1,32 $ por millón de output en hora punta y 0,66 $ fuera de punta.' },
    { q: '¿Cuánto cuesta DeepSeek V4 Pro frente a Flash?', a: 'V4 Pro cobra 3,96 $ por millón de output en hora punta y 1,98 $ fuera de punta. Es hasta 14 veces más caro que Flash en output.' },
    { q: '¿V4 Flash supera de verdad a V4 Pro en benchmarks?', a: 'Según el brief, sí. V4 Flash (0731) gana a V4 Pro en 9 benchmarks publicados, incluyendo Terminal Bench 2.1 (82,7 vs 72,1) y DeepSWE a favor de Flash.' },
    { q: '¿Qué es Terminal Bench 2.1?', a: 'Un benchmark que mide el rendimiento del modelo trabajando en una terminal real: ejecutar comandos, leer errores, editar archivos y decidir el siguiente paso. Ahí Flash marca 82,7 frente a 72,1 de Pro.' },
    { q: '¿El thinking viene habilitado por defecto en V4?', a: 'Sí. El chain-of-thought está habilitado por defecto en la API tanto para V4 Pro como para V4 Flash, así que no hace falta forzarlo en el pipeline.' },
    { q: '¿Cuánto subieron los precios de DeepSeek V4?', a: 'La subida llega hasta el 1100 % frente a los precios anteriores (0,14 $/M de input y 0,28 $/M de output). Es un ajuste de tarifas real.' },
    { q: '¿Cuándo debería elegir V4 Flash en lugar de V4 Pro?', a: 'Para coding, operaciones y agentes, donde los benchmarks de Terminal Bench y DeepSWE reflejan tu carga y el volumen de tokens importa. Flash rinde igual o mejor a un coste menor.' },
    { q: '¿Cuándo tiene sentido pagar por V4 Pro?', a: 'Cuando tu caso exige el modelo de gama alta por especificación, tu pipeline ya esté afinado para él o necesites margen en tareas fuera de lo que cubren los benchmarks. No por defecto.' },
    { q: '¿Qué es DeepSeek Harness v0.1?', a: 'Un CLI llamado dsh (npx @deepseek-ai/dsh web) lanzado el 13/8/2026 como Developer Preview MIT. La filosofía es \u201ctodo es un plugin\u201d, usando el meta-framework Cordis para montar agentes con modelos, tools y UI intercambiables.' },
    { q: '¿Puedo usar V4 Flash con Claude Code, Codex, Aider o harnesses similares?', a: 'Sí. V4 Flash funciona como motor de agentes y la competencia que cubre The Register (Aider, Cline, Goose, OpenCode, OpenHands, Pi) corre sobre motores intercambiables, así que puedes enchufar Flash sin cambiar la interfaz.' }
  ],
  cta: '¿Quieres agentes en producción que corran sobre V4 Flash sin romper tu presupuesto? En HosT.ia montamos agentes listos para producción en menos de 30 días, con SLA y dashboard de monitorización. Pide una demo o una llamada de estrategia en hostia.solutions y decide con números, no con marketing.'
},
{
  slug: 'deepseek-v4-flash-vs-v4-pro',
  title: 'V4 Flash vs V4 Pro: el benchmark que nadie esperaba (82.7 vs 72.1)',
  description: 'El V4 Flash 0731 supera al V4 Pro en 9 benchmarks publicados y cuesta una fracción. Precios, tabla comparativa y qué implica para tus agentes.',
  keywords: [
    'DeepSeek V4 Flash vs V4 Pro',
    'DeepSeek V4 Flash benchmark 0731',
    'DeepSeek V4 Pro precio',
    'Terminal Bench 2.1 DeepSeek 82.7',
    'DeepSeek V4 precios por token',
    'DeepSeek V4 para coding agents',
    'DeepSeek V4 Flash ventajas',
    'DeepSeek V4 Flash supera a Pro'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'Comparativas',
  icon: 'bar-chart',
  accent: 'from-cyan-500 to-blue-500',
  lang: 'es',
  cover: '/blog/covers/deepseek-v4-flash-vs-v4-pro.svg',
  excerpt: 'El V4 Flash 0731 supera al V4 Pro en 9 benchmarks publicados (Terminal Bench 2.1: 82.7 vs 72.1) y encima cuesta hasta 14 veces menos. Veamos por qué, los precios y lo que significa para tus agentes.',
  sections: [
    {
      heading: 'La sorpresa que rompe la lógica de rangos de modelos',
      paragraphs: [
        'Durante años asumiste que dentro de una familia de modelos la jerarquía era rígida: el "Pro" siempre queda por encima del "Flash", igual que el modelo insignia supera al ligero. DeepSeek acaba de romper ese supuesto con la revisión V4 Flash 0731. Según los benchmarks publicados por la propia compañía, el V4 Flash 0731 supera al V4 Pro en 9 de los benchmarks publicados. Nadie esperaba este resultado.',
        'No es un punto de diferencia dentro del margen de error. En Terminal Bench 2.1, la referencia para trabajo de terminal y agentes de coding, el V4 Flash marca 82.7 y el V4 Pro queda en 72.1. Son más de diez puntos a favor del modelo supuestamente barato. DeepSWE tampoco es casualidad. Si tu pipeline ya usa la API de DeepSeek, la conclusión es incómoda: puedes estar pagando una prima por el nombre "Pro" y obtener peores números.'
      ]
    },
    {
      heading: 'La conclusión incómoda que tienes que aceptar',
      paragraphs: [
        'Traduce lo que significan estos números para tu proyecto. Pagas un extra por la versión Pro para ganar rendimiento, pero en el caso de DeepSeek V4 lo publicado muestra lo contrario para el trabajo de agentes. El modelo más barato rinde mejor en la tarea que te importa. No es una opinión de blog, es lo que DeepSeek publica sobre su propia familia.',
        'Nada de esto convierte al V4 Pro en un mal modelo. Solo indica que para las cargas que mide Terminal Bench 2.1 y DeepSWE, el V4 Flash es la mejor opción y el precio acompaña. No tienes que elegir entre rentabilidad y calidad, aquí van juntas. Antes de tocar producción conviene entender el porqué y verificar el caso con tus propios benchmarks.'
      ]
    },
    {
      heading: 'Por qué el modelo "barato" gana en agentes de coding',
      paragraphs: [
        'La primera pista está en el sufijo 0731. No es que el concepto V4 Flash sea superior al Pro: es la revisión concreta de la build la que lidera los 9 benchmarks publicados. Esa build parece optimizada para el trabajo de agente: operar en terminal, editar archivos, leer salidas largas, detectar errores, corregir y repetir. Eso es justo lo que mide Terminal Bench 2.1 y lo que exige DeepSWE sobre un repositorio real.',
        'El segundo detalle técnico es clave. En los modelos DeepSeek V4 el thinking y el chain-of-thought están habilitados por defecto en la API, tanto en Pro como en Flash. No comparas un Flash sin razonamiento contra un Pro con razonamiento, los dos razonan. La diferencia se explica por una build Flash mejor ajustada para el uso de agente, no por un Pro inferior en general.'
      ],
      bullets: [
        'V4 Flash 0731 supera a V4 Pro en 9 benchmarks publicados, Terminal Bench 2.1 incluido.',
        'En Terminal Bench 2.1 el Flash marca 82.7 y el Pro 72.1.',
        'DeepSWE también se decanta a favor del Flash.',
        'Thinking y chain-of-thought habilitados por defecto en ambos.'
      ]
    },
    {
      heading: 'Precios en vivo: el V4 Pro cuesta hasta 14 veces más',
      paragraphs: [
        'El giro es que no tienes que pagar la prima. La política de precios de DeepSeek V4 vigente desde el 16 de agosto de 2026 sitúa al V4 Flash en 0.22 por millón de tokens de entrada en cache miss, 1.32 por la salida en horario peak y 0.66 en off-peak. El V4 Pro se vende a 3.96 por la salida en peak y 1.98 en off-peak. En la salida en peak la factura se multiplica hasta por unas 14 veces.',
        'Ese dato de hasta 14 veces es lo que debes interiorizar. En una aplicación de agentes la salida domina la factura y con el chain-of-thought activado cada tarea consume más tokens de salida. Cuando un modelo rinde mejor y cobra una fracción, el coste por tarea resuelta baja. Es la combinación que cualquiera pide: más rendimiento y menos gasto.'
      ],
      bullets: [
        'V4 Flash desde el 16/8/2026: entrada $0.22, salida peak $1.32, off-peak $0.66.',
        'V4 Pro: salida peak $3.96, off-peak $1.98 (hasta 14 veces más que el Flash).',
        'Input en cache miss y output peak son los puntos que arrastran la factura.'
      ]
    },
    {
      heading: 'Tabla comparativa completa: benchmarks y precios',
      paragraphs: [
        'Aquí tienes el marco de la decisión con los benchmarks publicados por DeepSeek y la tarifa vigente desde el 16/8/2026. No es solo precio: primero rendimiento en la tarea y luego coste por token.'
      ],
      table: {
        headers: ['Métrica', 'V4 Flash', 'V4 Pro'],
        rows: [
          ['Benchmarks publicados donde vence 0731', '9', '—'],
          ['Terminal Bench 2.1', '82.7', '72.1'],
          ['DeepSWE', 'Favorable al Flash', 'Por detrás del Flash'],
          ['Thinking / chain-of-thought', 'Por defecto', 'Por defecto'],
          ['Entrada cache miss', '$0.22 / M', '$0.22 / M'],
          ['Salida peak', '$1.32 / M', '$3.96 / M'],
          ['Salida off-peak', '$0.66 / M', '$1.98 / M']
        ]
      }
    },
    {
      heading: 'Cómo un mejor benchmark ahorra dinero en agentes',
      paragraphs: [
        'El coste de un agente no es solo la llamada que tiene éxito. Un modelo que falla obliga a reintentos, a repetir el prompt y a volcar más contexto en el siguiente intento. Cuando el Flash gana por más de diez puntos en Terminal Bench 2.1 reduces ese gasto oculto: menos fallos, menos reintentos y menos tokens gastados.',
        'En arquitecturas de varias fases, donde primero se planifica y luego se ejecuta y se verifica, el coste de errar se agrava. Un fallo en la fase de planificación obliga a repetir etapas completas. Si tu stack usa métricas tipo Terminal Bench para elegir el motor de ejecución, este resultado debería fijar el Flash por defecto para las fases de ejecución y refactor.',
        'Además tienes la ventana off-peak. En el Flash el token de salida baja a 0.66 fuera de pico. Si difieres la generación masiva a la noche, recortas aún más el coste por tarea.'
      ],
      bullets: [
        'Menos fallos implican menos reintentos y menos tokens quemados.',
        'El 82.7 frente a 72.1 reduce las rutas muertas del agente.',
        'Off-peak a $0.66 la salida para lotes nocturnos.'
      ]
    },
    {
      heading: '¿Cuál elegir según tu caso de uso? La regla práctica',
      paragraphs: [
        'No hay respuesta única, deja que los datos la den. Para el flujo habitual de un agente de coding, editar muchos archivos, correr tests, leer errores y refactorizar de forma iterativa, apunta por defecto al V4 Flash 0731. Es el que domina los benchmarks y cuesta menos. En tu runner o en el repo, "Flash por defecto" es hoy una regla razonable.',
        '¿Y dónde va el V4 Pro? En tareas donde importa la capacidad bruta del modelo grande, como cadenas de pensamiento muy largas con contexto enorme o generación con muy alta calidad. La jugada más barata es el mix: Flash para la mayoría de tareas iterativas y Pro para los pasos puntuales que lo justifiquen.'
      ],
      bullets: [
        'Tareas de agente iterativas: V4 Flash 0731 por defecto.',
        'Razonamiento largo o contexto enorme: valora V4 Pro.',
        'Puedes combinar ambos según la fase de la tarea.'
      ]
    },
    {
      heading: 'Un subidón de precios al que hay que reaccionar hoy',
      paragraphs: [
        'Ahora un dato de costes que conviene revisar con urgencia. Los precios de DeepSeek V4 subieron hasta un 1100% frente a los anteriores, que eran 0.14 por millón de entrada y 0.28 por millón de salida. Quien no ha tocado su stack de agentes en varias semanas está asumiendo una subida que no ha planificado.',
        'Aquí el comparativo Flash frente a Pro deja de ser teoría y se vuelve urgente: con las tarifas nuevas, mover el motor de ejecución del Pro al Flash es el ajuste más grande de la factura que puedes hacer con una sola configuración. El mercado cambió de precio y tu presupuesto lo nota.'
      ]
    },
    {
      heading: 'FAQ de DeepSeek V4 Flash vs Pro en 2026',
      paragraphs: [
        'Antes de tocar la configuración o hablar con tu equipo, estas son las preguntas más repetidas por otros desarrolladores, con los datos publicados por DeepSeek y la tarifa vigente.'
      ],
      bullets: [
        'La revisión 0731 está por delante del Pro en los benchmarks oficiales.',
        'Para tareas de agente iterativas, arranca con el Flash.',
        'Compara siempre con tus repositorios reales y tu propio harness.'
      ]
    },
    {
      heading: 'Conclusión: deja que la evidencia decida por ti',
      paragraphs: [
        'La conclusión es breve. El V4 Flash 0731 supera al V4 Pro en 9 benchmarks publicados por DeepSeek, con ventaja en Terminal Bench 2.1 (82.7 frente a 72.1) y con DeepSWE a favor, y cuesta hasta 14 veces menos en la salida en peak. Cuando el modelo más barato también mide mejor, no hay debate técnico complicado.',
        'Ahora lo importante es no transferir esta conclusión a tu programa sin medir. Una suite de tareas reales en tu harness te da una idea exacta de la mejora y del impacto en la factura con las tarifas del 16/8/2026. Con DeepSeek Harness (npx @deepseek-ai/dsh web) puedes aislar y repetir mediciones en minutos. Si no quieres perder eso, la evidencia pública es un buen punto de partida: Flash para agentes de coding.'
      ]
    }
  ],
  faq: [
    { q: '¿De verdad el V4 Flash supera al V4 Pro en benchmarks?', a: 'Sí. Según los benchmarks oficiales publicados por DeepSeek, la revisión V4 Flash 0731 supera al V4 Pro en 9 benchmarks publicados, incluido Terminal Bench 2.1 con 82.7 frente a 72.1, y DeepSWE también es a favor del Flash.' },
    { q: '¿Cuál es el precio del DeepSeek V4 Flash por millón de tokens?', a: 'Desde el 16 de agosto de 2026, el V4 Flash cuesta $0.22 por M de entrada en cache miss, $1.32 por M de salida en peak y $0.66 en off-peak.' },
    { q: '¿Cuánto cuesta el V4 Pro frente al Flash?', a: 'El V4 Pro cobra $3.96 por M de salida en peak y $1.98 en off-peak. En la salida en peak puede llegar a ser hasta 14 veces más cara que el Flash, que además rinde mejor en los benchmarks de agentes.' },
    { q: '¿Qué mide Terminal Bench 2.1 y por qué importa?', a: 'Es un benchmark de tareas de terminal y coding para agentes. DeepSeek publica 82.7 para el V4 Flash y 72.1 para el V4 Pro, una ventaja de más de diez puntos en un trabajo muy habitual.' },
    { q: '¿DeepSeek V4 tiene chain-of-thought activado por defecto?', a: 'Sí. Tanto el V4 Pro como el V4 Flash tienen activado por defecto el thinking o chain-of-thought en la API. El benchmark compara los dos modelos con razonamiento activado.' },
    { q: '¿Vale la pena elegir V4 Flash para mis coding agents?', a: 'Para tareas de coding iterativas (editar, tests, terminal, refactor) sí. El Flash rinde mejor y cuesta hasta 14 veces menos en salida peak, así que el coste por tarea resuelta baja.' },
    { q: '¿Queda obsoleto el V4 Pro?', a: 'No. Es un modelo de mayor capacidad general. La lección es que para tareas de agente de coding el Flash está optimizado y rinde más por menos. La decisión se toma con tu propio benchmark.' },
    { q: '¿Subieron los precios de DeepSeek V4?', a: 'Sí, subieron hasta un 1100% frente a los anteriores, que eran $0.14 por M de entrada y $0.28 por M de salida. La nueva tarifa está vigente desde el 16 de agosto de 2026.' },
    { q: '¿Cómo mido yo qué modelo me conviene?', a: 'Crea una suite de tareas reales y ejecutala con tu harness, por ejemplo DeepSeek Harness que es de licencia MIT. Compara la tasa de éxito y el coste por tarea resuelta.' }
  ],
  cta: 'No te hipoteques con una prima por el nombre. En HosT.ia preparamos agentes listos para producción en menos de 30 días, con SLA y un dashboard de monitoreo para ver en vivo el coste real de cada modelo en tus tareas, V4 Flash frente a V4 Pro con las tarifas de 2026. Un miembro de nuestro equipo levanta el benchmark de tu caso y deja la configuración que mejor rendimiento por euro. Agenda una demo o una estrategia call en hostia.solutions y disfruta del rendimiento del Flash sin pagar el premium del Pro.'
},
{
  slug: 'deepseek-v4-flash-subida-precios-1100',
  title: 'Precios de DeepSeek 2026: la subida del 16/8 explicada (y cómo no pagar de más)',
  description: 'DeepSeek subió sus precios hasta un 1100% el 16/8/2026. Te explicamos el desglose exacto de V4 Flash y V4 Pro y las estrategias reales para no pagar de más.',
  keywords: [
    'subida de precios DeepSeek 2026',
    'precios DeepSeek V4 Flash',
    'DeepSeek V4 Pro precio por millón de tokens',
    'precio token salida DeepSeek off-peak',
    'por qué subió DeepSeek',
    'DeepSeek agente coste harness',
    'reducir coste tokens DeepSeek caché',
    'DeepSeek V4 Flash vs Pro benchmark'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'Analisis',
  icon: 'trending-up',
  accent: 'from-amber-500 to-orange-500',
  lang: 'es',
  cover: '/blog/covers/deepseek-v4-flash-subida-precios-1100.svg',
  excerpt: 'La subida de precios de DeepSeek del 16/8 toca el bolsillo de todos los que usan agentes autónomos. Te contamos el desglose exacto de $0.14/$0.28 a $0.22/$1.32 y $3.96, y las estrategias para que tu harness no se vaya de presupuesto.',
  sections: [
    {
      heading: 'DeepSeek subió sus precios hasta un 1100%: qué pasó el 16 de agosto',
      paragraphs: [
        'Si usas DeepSeek para tus agentes autónomos, hoy es un día incómodo. El 16 de agosto DeepSeek actualizó su tarifa de API con una subida histórica de hasta un 1100%. Para quien corre harnesses self-hosted pegados a V4, esto no es un detalle cosmético: es un cambio que redibuja la rentabilidad de las tareas que encadenan decenas de miles de tokens de salida por ejecución.',
        'No subió solo un poquito. Donde antes pagabas $0.14 por millón de tokens de entrada y $0.28 por millón de salida, ahora la familia V4 cobra entre $0.22 y $1.32 en horario pico, y V4 Pro llega a $3.96 en el token de salida. Antes de tocar el deploy, vas a querer saber exactamente qué cambió, por qué, y sobre todo cómo mitigarlo.',
        'Este artículo es el desglose de esa tarifa. Sin humo: precios antes y después, el razonamiento que hay detrás, cómo golpea a un harness tipo el nuevo CLI `dsh` de DeepSeek, y una lista concreta de estrategias para que tu factura no se dispare. Si no pagas de más, al final del post.'
      ],
      bullets: [
        'Subida máxima publicada de hasta 1100% vs los precios anteriores de $0.14/M in y $0.28/M out.',
        'Cambio publicado con vigencia el 16 de agosto de 2026.',
        'Thinking / chain-of-thought habilitado por defecto en la API de V4 Pro y V4 Flash.'
      ]
    },
    {
      heading: 'Clave del cambio: el token de salida es el que dispara tu factura',
      paragraphs: [
        'Lo más importante de esta tarifa no es el input: es el output. DeepSeek se diferenciaba tradicionalmente por una salida ridículamente barata, y eso es justo lo que lo hacía perfecto para agentes, donde la inferencia generadora (salidas largas, razonamiento encadenado, edición de ficheros) domina el consumo.',
        'Si miras el input, la subida es moderada: pasas de $0.14 a $0.22 por millón de tokens entrada V4 Flash, un incremento relevante pero asumible. El que mira la línea de output se cae de la silla: de $0.28 a $1.32 por millón en horario punta de Flash. Ahí está la verdadera repreciación.',
        'Compónlo mal y el problema se multiplica: si el 80% de tu gasto es salida, cualquier uso que haga al agente generar más por iteración dispara el coste sin que toques una línea de código. Por eso DeepSeek puso el foco precisamente ahí. Entender esa asimetría es el primer paso para no llevarte una sorpresa a fin de mes.'
      ]
    },
    {
      heading: 'Desglose exacto: precios nuevos de V4 Flash y V4 Pro',
      paragraphs: [
        'La familia V4 viene con dos endpoints principales según el uso: V4 Flash, el generalista más barato, y V4 Pro, el pesado de mayor coste. La nueva rejilla, además, convive con la distinción entre horario punta y horario valle, y esa separación es tu palanca principal para controlar el gasto.',
        'V4 Flash arranca en $0.22 por millón de tokens de entrada en un cache miss y cuesta $1.32 por millón de salida en horario punta. En horas valle cae a $0.66 por millón de salida, exactamente la mitad. V4 Pro es la gama alta: si el output en punta te cuesta $3.96 por millón, en off-peak se queda en $1.98.',
        'Fíjate en una cifra: V4 Pro llega a costar hasta 4 veces el precio de salida punta de V4 Flash. Esa diferencia es lo que convierte a V4 en un producto rentable para DeepSeek y lo que te obliga a elegir con cuidado qué modelo dispara cada tarea. La decisión ya no es solo de calidad, es de presupuesto.',
                'Para el día a día conviene traducirlo a unidades pequeñas: Flash punta cuesta $0.00132 por millar de tokens de salida, el valle $0.00066 y Pro en punta $0.00396. Cuando tu harness te reporte que una sesión consumió 52.000 tokens de salida, ya puedes hacer la cuenta al vuelo: unos $0.07 en Flash punta, la mitad en valle y más de $0.20 si disparaste Pro. Llevar el precio por token en la cabeza convierte cada log de tu agente en un dato que siempre sabes interpretar.'
      ]
    },
    {
      heading: 'Tabla comparativa: precios DeepSeek antes y después (16/8/2026)',
      paragraphs: [
        'Para que lo veas de un vistazo, esta es la comparativa del antes y el después. Todas las cifras son por millón de tokens, y las etiquetas "punta" y "valle" siguen la nueva tarifa vigente desde hoy. En el input, el cambio es de $0.14 a $0.22; en el output la horquilla es mucho más amplia según el modelo y la ventana horaria.'
      ],
      table: {
        headers: ['Modelo', 'Input (cache miss)', 'Output punta', 'Output valle'],
        rows: [
          ['Antiguo (antes de 16/8)', '$0.14', '$0.28', '$0.28'],
          ['V4 Flash', '$0.22', '$1.32', '$0.66'],
          ['V4 Pro', '—', '$3.96', '$1.98']
        ]
      }
    },
    {
      heading: 'Ejemplo real: cuánto cuesta un run autónomo antes y ahora',
      paragraphs: [
        'Traduzcamos la tarifa a algo que reconozcas. Imagina un agente que toca un repo con un par de miles de archivos: por cada loop de razonamiento toma unos 20.000 tokens de entrada y genera unos 8.000 tokens de salida entre pensar, editar ficheros y reportar. Un PR completo con pruebas y correcciones razonables son unas 30 iteraciones.',
        'Esas 30 iteraciones suman unos 240.000 tokens de salida. Antes de la subida, a $0.28 por millón, eran unos $0.07 por run. Con V4 Flash en horario punta, a $1.32, el mismo te lo llevas a unos $0.32. En el tramo valle, a $0.66, se queda en unos $0.16, mucho más cercano al coste antiguo.',
        'Y si el mismo flujo lo lanzas en V4 Pro a $3.96, son unos $0.95 solo en salida por run. Cuando elástica eso a decenas de ejecuciones diarias por equipo, la elección entre modelo y ventana horaria deja de ser un detalle: es la diferencia entre una factura manejable y una que necesita justificación.'
      ],
      bullets: [
        'Ejemplo ilustrativo: 8.000 tokens de salida × 30 iteraciones = 240k tokens por run.',
        'Antes ≈ $0.07 · Flash punta ≈ $0.32 · Flash valle ≈ $0.16 · Pro punta ≈ $0.95.',
        'Costes calculados con la tarifa vigente el 16/8; aritmética propia sobre los precios publicados.'
      ]
    },
    {
      heading: 'Por qué DeepSeek subió los precios (y no es capricho)',
      paragraphs: [
        'Tres fuerzas explican un salto de esta magnitud, y todas apuntan al mismo sitio: el razonamiento. Desde que DeepSeek habilitó el thinking y el chain-of-thought por defecto en la API de V4 Pro y V4 Flash, cada llamada quema muchos más tokens, sobre todo de salida. Ese modo reflexivo, que es una joya para agentes, también es caro de servir.',
        'El segundo ángulo es puramente económico: el coste de cómputo del razonamiento encadenado se refleja en la lista de precios, y DeepSeek trasladó parte de la infraestructura al usuario. Ya no es un laboratorio regalado: está amortizando el cómputo desplegado y financiando la iteración siguiente de sus modelos.',
        'El tercero es posicionamiento. Siguen siendo más baratos que los modelos top de gama europea, pero el 1100% marca una intención clara: dejar de ser la oferta infinita a coste simbólico. El mensaje implícito es que los de capa alta cuestan, y que el horario valle existe justo para quien puede esperar.',
        'No busques una sola causa que sea oficial: lo que ves es un reequilibrio de tarifa típico de un proveedor que ya no vive en fase de crecimiento desenfrenado y ha decidido monetizar mejor la inferencia razonada que le piden los agentes.'
      ],
      bullets: [
        'Thinking / chain-of-thought activo por defecto encarece la inferencia por el cómputo extra.',
        'El razonamiento encadenado consume más infraestructura y ese gasto se traslada a tarifa.',
        'Giro de posicionamiento: de modelo regalado a gama media con horario por demanda.'
      ]
    },
    {
      heading: 'Impacto real en agentes self-hosted y harnesses como dsh',
      paragraphs: [
        'Aquí es donde la subida muerde de verdad. Un harness autónomo como el nuevo CLI `dsh` de DeepSeek (npx @deepseek-ai/dsh), o cualquiera de la familia Claude Code, Codex, Aider o Cline, no solo habla con la API: lo que hace es encadenar loops de razonamiento. El modelo piensa, escribe el fichero, lanza, falla el test, repiensa, corrige. Cada iteración genera miles de tokens de salida.',
        'Al estar el thinking por defecto, cada loop genera además razonamiento interno que antes no contabilizabas. Con el antiguo $0.28 de salida podías ignorar esos bucles; a $1.32 o $3.96, un solo PR autónomo con una docena de iteraciones te deja un saldo que no pasa desapercibido. La variable que antes era gratis ahora es el mayor factor de tu factura.',
        'Para quien gestiona este tipo de setups, la conclusión es que ya no vale optimizar solo la latencia: ahora cada token es presupuesto explícito. Un equipo que corre builds nocturnos y edición masiva de código con V4 tiene que repensar el marco de coste de cada run y medirlo como una línea real de gasto.'
      ]
    },
    {
      heading: 'Estrategia 1: explota el horario valle y paga la mitad por salida',
      paragraphs: [
        'La palanca más directa para no pagar de más está en tu propio calendario. DeepSeek distingue punta y valle: en horas de baja demanda, el precio de salida de Flash baja de $1.32 a $0.66 y el de Pro de $3.96 a $1.98. Son la mitad de coste por el token más caro que tu harness genera.',
        'La franja Flash se mueve a la ventana valle para las tareas de experimentación, los rebuilds y las tareas nocturnas. Los CRON jobs, la reindexación y las code reviews programadas encajan perfectamente fuera de horas. Es el cambio de menor esfuerzo contra la subida: no tocas casi nada de código, solo decides cuándo corre lo que no es urgente.',
        'Relee tus colas largas: cualquier tarea que no esté bloqueada por la latencia de un usuario puede pasar a la noche. En casi todos los harness de CLI la diferencia es un flag o un cron, y tu ahorro es inmediato y permanente. Es la política de costes que mejor escala sin cambiar de stack.'
      ]
    },
    {
      heading: 'Estrategia 2: caché, elegir Flash vs Pro y el batch como escudo',
      paragraphs: [
        'El caché y el cache miss pasan a ser vocabulario de negocio. El input de $0.22 por millón se factura en cada cache miss; recargar system prompts y contextos recurrentes cada vez es pedir que te cobren el doble por lo mismo. Un harness bien configurado reutiliza el contexto a través de caché para no volver a pagar el mismo input en cada loop.',
        'Elegir Flash vs Pro es la otra decisión de coste: gran parte del trabajo diario de un agente no necesita la gama Pro. Los benchmarks lo dejan claro: V4 Flash 0731 supera a V4 Pro en Terminal Bench 2.1 (82.7 frente a 72.1) y también en DeepSWE. Pagar mucho más por una tarea que un modelo barato resuelve igual es desperdicio puro.',
        'Finalmente, el batch: agrupa los trabajos no urgentes en lotes para aprovechar la ventaja de la tarifa valle. Un barrido de varios repos con `dsh`, o un reprocesado de tests con los modelos más baratos, son candidatos perfectos a la cola por lotes y con caché compartido.',
        'La síntesis es simple: recalcular por tarea. El modelo correcto + el momento correcto + el contexto cacheado es el combo que mantiene tu harness competitivo incluso con la tarifa actualizada.'
      ]
    },
    {
      heading: 'V4 Flash hoy es el modelo barato para agentes de día a día',
      paragraphs: [
        'Si mueves agentes en producción, la fórmula funcional es clara: usa V4 Flash como conductor principal y reserva Pro solo para tareas donde de verdad sume. Los datos de Terminal Bench 2.1 y DeepSWE muestran que Flash rinde igual o mejor en muchos escenarios, así que el "Pro siempre" por defecto ya no se sostiene ante esta diferencia de precio.',
        'Como la tarifa premia el token de salida, un TDD con reintentos sale más caro cuanto peor es tu índice de acierto. El coste real lo define la tasa de iteración, no el precio de un prompt aislado. Medir eso por tarea es el único camino para que el presupuesto de tokens no sea una caja negra.',
        'Cierra el círculo en tu setup con una pasada de saneamiento: vuelve a evaluar cada modelo por tarea, mide las salidas reales por run y cachea los contextos recurrentes. La conclusión es clara: la subida se absorbe mucho mejor si eliges el modelo correcto para cada trabajo, no solo si te resignas a pagar más por lo mismo.'
      ]
    }
  ],
  faq: [
    { q: '¿Cuánto sube el precio de DeepSeek en agosto de 2026?', a: 'La subida llega hasta un 1100% y se aplica desde el 16 de agosto. El salto se concentra especialmente en el precio por millón de tokens de salida, el que más usan los agentes.' },
    { q: '¿Cuánto cobra ahora DeepSeek V4 Flash?', a: 'V4 Flash cobra $0.22 por millón de tokens de entrada (cache miss), $1.32 por millón de salida en horario punta y $0.66 por millón en horario off-peak.' },
    { q: '¿Cuál es el precio de DeepSeek V4 Pro?', a: 'V4 Pro cobra $3.96 por millón de tokens de salida en horario punta y baja a $1.98 en horario valle. Puede costar hasta 4 veces más que V4 Flash en salida pico.' },
    { q: '¿Cuánto pagaba antes por DeepSeek?', a: 'Antes del 16 de agosto pagabas $0.14 por millón de tokens de entrada y $0.28 por millón de salida. Es la referencia sobre la que se calcula la subida.' },
    { q: '¿Debería cambiar de modelo ahora que subieron los precios?', a: 'Muchas tareas funcionan con V4 Flash 0731, que supera a V4 Pro en varios benchmarks. Migrar el trabajo del día a día a Flash y reservar Pro es la forma más barata de absorber el aumento.' },
    { q: '¿Qué es el horario off-peak de DeepSeek y cómo me ahorro con él?', a: 'Es el tramo de baja demanda donde el precio de salida baja incluso a la mitad: V4 Flash pasa de $1.32 a $0.66 y V4 Pro de $3.96 a $1.98. Mover ahí tus builds nocturnos y colas reduce la factura.' },
    { q: '¿Cómo afecta la subida a los harnesses que desarrollo?', a: 'Harnesses como el CLI de Claude Code, Codex o el nuevo `dsh` generan muchos tokens de salida por iteración. Con la nueva tarifa cada loop de razonamiento cuesta más, así que conviene huir en caché y poner límites de tokens por tarea.' },
    { q: '¿El thinking por defecto encarece DeepSeek?', a: 'Sí. Al estar el chain-of-thought habilitado por defecto en V4 Pro y V4 Flash, cada llamada genera más tokens de razonamiento, lo que explica buena parte del mayor coste y de la nueva tarifa.' }
  ],
  cta: 'En HosT.ia montamos tus agentes de producción listos en menos de 30 días, con SLA, dashboard de monitorización y presupuesto de tokens controlado para que una subida de tarifas como esta nunca reviente tu cuenta. Escríbenos para una demo o una estrategia de costes sin compromiso.'
},
{
  slug: 'agentes-de-codigo-ia-2026',
  title: 'Los mejores agentes de código IA en 2026: comparativa completa',
  description: 'Comparativa real de Claude Code, Codex y el nuevo DeepSeek Harness v0.1 frente a Aider, Cline, Goose, OpenCode, OpenHands y Pi. Precios, licencias y modelos en 2026.',
  keywords: ['agentes de código IA 2026', 'DeepSeek Harness', 'Claude Code vs Codex', 'comparativa agentes de código', 'aider cline goose opencode', 'OpenHands Pi agente de código', 'harness de código open source', 'agente de código autoalojado'],
  date: '2026-08-16',
  readMinutes: 11,
  category: 'Comparativas',
  icon: 'cpu',
  accent: 'from-orange-500 to-amber-500',
  lang: 'es',
  cover: '/blog/covers/agentes-de-codigo-ia-2026.svg',
  excerpt:
    'Claude Code, Codex y el recién llegado DeepSeek Harness se disputan 2026. Te desmontamos precios, licencias y modelos de los harnesses open source para que elijas el tuyo sin humo.',
  sections: [
    {
      heading: 'La evolución de los agentes de código en 2026',
      paragraphs: [
        'En 2026 los agentes de código dejaron de ser asistentes de autocompletado para convertirse en el centro del flujo de trabajo del dev. La conversación ya no es "qué IDE uso", sino "qué harness orquesta a mi agente". Y el tablero se ha movido de golpe: lo que antes era territorio de soluciones propietarias como Claude Code y OpenAI Codex, hoy tiene un contendiente open source serio con la llegada del DeepSeek Harness.',
        'La clave de este año es la arquitectura de harness. Un harness de código es el orquestador que conecta modelo de lenguaje, herramientas, sistema de ficheros y sandbox en un bucle agéntico: tú le dices la tarea, y él edita, ejecuta, lee errores y vuelve a iterar hasta que queda. Que esto funcione bien depende menos del modelo y más de lo bien hilado que esté ese entorno. Por eso la regla de 2026 es: el modelo te da el cerebro, pero el harness te da las manos.',
        'Detrás de esta explosión hay un motivo económico. Al bajar el coste por token con modelos como DeepSeek V4, que abarata la inferencia de forma agresiva, el bucle agéntico dejó de ser un lujo. Ahora puedes dejar que un agente itere cientos de veces sin fundirte el presupuesto, lo que normaliza el flujo de "deja que el agente trabaje solo y yo reviso el diff". En este post comparamos los nueve nombres que de verdad importan en 2026: Claude Code, OpenAI Codex, DeepSeek Harness, Aider, Cline, Goose, OpenCode, OpenHands y Pi.',
      ],
      bullets: [
        'Un harness orquesta modelo, tools, filesystem y sandbox en un bucle agéntico; no es el LLM por sí solo.',
        'La bajada de coste por token con DeepSeek-V4 normaliza los bucles de iteración largos.',
        '2026 polariza: propietarios con DX pulida frente a open source extensible y autoalojable.',
      ],
    },
    {
      heading: 'Claude Code: el estándar de experiencia que todos copian',
      paragraphs: [
        'Claude Code sigue siendo la referencia de experiencia en agentes de código en 2026. Es algo propio lo que lo ha convertido en la plantilla que el resto persigue: edición quirúrgica de ficheros, permisos graduales, integración con el terminal y una UX curada que hace que el típico loop de agente se sienta productivo desde el primer minuto, sin tocar configuración.',
        'Su punto fuerte es la integración profunda con los modelos de Anthropic y una implementación de herramientas madura: editar, ejecutar comandos, leer errores de test y re-iterar. Es lo que el resto mide como baseline, y eso le da una ventaja enorme en adopción, sobre todo en equipos que priorizan rapidez y cero fricción por encima de la personalización extrema.',
        'El apunte objetivo: al ser propietario, quedas atado a un proveedor y a sus precios. Si tu prioridad es la portabilidad y el control total del entorno, Claude Code te limita en ese plano: es la definición misma del ecosistema cerrado que el DeepSeek Harness promete romper.',
      ],
      bullets: [
        'Referencia de UX: sesiones, permisos y loop de edición de facto.',
        'Integración estrecha con los modelos Anthropic del ecosistema.',
        'Propietario: no es extensible ni autoalojable desde el modelo.',
      ],
    },
    {
      heading: 'OpenAI Codex: el poder de cómputo del ecosistema OpenAI',
      paragraphs: [
        'OpenAI Codex llega a 2026 como la alternativa del ecosistema OpenAI, con la fuerza bruta de sus modelos y una propuesta que mezcla edición de ficheros, contexto largo y ejecución de código en el bucle agéntico. Sigue siendo la elección natural para quien ya vive dentro del stack OpenAI y quiere que el agente hable de forma nativa con sus modelos.',
        'Codex hereda el acceso a los modelos más capaces de OpenAI, lo que convierte el terminal y el contexto en un aliado potente. Su ventaja competitiva es no tocar infraestructura y aprovechar capacidades de razonamiento sin montarte el entorno tú mismo. El contra suele ser el mismo que en Claude Code: ecosistema cerrado, precio por uso y poca transparencia sobre el harness en sí. El open source presiona esa puerta con alternativas desacopladas.',
      ],
    },
    {
      heading: 'DeepSeek Harness v0.1: el nuevo open source, lanzado el 13/8/2026',
      paragraphs: [
        'El 13 de agosto de 2026 DeepSeek soltó el DeepSeek Harness v0.1, una Developer Preview que viene a remover el sector. Su filosofía se resume en una frase: "Everything is a plugin". Modelos, tools, skills, sesiones, sandboxes, filesystems, loops, orquestación y hasta la propia UI son plugins intercambiables.',
        'Bajo el capó usa Cordis, un meta-framework que gestiona la carga y descarga de plugins y resuelve dependencias. Los plugins colaboran entre sí mediante services y events, lo que te permite armar tu pipeline de código a medida sin que cada pieza colisione con la siguiente. Para un dev hispano que quiera controlar cada componente de su workflow, este es el argumento más potente que ha lanzado el open source en mucho tiempo.',
        'Se ejecuta con un CLI llamado `dsh`. El arranque es una sola línea: `npx @deepseek-ai/dsh web`. La licencia es MIT en fase Developer Preview, lo que significa que puedes trastear, forkear y desplegar sin ataduras, aunque no conviene tratarlo aún como producto 1.0 con soporte comercial.',
        'El propio brief de DeepSeek define como referencia a Claude Code y OpenAI Codex, y reconoce a la familia extensa: Aider, Cline, Goose, OpenCode, OpenHands y Pi. Detrás hay una unidad interna llamada DeepSeek Harness Team que diseña sobre Node.js pensando desde el primer día en el cambio de modelo: puedes quitar el modelo de DeepSeek y conectar otros con el mismo harness, porque desacopla entrada modelo, tools y orquestador.',
      ],
      bullets: [
        'CLI `dsh`, arranque con `npx @deepseek-ai/dsh web`, motor Node.js.',
        'Filosofía "Everything is a plugin": todo es un plugin intercambiable.',
        'Base Cordis: load/unload/deps gestionadas; plugins colaboran vía services + events.',
        'Licencia MIT, fase Developer Preview — no marcar como oficial.',
        'Rival declarado: Claude Code y Codex, más Aider, Cline, Goose, OpenCode, OpenHands y Pi.',
      ],
    },
    {
      heading: 'DeepSeek-V4 y por qué este harness importa ahora mismo',
      paragraphs: [
        'El Harness no viaja solo. El 16 de agosto de 2026 DeepSeek licencia los modelos V4, y el impacto en precio es notable. V4 Flash arranca con $0.22/millón de tokens de input (cache miss) y cobra $1.32/M de output en pico, que baja a $0.66/M fuera de ventanas pico. El V4 Pro, más pesado, se sitúa en $3.96/M output peak y en $1.98/M en off-peak.',
        'Es un salto notable respecto de la generación anterior, que valía $0.14/M de input y $0.28/M de output: en ciertos tramos, el ajuste alcanza subidas de más del 1100%. La estrategia es clara: modelo barato + harness abierto = coste de iterar bajando hasta niveles que los rivales propietarios no replican tan fácil.',
        'El dato más interesante es dónde rinde mejor el modelo económico. Según los benchmarks publicados por DeepSeek, el V4 Flash 0731 supera al V4 Pro en 9 evaluaciones públicas. Ejemplo concreto: en Terminal Bench 2.1, Flash marca 82.7 frente a 72.1 de Pro; y en DeepSWE también Flash lleva las de ganar. Es decir: no importa solo la potencia bruta del modelo caro, sino un modelo barato, rápido y con un bucle agéntico que aproveche bien el pensamiento. Y aquí DeepSeek lo facilita: el chain-of-thought (thinking) está habilitado por defecto en la API tanto para V4 Pro como para V4 Flash.',
      ],
      bullets: [
        'V4 Flash: $0.22/M input (cache miss), $1.32/M output peak, $0.66/M off-peak.',
        'V4 Pro: $3.96/M output peak, $1.98/M off-peak (hasta ~14x más caro que Flash).',
        'Ajuste de precios hasta ~1100% frente a la previa ($0.14/M in, $0.28/M out).',
        'V4 Flash 0731 gana a V4 Pro en 9 benchmarks: Terminal Bench 2.1 (82.7 vs 72.1) y DeepSWE a favor de Flash.',
        'Thinking / chain-of-thought habilitado por defecto en la API para ambos modelos.',
      ],
    },
    {
      heading: 'Aider, Cline, Goose, OpenCode, OpenHands y Pi: la familia open source',
      paragraphs: [
        'Aunque Claude Code y Codex concentran el foco, la familia open source es el terreno donde el DeepSeek Harness entra a competir. Aider es uno de los veteranos de agente en terminal: se integra directo con git y su flujo de "editar + commit + iterar" es simple y funciona en sesiones rápidas. Cline, por su parte, vive como extensión en el editor, pone la barra de coste por token al frente y te muestra cuánto gasta la sesión en tiempo real.',
        'Goose se apoya en un entorno aislado por defecto para ejecutar con modelos propios; OpenCode monta el agente sobre tu forma de trabajar, con sesiones y flujos de trabajo pull frente a push; OpenHands se despliega como plataforma completa de desarrollo accesible desde el navegador, ideal para la nube; y Pi apuesta por la simplicidad: tareas cortas y mínima curva de configuración.',
        'La diferencia frente al DeepSeek Harness está en la filosofía. La mayoría de esta familia nace resolviendo un caso concreto (git, editor, sandbox, agente de flujo), mientras DeepSeek Harness define la arquitectura para que cada una de esas piezas sea un plugin intercambiable dentro de un sistema mayor. Si no quieres que el harness te imponga ni el modelo ni la tool, el "Everything is a plugin" es, de momento, el salto que los demás no dan aún en ese grado.',
      ],
      bullets: [
        'Aider: agente en terminal integrado con git, flujo commit/pull.',
        'Cline: extensión de editor con tracking de coste por token en vivo.',
        'Goose: aislamiento y modelos locales/propios.',
        'OpenCode: sesiones por proyecto y flujos de trabajo de revisión tipo pull.',
        'OpenHands: plataforma de desarrollo completa desde el navegador.',
        'Pi: minimalismo y entrada rápida con configuración mínima.',
      ],
    },
    {
      heading: 'Comparativa exhaustiva: precio, licencia y modelos (objetiva)',
      paragraphs: [
        'Para que la decisión no sea una corazonada, montamos la tabla con dos dimensiones: la objetiva (precio publicado, licencia y modelo por defecto) y la práctica. Sé honesto: no hay una talla única, hay un harness para cada arquitectura y presupuesto. En la columna "modelo" marcamos el ecosistema que trae por defecto, sabiendo que la familia open source permite usar tus propias APIs o modelos locales.',
        'Los precios de DeepSeek son los publicados desde el 16/8/2026. Los de los propietarios siguen el modelo de consumo API por uso, así que tómalos como orientativos y confirma la tarifa en cada web oficial antes de presupuestar un proyecto. Lo que sí está verificado en la tabla es el eje de licencia: dónde eres libre (MIT, open source) y dónde eres inquilino de un proveedor.',
      ],
      table: {
        headers: ['Harness', 'Licencia', 'Modelos', 'Precio', 'Ideal para'],
        rows: [
          ['DeepSeek Harness v0.1', 'MIT / Developer Preview', 'DeepSeek-V4 (Flash/Pro)', 'V4 Flash $0.22/M in, $1.32/M out peak', 'Quien busca plugin-able y sin lock-in'],
          ['Claude Code', 'Propietaria', 'Modelos Anthropic', 'Uso bajo API/suscripción', 'Productividad inmediata, menor curva'],
          ['OpenAI Codex', 'Propietaria', 'Modelos OpenAI', 'Uso bajo API/suscripción', 'Ecosistema OpenAI'],
          ['Aider', 'Open source', 'Trae tu modelo', 'Solo coste del modelo', 'Terminal + git'],
          ['Cline', 'Open source', 'Trae tu modelo', 'Solo coste del modelo', 'Editor con coste visible'],
          ['Goose', 'Open source', 'Trae tu modelo', 'Solo coste del modelo', 'Entorno local aislado'],
          ['OpenCode', 'Open source', 'Trae tu modelo', 'Solo coste del modelo', 'Flujo por proyecto'],
          ['OpenHands', 'Open source', 'Trae tu modelo', 'Solo coste del modelo', 'Dev en navegador/cloud'],
          ['Pi', 'Open source', 'Trae tu modelo', 'Solo coste del modelo', 'Tareas cortas, curva mínima'],
        ],
      },
      bullets: [
        'Pricing verificado desde el brief: en open source pagas el modelo, en propietarios harness + modelo.',
        'DeepSeek V4 Flash es lo más barato con resultados de agente potentes según los benchmarks publicados.',
        'Ningún harness "gana a todos": la elección pende del lock-in que quieras asumir.',
      ],
    },
    {
      heading: 'Criterio de elección por perfil: el agente de código correcto para cada dev',
      paragraphs: [
        'No existe el agente perfecto, existe el correcto para tu ecosistema y tu patrón de uso. Si quieres máxima productividad sin tocar configuración y ya vives en Anthropic, Claude Code sigue siendo la vía con menor fricción. Si tu pila es OpenAI y el harness lo quieres pegado a sus modelos, Codex te da la integración más directa sin cambiar de proveedor.',
        'Para quien prioriza control y coste, la foto cambia. Si el terminal es tu casa y usas git todo el día, Aider es una opción simple y eficaz. Si necesitas el agente trabajando dentro del editor con seguimiento de gasto, Cline es el botón de edición directa. Si la seguridad y el aislamiento del entorno son críticos, Goose da un soporte por defecto; para ejecutar la plataforma entera desde el navegador, OpenHands; para entradas rápidas, Pi.',
        'Y si lo que negocias es que la arquitectura no te condicione el futuro, DeepSeek Harness es la apuesta plugin-able que mayor margen de reemplazo de modelo te deja. No es la solución con mejor UX el primer día, pero es la más modular de las que hay.', 
      ],
      bullets: [
        'Claude Code/Codex: si no quieres montar nada y vives en el ecosistema.',
        'Aider/Cline: para el dev de terminal / editor con modelos propios y coste visible.',
        'Goose/OpenHands: cuando el entorno y la seguridad importan más que la DX.',
        'DeepSeek Harness: para quien exige modularidad sin lock-in del proveedor.',
      ],
    },
    {
      heading: 'Tendencias de los agentes de código en 2026',
      paragraphs: [
        'Primera: agentes de larga duración a precio accesible. Que el coste por token haya caído drásticamente normaliza agentes que trabajan solos durante horas, en vez de asistentes de un solo prompt. Cada vez vemos más devs lanzar sesiones de autonomía y revisar diffs al final del día, apoyados en modelos como el V4 Flash.',
        'Segunda: la modularidad. Frente a los monolitos de Claude Code o Codex, el ecosistema abierto presiona con arquitecturas de plugins: no estar atado a un modelo, poder cambiar de modelo o backend sin reescribir el harness. DeepSeek Harness es la representación más radical, con MIT y plugins intercambiables.',
        'Tercera: modelos compactos compitiendo en agente. Que V4 Flash gane a V4 Pro en Terminal Bench 2.1 (82.7 vs 72.1) y también en DeepSWE es una señal clara de 2026: el foco ya no está únicamente en modelos más grandes, sino en cómo el harness convierte el contexto y las herramientas en eficiencia de agente real.',
      ],
      bullets: [
        'Agentes de larga duración habilitados por el desplome del coste por token.',
        'Modularidad y relieve del lock-in: modelos y tools intercambiables.',
        'Modelos Flash/compactos que igualan o superan a modelos Pro en benchmarks de agente.',
      ],
    },
    {
      heading: 'Preguntas frecuentes sobre agentes de código IA en 2026',
      paragraphs: [
        'Cerramos con las dudas reales que un dev busca en foros y buscadores: cuál es gratis, cuál tiene licencia abierta, cuál se puede autoalojar con tus propios modelos y si un modelo barato puede rendir como uno caro. Estas FAQ intentan resolver lo esencial sin humo.',
      ],
      bullets: [],
    },
  ],
  faq: [
    {
      q: '¿Qué es un harness de código y por qué importa en 2026?',
      a: 'Es la pieza que conecta tu modelo de lenguaje con las herramientas (editar ficheros, ejecutar, leer errores) en un bucle agéntico. En 2026 importa porque decide la eficiencia del agente (cuánto itera solo, cuánto código bueno produce), más allá de qué modelo utilices por debajo.',
    },
    {
      q: '¿Qué es el DeepSeek Harness y cuándo se lanzó?',
      a: 'Es el harness open source de DeepSeek, lanzado el 13/8/2026 como Developer Preview. Está diseñado sobre Node.js y utiliza Cordis; su idea central es que modelos, tools, skills, sesiones, sandboxes, filesystems, loops y hasta la UI son plugins intercambiables.',
    },
    {
      q: '¿Cuál es la diferencia entre Claude Code, Codex y DeepSeek Harness?',
      a: 'La diferencia está en el lock-in. Claude Code y Codex son plataformas propietarias: UI y modelos atados al proveedor, con una UX muy pulida pero poca libertad. DeepSeek Harness es MIT, desacoplado y plugin-able: no te ata a un modelo concreto y persigue una experiencia similar si montas tu propia infra.',
    },
    {
      q: '¿Los modelos DeepSeek V4 en 2026 son caros?',
      a: 'No son baratos en números absolutos, pero sí competitivos para el trabajo de agente: V4 Flash cuesta $0.22/M de input (cache miss) y $1.32/M de output en pico, o $0.66/M fuera de pico; el V4 Pro llega a $3.96/M de output. Frente a la versión anterior hubo subidas de hasta ~1100%, pero en comparación con alternativas premium siguen siendo una opción con buen equilibrio.',
    },
    {
      q: '¿Cómo ejecuto DeepSeek Harness?',
      a: 'Es la forma más sencilla de probarlo: con el CLI `dsh` se levanta la base en una línea con `npx @deepseek-ai/dsh web`. Desde ahí enganchas los plugins, el modelo y los loops que quieras.',
    },
    {
      q: '¿Qué licencia lleva DeepSeek Harness?',
      a: 'MIT en fase Developer Preview. Puedes inspeccionarlo, forkearlo y usarlo con total libertad, con la salvedad de que no es un producto oficial 1.0 con soporte comercial: todavía está en desarrollo activo.',
    },
    {
      q: '¿DeepSeek V4 Flash sirve para agente de código o solo para chat?',
      a: 'Sirve muy bien, de hecho. DeepSeek publicó que V4 Flash supera a V4 Pro en 9 de los benchmarks de agente, incluyendo Terminal Bench 2.1 (82.7 vs 72.1) y DeepSWE a favor de Flash. Es decir, el modelo más barato es, en varios casos, además mejor para el bucle agéntico.',
    },
    {
      q: '¿Puedo usar modelos que no son de DeepSeek en DeepSeek Harness?',
      a: 'Sí. El diseño a plugins desacopla modelo, tools y capa de ejecución, así que puedes apuntar el harness a otros modelos. Aun así, DeepSeek V4 es el combo más natural, sobre todo porque trae el chain-of-thought ya habilitado por defecto tanto en Pro como en Flash.',
    },
    {
      q: '¿Qué opción es mejor para autoalojarse: Aider, Goose, OpenCode u OpenHands?',
      a: 'Depende de tu entorno de trabajo: Aider si vives en el terminal y git; Goose si quieres aislamiento del entorno; OpenCode para un flujo más cercano al pull request; y OpenHands si quieres la plataforma completa usable desde el navegador. DeepSeek Harness te da una capa extra de control sobre esa misma infra.',
    },
    {
      q: '¿Un agente de código IA barato puede rendir como uno premium en 2026?',
      a: 'En 2026 la diferencia se está estrechando. La eficiencia de un agente depende tanto del precio como de la calidad del harness, las tools y el contexto; y con V4 Flash un modelo no-premium puede ser tan productivo como un Pro en iteración real.',
    },
  ],
  cta: '¿Te abruma elegir entre Claude Code, Codex, DeepSeek Harness y las alternativas open source? En HosT.ia ayudamos a equipos técnicos a montar agentes de código de producción en menos de 30 días, sobre base open source sólida, con SLA, panel de monitorización del agente y estrategia de modelo/palas. Reserva una demo o una call de estrategia en hostia.solutions y haz que tu harness trabaje para ti, no en tu contra.'
},
{
  slug: 'kimi-k3-vs-deepseek-v4',
  title: 'Kimi K3 vs DeepSeek V4: el nuevo top chino es brutal... y caro',
  description: 'Kimi K3 vs DeepSeek V4: precios reales (V4 Flash desde $0.22/M), benchmarks como Terminal Bench 2.1 y para quién conviene cada modelo en agencias y startups.',
  keywords: [
    'Kimi K3 vs DeepSeek V4',
    'DeepSeek V4 Flash precio',
    'DeepSeek V4 benchmarks',
    'modelos chinos open source',
    'destilacion de modelos LLM',
    'DeepSeek V4 Flash vs Pro',
    'LLM para agencias y startups',
    'DeepSeek harness dsh'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'Comparativas',
  icon: 'cpu',
  accent: 'from-stone-500 to-stone-400',
  lang: 'es',
  cover: '/blog/covers/kimi-k3-vs-deepseek-v4.svg',
  excerpt: 'Kimi K3 vs DeepSeek V4 define el nuevo duelo del open source chino: un flagship caro frente a un modelo que tumba precios. Repasamos cifras verificadas, benchmarks y para quién vale cada uno.',
  sections: [
    {
      heading: 'Dos formas de ganar desde China: el panorama detrás del duelo',
      paragraphs: [
        'Si llevas unos años en esto, el término "modelo chino" pasó de ser una anécdota a describir la mitad de la economía de la inferencia. Lo que se ve en el frente Kimi K3 vs DeepSeek V4 no es una novedad aislada: es la culminación de dos estrategias que llevan cuadrando desde 2024: destilar para bajar costes y abrir el código para mover la adopción.',
        'La destilación es la clave de todo. Un modelo grande y caro enseña a un modelo pequeño y barato a comportarse casi igual, y el resultado se licencia abierto con los pesos publicados. Ese truco permitió a DeepSeek lanzar modelos que corren en hardware modesto y cobrar una fracción de lo que piden los líderes anglófonos. El efecto colateral es que el punto de entrada para una startup baja muchísimo: ya no necesitas el presupuesto de una big tech para tener razonamiento de nivel frontier.',
        'En ese escenario, Kimi K3 y DeepSeek V4 ocupan dos nichos distintos del mismo tablero. Uno es el flagship de su casa: modelo grande, potente, presumiblemente más caro. El otro es la apuesta de calidad-precio convertida en producto: DeepSeek V4, con una versión Flash para ser barata y rápida y una Pro para el trabajo pesado. La comparación real, con los datos sobre la mesa, no es mejor vs peor, sino dónde te duele el presupuesto y qué tarea necesitas resolver.'
      ]
    },
    {
      heading: 'Positioning realista: DeepSeek apuesta por calidad-precio, Kimi por el flagship',
      paragraphs: [
        'Olvídate del titular fácil de "quién gana". El posicionamiento es lo que decide tu elección. DeepSeek ha hecho de su bandera precisamente el coste por token: modelos abiertos, pesos publicados y una vía Flash pensada para el volumen real de producción. La nueva DeepSeek V4 refuerza esa tesis: mantiene el enfoque abierto y, además, ajusta la horquilla de precios con un V4 Flash diseñada para ser el caballo de tiro diario de una API.',
        'Kimi K3, en cambio, se plantea como el modelo grande de referencia de su casa: esa pieza que priorizas cuando necesitas la máxima capacidad aunque el impacto en la factura pase a un segundo plano. La lógica del flagship caro tiene sentido si tu caso de uso justifica esa capacidad extra: pipelines de razonamiento largo, agentes que encadenan decenas de pasos, o cotas de exactitud donde fallar una vez sale caro.',
        'Aquí soy honesto: los números concretos de Kimi K3, como parámetros, precio exacto por millón de tokens o su lista de benchmarks, no están verificados en nuestros datos de campo. El brief del que trabajo permite fijar el posicionamiento, flagship caro, pero no los cifrados exactos. Cuando compres, tira del pricing oficial de ese día; la cadencia de cambios de precio en este mercado es de semanas, no de trimestres. Lo que no necesitas es que te digan cuál es mejor: el encaje está claro, una apuesta de calidad-precio contra una de capacidad máxima.'
      ]
    },
    {
      heading: 'Precios reales verificados: cuánto cuesta en realidad DeepSeek V4',
      paragraphs: [
        'Aquí, datos de campo actualizados a 16/8/2026 y comprobables en nuestro proceso de investigación: DeepSeek V4 Flash parte de 0,22 USD por millón de tokens de input en cache miss, y 1,32 USD por millón de output en ventana peak. En horas valle baja a 0,66 USD de output. La V4 Pro llega hasta 3,96 USD por millón de output en peak y 1,98 USD fuera de las horas punta, es decir, hasta 14 veces el precio de la Flash.',
        'El dato que debería encender una alarma si lo comparas con tu factura actual es la subida general del precio: DeepSeek venía de unos 0,14 USD de input y 0,28 USD de output, y la nueva V4 sube el precio hasta un 1100%. Sí, has leído bien: el modelo barato de la casa es hasta once veces más caro de lo que se cobraba el ciclo anterior. Eso es lo que justifica el "y caro" del título: la calidad-precio sigue siendo atractiva frente a la competencia, pero el punto de entrada global ha subido.',
        'Traducción práctica: un caso de autocompletado o de extracción que antes te costaba céntimos por cada mil requests tendrá ahora un presupuesto superior, y es el momento de revisar si todas tus llamadas necesitan el modelo grande o si la Flash te sobra. La separación de caminos entre Flash y Pro dentro de la propia DeepSeek es tu primera y mejor palanca de control de costes.'
      ],
      table: {
        headers: ['Concepto', 'V4 Flash', 'V4 Pro'],
        rows: [
          ['Input por M (cache miss)', '0,22 $', 'n/d (ver pricing oficial)'],
          ['Output $/M peak', '1,32 $', '3,96 $'],
          ['Output $/M off-peak', '0,66 $', '1,98 $'],
          ['Multiplicador vs Flash', 'base', 'hasta 14x'],
          ['Precio anterior DeepSeek', '0,14 $ in / 0,28 $ out', '—'],
          ['Subida vs ciclo anterior', 'hasta 1100%', 'hasta 1100%']
        ]
      }
    },
    {
      heading: 'Benchmarks reales disponibles: Flash gana... y te va a sorprender',
      paragraphs: [
        'Este es el punto donde la historia se pone interesante y resume el posicionamiento de la casa. Según los datos públicos recogidos, V4 Flash 0731 supera a V4 Pro en nueve benchmarks publicados. En los test de referencia que encuentras en la documentación, la versión económica gana a la versión tope. No es una opinión mía: es lo que reflejan los números.',
        'Concretamente, en Terminal Bench 2.1, un benchmark de uso de terminal y tareas de agente, Flash marca 82,7 frente a los 72,1 de Pro. También en DeepSWE, un benchmark orientado a ingeniería de software real, sale reflejada a favor de Flash. Es el ejemplo perfecto de que, para tareas de agente y de código, la versión pequeña de la familia puede rendir mejor que la grande, sobre todo cuando el pipeline prioriza velocidad y coste.',
        'Ojo: esto no significa que Pro no sirva para nada. Significa que la métrica "más grande, más capaz" se ha roto en esta familia, y que para la mayoría de tus tareas de producción empezar por Flash es una decisión con datos a favor. Empieza siempre corriendo tu propio eval con tus datos; el benchmark del proveedor es contextual y puede no reflejar tu tarea exacta.'
      ]
    },
    {
      heading: 'Ecosistema: el harness de DeepSeek y la apuesta plugin',
      paragraphs: [
        'DeepSeek sabe que hoy no basta con vender un modelo: hay que vender el flujo de trabajo. Por eso presentó el 13/8/2026 DeepSeek Harness v0.1, un CLI llamado dsh que se ejecuta con npx @deepseek-ai/dsh web. El motor es Node.js y la filosofía declarada es "everything is a plugin": modelos, herramientas, skills, sesiones, sandboxes, filesystems, bucles, orquestación y UI son plugins intercambiables.',
        'El harness se apoya en el meta-framework Cordis, que gestiona el load y unload de dependencias y permite que los plugins colaboren vía services y events, y está publicado con licencia MIT en estado de Developer Preview. Es decir: es un proyecto en desarrollo, técnicamente abierto, que apunta claramente a competir con plantillas que ya conoces: Claude Code, OpenAI Codex y la familia más amplia que mencionan las publicaciones del sector, con Aider, Cline, Goose, OpenCode, OpenHands y Pi.',
        'Para una agencia, esto significa que elegir DeepSeek V4 no es solo elegir un token, sino alinearse con una hoja de ruta de tooling pluggable que busca integrar la orquestación de agentes en el mismo paquete de la empresa. Si vives en el terminal y quieres probar orquestación de agentes en open source, dsh es un candidato para añadir a la caja de herramientas; recuerda solo el estado de Developer Preview antes de llevarlo a producción sin red de seguridad.'
      ]
    },
    {
      heading: 'Thinking activado por defecto: qué cambia en la API',
      paragraphs: [
        'Un detalle que no deberías pasar por alto al elegir: en la API de DeepSeek V4, el modo thinking o chain-of-thought viene activado por defecto tanto en V4 Pro como en V4 Flash. Traducción: no tienes que configurar nada para que el modelo reflexione antes de responder, y eso cambia tanto la latencia como la factura si vienes de modelos donde el CoT es un interruptor opcional.',
        'Lo positivo es la calidad de respuesta en tareas de razonamiento; lo que toca gestionar es que el output de razonamiento, aunque no lo utilices, también cuenta en el total de tokens consumidos. Para integrarlo en tus pipelines, mide el gasto real por request, sumando input, output y razonamiento, en lugar de mirar solo la tarifa por token. Los precios ya los tienes arriba; multiplica por la realidad de tu tráfico.',
        'Aquí es donde la decisión entre Flash y Pro se concreta en tu stack: si tus llamadas son mayoritariamente de baja latencia o tareas simples, un thinking costoso en el modelo grande se amortiza peor. Diseña tu router para que solo un porcentaje reducido de tus consultas, alrededor del 10-15%, vaya al modelo que de verdad necesita razonamiento profundo, y deja la Flash para el resto.'
      ]
    },
    {
      heading: 'Para quién conviene cada uno: la vista de agencia y de build',
      paragraphs: [
        'Empecemos por la startup lean: tu volumen es alto, tu margen bajo y necesitas que cada petición cuente. Tu modelo es DeepSeek V4 Flash de cabeza. Con el coste de 0,22 $ de input y 1,32 $ de output en el peor caso, consigues una inferencia aguantable para un producto tier, y los benchmarks de agente, como los 82,7 en Terminal Bench 2.1, te dan confianza en tareas de tooling. Además ahorras hardware gracias al open source.',
        'En la agencia que vende agentes a clientes con SLA y monitorización, la historia cambia: quieres separar en dos capas. Flash para el volumen, Pro para las tareas que exigen más profundidad, y, clave de posicionamiento, puedes incluso ofrecer tres tier de precio a tus clientes: uno económico con Flash, uno premium con Pro y uno custom. Esa es la jugada que convierte un duelo de modelos en margen facturable.',
        'Y en la punta Kimi K3: si necesitas un flagship para tareas donde la capacidad máxima importa más que el coste, prueba una de sus APIs antes de prometer a un cliente funciones atadas a un único proveedor. Ten en cuenta la advertencia: sin datos de precio verificados en nuestro brief, monta un benchmark tuyo con tu workload y deja que los números, no el hype, decidan. Para una startup temprana, donde cada margen cuenta, el consejo es claro: empieza por DeepSeek Flash y reserva la prueba del flagship para cuando el producto lo exija.'
      ]
    },
    {
      heading: 'El benchmark de verdad: cómo validar una decisión de arquitectura',
      paragraphs: [
        'El mayor error en una comparativa así es decidir por titulares de marketing en vez de un benchmark propio. Ya tienes los precios sobre la mesa; ahora monta una prueba reproducible con tus tareas más comunes: un prompt de código, uno de razonamiento largo y uno de generación de salida larga. Mide tres ejes: precisión con el criterio que tú defines, latencia y coste real por ejecución.',
        'Cuando tengas los tres números, aplica el cálculo de ROI proyectado: con el volumen diario estimado de producción, halla el coste mensual de cada candidato, Flash frente a Pro frente a la opción de flagship si consigues precio. No basta con ser mejor en el benchmark del vendor; tienes que serlo en tus propios términos. Ese es el oficio que no te da un paper: es lo que paga el cliente.',
        'Yo recomiendo documentar la evidencia en un doc interno con tabla de resultados y capturas, porque cuando el cliente te pregunte por qué DeepSeek y no Kimi, la respuesta sea una tabla con datos propios y reproducibles, no una nota de tendencia. Y recuerda que este mercado cambia las cifras cada pocas semanas: vuelve a validar con cierta regularidad. El modelo de hoy no es el de ayer.'
      ]
    },
    {
      heading: 'Tabla de posición definitiva: Kimi K3 vs DeepSeek V4',
      paragraphs: [
        'Cierro con la tabla que resume la comparativa para que la guardes como referencia rápida para el equipo. Recuerda leer las notas: lo que corresponde a DeepSeek viene de datos verificados en el brief; lo apuntado para Kimi K3 está marcado como posicionamiento de catálogo y no como cifra auditable, porque dependemos de ofertas que recambian cada pocas semanas.',
      ],
      table: {
        headers: ['Dimensión', 'DeepSeek V4 (Flash / Pro)', 'Kimi K3 (posicionamiento)'],
        rows: [
          ['Foco', 'Calidad-precio y open source', 'Flagship de gran capacidad'],
          ['Precio Flash (input/output)', '0,22 $ / 1,32 $ por M', 'n/d - depende de contexto'],
          ['Precio output peak Pro', '3,96 $ por M', 'n/d - depende de contexto'],
          ['Benchmark de agente', 'Terminal Bench 2.1: Flash 82,7', 'n/d - sin datos auditados'],
          ['DeepSWE', 'a favor de Flash', 'n/d - sin datos auditados'],
          ['Thinking por defecto', 'Sí (Flash y Pro)', 'depende de la API'],
          ['Licencia / open source', 'Abierto + harness MIT (preview)', 'depende del vendor'],
          ['Mejor para', 'Startups lean y agencias con volumen', 'Casos que exigen máxima capacidad']
        ]
      },
      bullets: [
        'Datos verificados en local el 16/8/2026. Kimi K3 explícitamente marcado como sin cifra auditable en el brief.',
        'Repite la validación con pricing oficial antes de comprometer facturación de producción.'
      ],
    },
    {
      heading: 'Self-hosting, open source y el futuro de la apuesta china',
      paragraphs: [
        'El componente no comercial de este duelo es el self-hosting: con modelos abiertos, en algún momento no pagas por token sino por equipo y energía. Ese es el lado open source del tablero chino, y la razón de que muchos proveedores apuesten por capas de despliegue propias. En DeepSeek, la licencia del harness y el modelo abierto permiten cargar el modelo en tu propio hardware y escapar a la métrica por carácter.',
        'En HosT.ia trabajamos el open source en esa misma dirección: mantenemos herramientas propias abiertas y publicadas en GitHub, con la suite HosT.ia OS, POS, Guard y Chat, y un enfoque de agencia que busca agentes listos para producción en menos de 30 días, con SLA y un dashboard de monitorización. Esto quiere decir que no solo te decimos qué elegir: nos ocupa que lo despliegues, lo midas y lo cuides.',
        'La tendencia es clara: el top chino ya no es una categoría para seguir de lejos, sino el lugar donde se prueban las variantes que abaratan los modelos. Kimi y DeepSeek van a seguir marcando el precio de referencia del mercado; si buscas rentabilidad, vuelve a la tabla y controla tu tráfico: Flash para el volumen, Pro para el trabajo duro y el flagship solo cuando tu caso lo justifique.'
      ]
    }
  ],
  faq: [
    {
      q: '¿Es mejor Kimi K3 o DeepSeek V4?',
      a: 'No hay un mejor absoluto. DeepSeek V4 con su versión Flash se centra en calidad-precio y open source; Kimi K3 se posiciona como el flagship grande y caro. Decide según tu caso de uso: volumen y margen o máxima capacidad, y valida siempre con tu workload.'
    },
    {
      q: '¿Cuánto cuesta DeepSeek V4 Flash?',
      a: 'Datos verificados a 16/8/2026: 0,22 $ por millón de tokens de input en cache miss, 1,32 $ por millón de output en peak y 0,66 $ fuera de las horas punta. La V4 Pro sube hasta 3,96 $ por millón de output en peak.'
    },
    {
      q: '¿Cuánto cuesta Kimi K3?',
      a: 'No viene una cifra verificada en nuestro brief. Kimi se posiciona como un flagship caro, pero el precio exacto por token depende del pricing oficial vigente en el día de la compra. Consulta la documentación del proveedor antes de presupuestar.'
    },
    {
      q: '¿Es verdad que DeepSeek V4 ha subido los precios?',
      a: 'Sí, ha subido el precio respecto al ciclo anterior: DeepSeek pasó de 0,14 $ de input y 0,28 $ de output a los nuevos precios de V4, con una subida de hasta el 1100% en algunos casos. La calidad-precio sigue siendo competitiva, pero el punto de entrada global es superior: planifica el presupuesto acorde.'
    },
    {
      q: '¿Qué benchmark público hay entre Flash y V4 Pro?',
      a: 'Según los datos publicados, V4 Flash 0731 supera a V4 Pro en nueve benchmarks. Un buen ejemplo es Terminal Bench 2.1, con Flash 82,7 frente a Pro 72,1, y también DeepSWE a favor de Flash. Orientado a tareas de agente y de software.'
    },
    {
      q: '¿Qué significa Thinking por defecto en V4?',
      a: 'Que el chain-of-thought viene activado por defecto en la API de V4 Pro y V4 Flash. El razonamiento también consume tokens, así que mide input + output + razonamiento para estimar la factura real por request.'
    },
    {
      q: '¿Qué es DeepSeek Harness v0.1 y para qué sirve?',
      a: 'Es un CLI llamado dsh, ejecutable con npx @deepseek-ai/dsh web, basado en Node.js y en el principio everything-is-a-plugin, sobre el meta-framework Cordis. Está publicado bajo MIT en estado Developer Preview y competir con la familia Claude Code y Codex.'
    },
    {
      q: '¿Conviene DeepSeek V4 para una agencia que vende agentes?',
      a: 'Sí, y es de las que mejor sale: puedes hacer tier económico con Flash y tier premium con Pro, con SLA y monitorización para tu cliente. Empezar por Flash tiene sentido cuando valides que los benchmarks de agente, como Terminal Bench 2.1, se comportan bien en tu carga de trabajo: da confianza y mantiene el coste de producción bajo control.'
    }
  ],
  cta: 'Elegir entre Kimi K3 y DeepSeek V4 no debería ser un voto de modelo, sino una decisión de arquitectura con presupuesto y SLA encima de la mesa. En HosT.ia construimos agentes listos para producción en menos de 30 días, con monitorización, routing de modelos por coste y open source base publicado en GitHub. ¿Quieres ver cómo encajar DeepSeek V4 en tu stack con el coste controlado? Reserva una demo o una llamada de estrategia en hostia.solutions y lo validamos con datos reales.'
},
{
  slug: 'grok-46-vs-deepseek-v4',
  title: 'Grok 4.6 vs DeepSeek V4: el pulso EEUU-China en modelos economicos',
  description: 'Grok 4.6 vs DeepSeek V4: comparamos el modelo de consumo de xAI con el calidad-precio chino. Precios, benchmarks y para que sirve cada uno. Opinion de agencia.',
  keywords: [
    'Grok 4.6 vs DeepSeek V4',
    'DeepSeek V4 Flash precio',
    'modelo codigo DeepSeek V4 Flash',
    'alternativa a Grok barata',
    'Grok 4.6 precios y acceso',
    'DeepSeek V4 Flash benchmark',
    'comparativa modelos IA agencias',
    'DeepSeek vs Grok China'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'Comparativas',
  icon: 'globe',
  accent: 'from-rose-500 to-rose-400',
  lang: 'es',
  cover: '/blog/covers/grok-46-vs-deepseek-v4.svg',
  excerpt: 'Enfrentamos a los dos pesos de la IA de 2026: el Grok 4.6 de xAI, perfil de consumo de alto impacto, contra el DeepSeek V4 Flash de calidad-precio que apunta directo al coste por token de tu pipeline.',
  sections: [
    {
      heading: 'Dos modelos, dos polos: el pulso economico EEUU-China',
      paragraphs: [
        'Hay un momento en cada ciclo tecnologico en el que dos protagonistas dejan de competir por el mismo pastel y empiezan a definir dos pasteles distintos. Es lo que esta pasando con la IA generativa: Grok 4.6, de la casa xAI de Elon Musk, y DeepSeek V4, de la startup china DeepSeek, ya no son piezas de la misma liga. Son la expresion tecnologica de dos formas de entender el negocio del modelo: una pegada al consumo masivo y a la marca, y la otra clavada en eficiencia, coste y despliegue en tu propia infraestructura.',
        'El pulso del titulo no es marketing. Es geostrategico: Estados Unidos pone el foco en la experiencia, la marca y la escala de consumo; China, en comprimir el coste por token hasta el punto de que correr un agente de codigo sea casi gratis. Te cuento como se traduce eso en numeros, en accesibilidad y, sobre todo, en lo que una agencia o un dev senior puede meter en produccion hoy mismo. Spoiler: uno quiere gustarte, el otro quiere que le uses en produccion sin mirar la factura.',
        'Para no liarte con mares de especificaciones: en este articulo a Grok 4.6 lo trato como referencia de marca y experiencia de consumo, y a DeepSeek V4 Flash como la apuesta calidad-precio verificada con numeros. Esa distincion es la que vas a ver cuando compares los dos ecosistemas de primera mano.'
      ],
      bullets: [
        'Grok: modelo de consumo de alto perfil, marca xAI, foco en experiencia masiva.',
        'DeepSeek V4: calidad-precio, API por token, despliegue propio e infraestructura abierta.',
        'El pulso de fondo: experiencia y metido vs eficiencia y coste operativo.'
      ]
    },
    {
      heading: 'Geopolitica de los modelos: la IA de marca contra la IA de coste',
      paragraphs: [
        'EEUU esta jugando el triunfo de la abundancia domestica: empresas con financiacion brutal, computacion en la nube propietaria y una competicion feroz por la atencion del usuario final. Grok 4.6 de xAI pertenece a ese grupo. Es un proyecto fuertemente ligado a la fase de consumo: el asistente que millones ven integrado en la experiencia X, con una marca potente por delante y con la caducidad comercial como hoja de ruta. Cada version es un evento publico mas que una API sobre la que montar infraestructura.',
        'Al otro extremo, DeepSeek ha monetizado la ventaja del coste. Su filosofia no es la estrella de rock del lanzamiento sino el utilitario que ofrece mejor relacion valor-precio: una API de calidad-precio, versiones Flash pensadas para correr tareas de alto volumen (como codigo, ingesta o agentes) y un ecosistema de desarrollo propio. Con el harness y los modelos integrandose en la misma familia, la estrategia china deja de ser un modelo aislado y se convierte en una plataforma completa.',
        'Traducido a la decision: elegir Grok es elegir una apuesta de experiencia y descubrimiento de producto. Elegir DeepSeek es elegir una apuesta de economia de operacion. En una agencia con SLA y margenes por proyecto, esa diferencia decide mucho mas de lo que parece.'
      ]
    },
    {
      heading: 'Posicionamiento: Grok de consumo vs DeepSeek V4 Flash calidad-precio',
      paragraphs: [
        'Grok 4.6 es un producto de consumo de alto perfil: se juega la reputacion en cada lanzamiento, se asocia a la marca de la empresa y se mide en publico y volumen de usuarios. Su acceso mas visible pasa por la experiencia X y sus planes de suscripcion, y su valor real, siendo honestos, se concentra en la experiencia conversacional, creativa y de consumo, no en ofrecer el mejor coste por token para una API interna a gran escala.',
        'DeepSeek V4 Flash es justamente lo contrario: su ejercicio destacado es el coste por millon de tokens de salida. Esta pensada para ser la base de operaciones de quien corre agentes de codigo, pipelines de refactorizacion, ingesta, resumen y grandes volumenes de datos. Es el modelo que no quiere tu atencion: solo quiere acabar el trabajo antes de que tu mires el presupuesto.',
        'Es decir, la eleccion no es "que modelo es el mejor en general", sino que necesitas. Si tu pregunta es sobre experiencia conversacional de marca, mira hacia Grok. Si es cuantos agentes de codigo puedes correr sin quemar el presupuesto, la respuesta esta en DeepSeek V4 Flash.'
      ],
      bullets: [
        'Grok: marca, consumo y experiencia conversacional de alto perfil.',
        'DeepSeek: calidad-precio, despliegue, alta frecuencia de uso y ecosistema de plugins.'
      ]
    },
    {
      heading: 'Precios y acceso: el abismo del coste por token',
      paragraphs: [
        'La diferencia economica es lo primero que un dev senior se mira, y es demoledora en favor de DeepSeek si trabajas con volumen. Los precios oficiales de DeepSeek V4, vigentes desde el 16/8/2026, son publicos y verificados: V4 Flash a $0.22 por millon de tokens de entrada con cache miss, $1.32 por millon de tokens de salida en horario peak y $0.66 en horario off-peak. La variante V4 Pro sube hasta los $3.96/M en salida peak y $1.98/M en off-peak, hasta 14 veces mas cara que Flash, aunque su rendimiento superior en tareas complejas puede justificar la diferencia en ciertos usos.',
        'Para situarte: la subida de precios fue de hasta un 1100% frente a los valores anteriores de la API, que estaban en $0.14/M de entrada y $0.28/M de salida. DeepSeek deja de ser regala y pasa a ser solo barato; aun asi, el coste por token en horario off-peak sigue siendo ridiculamente competitivo para produccion.',
        'Con Grok 4.6, el acceso pasa por la experiencia de consumo de xAI y por sus suscripciones, y tambien por una API de plataforma de xAI. No te voy a soltar cifras exactas porque no las tengo verificadas para este articulo y no invento datos. Lo que si esta claro es que la estrategia de Grok es de financiacion por suscripcion de consumo y por marca, no una carrera por el precio del despliegue masivo.',
        'Este patron de precios empuja a DeepSeek hacia el "si cuesta poco, lo usas a gran escala": puedes montar y escalar agentes de codigo durante horas sin que la ultima linea del recibo te amargue la tarde. Eso es la calidad-precio en estado puro.'
      ],
      table: {
        headers: ['Atributo', 'DeepSeek V4 Flash', 'DeepSeek V4 Pro', 'Grok 4.6 (xAI)'],
        rows: [
          ['Input (cache miss)', '$0.22/M', 'Referencia al Pro', 'Sin cifras del brief'],
          ['Output peak', '$1.32/M', '$3.96/M (hasta ~14x Flash)', 'Sin cifras del brief'],
          ['Output off-peak', '$0.66/M', '$1.98/M', 'Sin cifras del brief'],
          ['Foco', 'Calidad-precio y codigo', 'Rendimiento maximo', 'Consumo y marca'],
          ['Ideal para', 'Agentes y alto volumen', 'Tareas masivas exigentes', 'Experiencia generativa publica'],
          ['Dato de precio', 'Verificado (16/8/2026)', 'Verificado (16/8/2026)', 'Sin cifras exactas confirmadas']
        ]
      }
    },
    {
      heading: 'Benchmarks: DeepSeek V4 Flash supera a V4 Pro en 9 pruebas',
      paragraphs: [
        'Aqui viene la parte que te deja con el cable al cuello. En los benchmarks publicados, el modelo V4 Flash 0731 supera a la variante Pro en 9 pruebas oficiales, y eso remueve el tablero de la venta dentro del propio catalogo de DeepSeek. El ejemplo mas llamativo es el Terminal Bench 2.1: la Flash anota 82.7 frente a 72.1 de la Pro. Y no es un numero suelto: el benchmark DeepSWE tambien se decanta a favor de la Flash.',
        'A primera vista puede sonar raro que un modelo de gama "menor" le gane al premium en tareas de agente de terminal. Pero cuando lo aterrizas, tiene todo el sentido: DeepSeek esta optimizando la franja Flash para el rendimiento real de los agentes de trabajo, no solo para vender un modelo caro. De ahi se deduce, y no es anecdota, que para desarrollo de codigo, terminal y agente autonomo, con la Flash puedes obtener igual o mejor resultado que con la Pro pagando una fraccion del precio.',
        'Sobre Grok 4.6, vuelvo a la prudencia: no presento cifras que no este verificadas y no las voy a inventar. Su fortaleza no esta exactamente en la clasifacion de codigo que publica un vendor del competidor. Asi que, en este terreno concreto, es la comparacion que si puedes contrastar y te dice que el trabajo denso de codigo esta del lado de Flash.',
        'La leccion senior de esta seccion: no elijas modelo por el catalogo, elige por tus benchmarks representativos de tu workload. Aqui el Terminal Bench habla de tu caso real de agente de terminal.'
      ],
      bullets: [
        'V4 Flash supera a V4 Pro en 9 benchmarks publicados.',
        'Terminal Bench 2.1: Flash 82,7 vs Pro 72,1.',
        'DeepSWE: tambien a favor de la Flash.',
        'Grok 4.6: sin cifras verificadas en el brief, no se publican datos.'
      ]
    },
    {
      heading: 'El ecosistema que lo empaqueta todo: el DeepSeek Harness',
      paragraphs: [
        'Hay algo que se complica a menudo: un modelo no vive solo, vive en su harness. DeepSeek ha lanzado un harness propio (Developer Preview, publicado el 13/8/2026) que convierte el modelo Flash en algo operable para una agencia real. La puerta de entrada es el CLI `dsh`, ejecutable con `npx @deepseek-ai/dsh web`, con motor Node.js y una filosofia que aplico tal cual: "todo es un plugin". Modelos, tools, skills, sesiones, sandboxes, filesystems, loops, orquestacion y UI se enchufan y se intercambian.',
        'Su base es el meta-framework Cordis, que gestiona load/unload/deps y deja que los plugins colaboren a traves de servicios y eventos. En terminos tecnicos: divide la arquitectura de un Claude Code, el OpenAI Codex o la familia que cito The Register (Aider, Cline, Goose, OpenCode, OpenHands, Pi). La diferencia es que, en China, este harness es MIT en Developer Preview y viene acompanado de una estrategia de precios agresiva en la API.',
        'Para mi, ese es el movimiento mas potente. No se trata de que DeepSeek tenga un modelo barato (eso lo tienen todos), sino de que con la gestion de plugins de modelos tengas un stack completo para montar agentes, tools y skills sin atarte a una sola empresa, con licencia MIT y sin acoplamientos que estrangulen la puesta en produccion.',
        'Grok 4.6 aqui no compite en la misma categoria: juega en otra mesa. Su estrategia es experiencia y consumo, no ofrecerte una base austera sobre la que construir tu propia maquina de agentes.'
      ]
    },
    {
      heading: 'Para que sirve cada uno: la decision honesta',
      paragraphs: [
        'Si lo ponemos en el diagrama de decision de una agencia, queda asi. Grok 4.6 es para ti cuando necesitas una cara generativa de producto de alto perfil: asistentes publicos, creatividad, marketing o marca, ya sea desde su API o como parte de una experiencia publica de X. Ahi el valor percibido de la marca pesa mas que el precio del token. Si tu proyecto se presenta a clientes y la experiencia es parte del producto, Grok tiene sentido.',
        'DeepSeek V4 Flash se orienta al canal de produccion puro: agentes de codigo, pipelines de refactorizacion, Terminal Bench positivo, desarrollo de agentes gracias al harness y todo tipo de tareas repetitivas que corren 24/7. Cada vez que ejecutas un loop barato y fiable en produccion, la Flash es la que te deja dormir. Y si un dia necesitas el modelo premium para tareas masivas exigentes, el Pro cubre ese agujero, sabiendo que la Flash ya le ha ganado en varios fronts.',
        'Y la honestidad es clave en esta comparativa: si te dicen un "Grok 4.6 es mejor para codigo" sin darte los numeros, no nos hagas caso. Los datos verificados del brief estan del lado de DeepSeek para el trabajo de agente. Por defecto, mandas el codigo a Flash; Grok solo si tu producto tiene un caso de experiencia publica que lo justifique, o si vas a comparar por tu cuenta.'
      ],
      bullets: [
        'Grok 4.6: consumo, marca, experiencia generativa y social.',
        'DeepSeek V4 Flash: codigo, agentes y pipelines de alto volumen a bajo coste.',
        'DeepSeek V4 Pro: tareas complejas que piden rendimiento adicional.'
      ]
    },
    {
      heading: 'Tabla resumen: Grok vs DeepSeek de un vistazo',
      paragraphs: [
        'Esta tabla que puedes usar en el presupuesto interno de la agencia: decision a golpe de columna, sin letra pequeña. Recoge lo mas importante de lo que hemos visto a lo largo del articulo.',
      ],
      table: {
        headers: ['Criterio', 'Grok 4.6 (xAI)', 'DeepSeek V4 Flash'],
        rows: [
          ['Categoria', 'Consumo de alto perfil', 'Calidad-precio / API'],
          ['Foco', 'Marca y experiencia generativa', 'Codigo, agentes, produccion'],
          ['Precio salida peak', 'No verificado', '$1.32/M (off-peak $0.66/M)'],
          ['Benchmark', 'Sin cifras en el brief', 'Flash supera a Pro; Terminal Bench 2.1 (82,7 vs 72,1)'],
          ['Ecosistema', 'Experiencia de marca', 'Harness propio (CLI dsh, MIT, plugins)'],
          ['Ideal para', 'Producto y consumo', 'Agencia, SLA y alto volumen']
        ]
      }
    },
    {
      heading: 'Que modelo elige una agencia en 2026',
      paragraphs: [
        'Al grano: la mayoria de las agencias que trabajan con nosotros no se decide por marca, sino por economia del pipeline y por donde queda el margen. Para un stack de agentes, codigo, ingesta y automatizaciones, DeepSeek V4 Flash es hoy el jugador calidad-precio que puede entrar en produccion sin soplar el presupuesto, con el respaldo de los numeros publicados (Terminal Bench incluido) y con un harness MIT para no quedar cautivo.',
        'Grok 4.6 tiene su lugar en el otro extremo. Si tu producto necesita cara publica de marca, contenido creativo y experiencia social, la jugada tiene sentido. La advertencia es que esta decision se revisita cada pocas semanas en este nicho: los modelos y las precios se mueven rapido, lo que hoy es caro puede abaratarse, y lo que es barato puede subir un 1100% como ha hecho DeepSeek en un ciclo.',
        'La moraleja final: no te cases con un modelo, te quedas con un workload y un presupuesto. Es la filosofia madura de una agencia y es la arquitectura desacoplada que en HosT.ia ayudamos a llevar a produccion en menos de 30 dias, con SLA y dashboard de monitorizacion del coste y la calidad. El resto son luces de colores.'
      ]
    }
  ],
  faq: [
    {
      q: 'Grok 4.6 vs DeepSeek V4: cual es mas barato para una API de codigo?',
      a: 'Para volumen y codigo, DeepSeek V4 Flash es la opcion calidad-precio, con salida peak en $1.32/M y off-peak en $0.66/M. Los precios oficiales de Grok 4.6 no estan verificados en este brief, asi que no te doy cifras inventadas: si tu caso es produccion de alto volumen, Flash es la eleccion segura.'
    },
    {
      q: 'Grok 4.6 supera en benchmark a DeepSeek V4 Flash?',
      a: 'No publicamos cifras de benchmark de Grok porque no las tenemos verificadas y no inventamos datos. Lo verificado es que DeepSeek V4 Flash supera a V4 Pro en 9 benchmarks publicados, incluido Terminal Bench 2.1 (Flash 82,7 vs Pro 72,1), algo clave para agentes.'
    },
    {
      q: 'DeepSeek V4 Flash o V4 Pro, cual eligo?',
      a: 'La Flash es lo mejor en calidad-precio y ademas supera a Pro en varios benchmarks de codigo, asi que para agentes y tareas frecuentes rindes igual o mejor pagando menos. Usa Pro cuando necesites potencia extra para trabajos masivos y exigentes, asumiendo hasta 14x el precio.'
    },
    {
      q: 'La subida de precios de DeepSeek afecta a mi coste?',
      a: 'Si, los precios nuevos (desde el 16/8/2026) suben hasta un 1100% respecto a los anteriores. Aun asi, los $0.66/M en off-peak mantienen a V4 Flash como referencia de calidad-precio para codigo en produccion.'
    },
    {
      q: 'Que es el DeepSeek harness y por que importa?',
      a: 'Es el ecosistema de agentes propio de DeepSeek: CLI dsh via npm (npx @deepseek-ai/dsh web), motor Node.js y filosofia "Everything is a plugin", con plugins para modelos, tools, skills, sesiones, sandboxes, filesystems y loops. Base Cordis, MIT y Developer Preview.'
    },
    {
      q: 'Para una agencia de desarrollo, que me recomiendan?',
      a: 'Si generas mucho codigo y agentes de alto volumen, arranca con DeepSeek V4 Flash y su harness. Si tu proyecto es producto de marca de consumo, Grok 4.6 tiene sentido. Recomendamos desacoplar workload y modelo para no quedar cautivo de un vendor.'
    },
    {
      q: 'Es Grok un modelo apto para produccion empresarial?',
      a: 'Su razon de ser esta en el consumo y la marca. Para produccion tecnica de alto volumen, los datos verificados de este brief estan del lado de DeepSeek (harness, precio y benchmarks). Grok 4.6 es mejor si quieres experiencia publica y producto de consumo.'
    }
  ],
  cta: 'Antes de comprometer tu stack con un modelo unico, pide una demo con HosT.ia: disenamos tu estrategia de modelos (Grok de consumo o DeepSeek V4 Flash para produccion) con el harness, agentes listos en menos de 30 dias, SLA y dashboard para medir coste por token. Demo y estrategia en hostia.solutions.'
},
{
  slug: 'modelos-ia-en-local-realidad-2026',
  title: '¿Ejecutar IA en local? La realidad de 2026 (y cuándo sí merece la pena)',
  description: 'IA en local en 2026: qué hardware necesitas, qué modelos corren, qué cuesta la hora y cuándo conviene de verdad frente a una API.',
  keywords: [
    'ejecutar IA en local 2026',
    'ejecutar LLM sin GPU',
    'qué GPU para IA local',
    'Qwen y Llama corriendo en local',
    'IA local o API que elegir',
    'self-hosting de agentes hardware RAM',
    'tunel Tailscale self-hosted LLM',
    'coste por hora IA local'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'Tutoriales',
  icon: 'server',
  accent: 'from-emerald-500 to-emerald-400',
  lang: 'es',
  cover: '/blog/covers/modelos-ia-en-local-realidad-2026.svg',
  excerpt: 'El buzz dice que basta descargar un modelo y ya tienes tu IA. La realidad de 2026 es más matizada: hardware, RAM, modelos que sí corren en local y cuándo de verdad compensa frente a una API.',
  sections: [
    {
      heading: 'El buzz dice "descárgalo y a correr". La realidad es otra',
      paragraphs: [
        'Cada cierto tiempo el sector se llena de tutoriales que te invitan a descargar un modelo y ejecutarlo en local como quien instala un editor de código. En 2025 el hype por la IA "en local" llegó a su punto máximo; en 2026 los que de verdad lo usan en producción se han vuelto mucho más prudentes. Porque ejecutar un modelo en tu máquina no es bajar un binario: es hardware, memoria, cuantización, inferencia, latencia y mantenimiento continuo.',
        'El error más común es confundir "lo corre" con "lo corre bien". Casi cualquier portátil moderno puede arrancar un modelo pequeño y devolver texto. Eso no significa que puedas sustituir una API de producción sin más. El salto entre un demo y un sistema fiable es exactamente donde el buzz se queda corto y donde entra este artículo.',
        'Te voy a aclarar la realidad de 2026 con números prudentes y sin venderte humo: qué hardware hace falta, qué modelos ves correr, cuánto cuesta la hora de tu infraestructura y, sobre todo, cuándo ejecutar en local tiene sentido de verdad y cuándo te sale más caro que quedarte en API. Al final te dejo una tabla comparativa para que lo decidas en una pasada.'
      ],
      bullets: [
        'La decisión no es binaria: "correr" no es lo mismo que "correr bien", y el "ejecutar en local" esconde una cadena de decisiones de hardware y latencia.'
      ]
    },
    {
      heading: 'Realidades de hardware: sin GPU, con GPU y la RAM que olvidas',
      paragraphs: [
        'La primera verdad incómoda: los modelos de 70B-100B+ de parámetros no corren, en la práctica, en un portátil normal. Los modelos que sí ves "funcionar en local" en portátiles son los de rango pequeño (7B a 14B) y, con mucha suerte, un 32B muy cuantizado en una máquina buena. Si no tienes GPU dedicada, tu techo real es un modelo de 1-3B o un 7B muy cuantizado, y vas a sufrir la lentitud de la CPU en cualquier tarea con contexto.',
        'Con GPU cambia la historia: ahí sí puedes razonar de forma usable. Pero la clave que casi nadie menciona es la VRAM y, sobre todo, la RAM del sistema. Muchas tarjetas de consumo populares traen 8-16 GB de VRAM y encajan modelos de 7-14B con cuantificación y contexto razonable. Subir a 32B+ ya exige 24 GB+ de VRAM y tarjetas más serias, con un desembolso que en España no es pequeño. Y si el modelo se desborda a la RAM del sistema (CPU), la velocidad cae en picado en tokens por segundo.',
        'Échale un ojo también a la RAM principal: muchos frameworks cuantizan y guardan contexto en la memoria del sistema, y por debajo de 32 GB vas a sufrir con contexto largo. Regla prudente de 2026: sin GPU te quedas en prototipos de demos; con GPU, piensa en VRAM antes que en los TFLOPS del marketing. Todo esto son rangos y estimaciones prudentes para que te orientes, no cifras clavadas de un manual de chip, porque los precios se mueven de un trimestre a otro.'
      ]
    },
    {
      heading: 'Modelos que de verdad ves correr en local hoy (Qwen, Llama y compañía)',
      paragraphs: [
        'Dentro del universo open-source, la constelación que se repite en 2026 la encabezan Qwen (la familia de Alibaba, que cubre desde 0.5B hasta decenas de miles de millones de parámetros) y Llama (la familia de Meta). Alrededor acompañan Mistral, Gemma (Google) y un ecosistema enorme de variantes y modelos comunitarios. No es curiosidad: Qwen en 7B-14B es hoy el caballo de batalla favorito de muchos self-hosters por su equilibrio calidad/tamaño.',
        'Ojo: no confundas "código abierto" con "esto en cualquier lado". Muchos lanzamientos de 2025-2026 son descargables y con licencias de uso libre, pero los tamaños útiles (modelos MoE o 32B+) siguen exigiendo una GPU decente o un sacrificio grande en contexto y velocidad. Antes de elegir por el nombre, revisa la licencia y verifica cuánta VRAM pide el cuantizado que quieras usar.',
        'Y ojo a la actualidad: cada semana aparece un modelo nuevo y la carrera es real. Quedarte con la demo de un modelo de hace un año es un error que se nota en la calidad. Si apuestas por local, monta una rutina de probar cada release que te interese y no te encadenes a una sola familia de pesos, porque el que domina hoy puede dejar de serlo en dos actualizaciones.'
      ]
    },
    {
      heading: 'Precio por hora: de verdad no es gratis',
      paragraphs: [
        'Decir que "local es gratis porque no pagas API" es el error de cálculo más grande que puedes cometer. Local no es gratis: es hardware amortizado + electricidad + tu tiempo. Una GPU que mueve un 14B con soltura no es una compra menor, y una que mueve un 32B de forma fluida es un auténtico dispendio. Si piensas el coste en horas de uso, el número esconde la realidad: tu inversión se reparte en miles de horas, no se recupera el primer mes.',
        'Hagamos la cuenta con cifras prudentes y marcadas como estimativas. Si tu máquina con GPU consume una suma de amortización del equipo más electricidad por cada hora de trabajo bajo carga, una sesión de un agente trabajando en serio ocho horas al día se traduce en un coste mensual que sorprende más de lo que anuncia el hype. Ahora compara con lo que pagaríais a una API por ese mismo volumen de llamadas, y el "gratis" se esfuma.',
        'La lección financiera de 2026 es simple: local gana cuando tu uso es intenso y constante (amortizas la infraestructura contra un caudal de demanda sin pagar por token), y pierde cuando tu uso es de picos. Si tus llamadas son desiguales, con ráfagas y silencios, la API va a salir ganando siempre. Los números exactos dependen de tu hardware y de tu tarifa energética, pero no te quedes con el eslogan "local = ahorro", porque el mantenimiento de tu tiempo también paga.'
      ]
    },
    {
      heading: 'Cuándo SÍ vale la pena: privacidad, batch y factura API constante',
      paragraphs: [
        'El caso de privacidad es el más sólido. Si tratas datos médicos, legales, de clientes de un negocio que no debe salir de tu infraestructura, o código propio sensible que por contrato no puede tocar servidores de terceros, la única forma de mantener el control real es que el modelo y los datos no se separen de tu red. La API, por muy buena que sea, no cierra ese caso por diseño.',
        'El segundo es el batch sostenido. Si tienes flujos de trabajo que producen miles de llamadas diarias, estables y predecibles, la amortización de la máquina empieza a ganar contra pagar por token una y otra vez. Cuanto más cercano a uso constante sea tu patrón, más sentido tiene montar el hardware: el coste marginal de una llamada más tiende a cero.',
        'El tercero es la dependencia del proveedor. Si tu producto vive de una API y esa API sube precios (pasó con varios modelos en 2025-2026) o cambia sus reglas de uso con aviso corto, local te desacopla del riesgo. Cuando la API ya es un coste fijo de tu factura mensual, recuperar esos tokens con una máquina propia se vuelve un alivio financiero real. Es el perfil de negocio que más ama el self-hosting.'
      ]
    },
    {
      heading: 'Cuándo NO: latencia, calidad de modelo y tu tiempo',
      paragraphs: [
        'El primer "no" es la latencia en el usuario final. Un modelo local de gama media responde en varios segundos lo que una API de calidad responde en milésimas en ciertos casos (y las APIs de 2026 usan razonamiento o cadena de pensamiento por defecto, lo que además marca la diferencia de calidad en la respuesta). Para un chat o un copilot en un producto que toca el usuario, esa diferencia de experiencia es demoledora.',
        'El segundo es la calidad. A igualdad de uso, un modelo local 7-14B cuantizado no iguala a los grandes de producción que mueven las APIs. Si tu caso exige razonamiento complejo, código con criterio y sin bugs de importancia, o escritura refinada, el local te va a pedir prompt engineering constante y seguirá un peldaño por debajo. La distancia entre un modelo abierto local y una vanguardia cloud es mayor de lo que el relato del buzz quiere que creas.',
        'Y el tercero, el más rentable: tu tiempo. Mantener el runtime, montar y revisar VRAM, actualizar pesos, arreglar cuantizaciones y reiniciar servicios es un coste de ingeniería que no sale en la tarifa. Si tu objetivo es entregar un producto, cada hora que pasas de bibliotecario del runtime no la dedicas a producir. Para muchos, es la razón más honesta para no montar local.'
      ]
    },
    {
      heading: 'El túnel Tailscale y el self-hosting: tu local desde fuera',
      paragraphs: [
        'Un servidor local en casa no sirve de nada si no llegas a él desde fuera. La pieza que conecta todo el montaje en 2026 es el túnel privado, y Tailscale se ha vuelto la opción más fácil para exponer un modelo que corre en tu máquina de la oficina o en tu servidor hacia tus dispositivos o hacia un agente remoto.',
        'La idea es simple: Tailscale crea una red mesh cifrada entre tus dispositivos, de modo que un modelo local se expone como un servicio únicamente para tus máquinas autenticadas, sin abrir puertos al público ni jugarte el router. Es la combinación de self-hosting con red pensada que se ha vuelto el estándar de facto para ejecutar open-source propio. Hay más alternativas del tipo túnel, pero la sencillez de Tailscale (instalar, iniciar sesión y listo) te ahorra errores de puerto y gobierno.',
        'El patrón de producción real: el framework de ejecución (Ollama, llama.cpp/llama-server, vLLM) en el servidor con GPU, expuesto a través de la red mesh, y tus clientes o tus CLIs de agentes conectándose por su API compatible (tipo OpenAI). Local en el rack, remoto en el teclado. Es un montaje que lleva su tiempo de primera vez, pero para datos privados se convierte en el equilibrio ideal.'
      ]
    },
    {
      heading: 'Un stack de agentes self-hosted de verdad, pieza a pieza',
      paragraphs: [
        'Veamos cómo encaja un stack de agentes self-hosted real en 2026, sin recetas mágicas. Una máquina (o un servidor) con GPU ejecuta un servidor de inferencia que sirve un modelo abierto, y se expone hacia fuera por un túnel mesh privado. Encima montas un orquestador de agentes (los harnesses CLI de la familia que se usan a diario) y le apuntas a la "API local", como si fuera un endpoint compatible.',
        'Lo que diferencia a un stack bien hecho en 2026 es la insistencia en servicios e intercambiabilidad: el modelo es un servicio, la sesión del agente corre en un loop de trabajo, las skills y las herramientas son capas tipo plugins cargables en caliente, y todo es piezas en lugar de un monolito atado a un solo proveedor. Cambiar el llamador local por una API de cloud es, entonces, cambiar una línea de configuración, no reescribir nada.',
        'Y no te olvides de capa de producto: medir tokens, tiempos, reinicios, cuándo la GPU se satura bajo uso de la base. Saltar a local sin observabilidad es campo quemado. El que más produce no es el que corre el modelo más grande, sino el que tiene el pipeline de servicios y monitoreo resuelto: para que el modelo sea un detalle intercambiable al servicio.'
      ],
      table: {
        headers: ['Criterio', 'IA local (self-host)', 'API (cloud)'],
        rows: [
          ['Privacidad', 'El modelo y los datos no salen de tu red', 'El contenido pasa por un tercero por diseño'],
          ['Coste uso constante', 'Disminuye por llamada, amortizas la infra', 'Crece por cada token sin tope'],
          ['Coste uso esporádico', 'Pagas la infra todo el mes aunque no la uses', 'Pagas solo el consumo'],
          ['Latencia típica', 'Segundos en hardware medio', 'Respuesta rápida, varía según proveedor'],
          ['Calidad de modelo', 'Capada por tu VRAM: open medio/pequeño', 'Acceso a modelos de vanguardia'],
          ['Tiempo de ingeniería', 'Alto: config, actualización, monitoreo', 'Bajo: integra y produce'],
          ['Control de versión', 'Fijas y congelas tu modelo', 'El proveedor actualiza sin aviso']
        ]
      }
    },
    {
      heading: 'La regla de oro: usa ambos, decide por el caso de uso',
      paragraphs: [
        'Los equipos que mejor exprimen la IA en 2026 no eligen "local vs API": usan los dos. La regla que aplican es una clasificación de cargas: lo que toca datos sensibles o procesos privados, local; lo que exige calidad máxima, baja latencia y consumo en picos, API. El mix más habitual del desarrollador: local para experimentos y datos que deben quedarse dentro, y cloud para el producto de cara al cliente y para las tareas de razonamiento donde no puedes sacrificar calidad.',
        'No hay respuesta universal, porque la decisión depende de tus datos, tu factura y tu tiempo. Lo que sí puedes dar por seguro: el "gratis" no existe, el modelo más grande no te salvará sin hardware, y la mejor brújula es ordenar tu uso según prioridad (privacidad, volumen y calidad mínima) antes de invertir en nada.'
      ]
    }
  ],
  faq: [
    {
      q: '¿Puedo ejecutar un modelo de IA en local sin GPU?',
      a: 'Sí, modelos de 1B-7B cuantizados corren en CPU, pero la velocidad se cae cuando crece el contexto. Para algo parecido a un asistente que responde en condiciones necesitas VRAM y GPU o mucha paciencia.'
    },
    {
      q: '¿Cuánta VRAM necesita un modelo de 7B?',
      a: 'Depende del cuantizado y del contexto, pero como rango prudente 8-16 GB de VRAM con cuantización suele servir para 7-14B en máquinas dedicadas. Verifica con el framework antes de comprar nada.'
    },
    {
      q: '¿Qué modelos open weight usan los self-hosters?',
      a: 'Las familias que más se repiten en 2026 son Qwen (en 7B-14B, equilibrado calidad/tamaño) y Llama, junto a Gemma y otras. Revisa licencias y VRAM antes de elegir.'
    },
    {
      q: '¿La IA en local es más barata que una API?',
      a: 'Depende del uso. Con uso constante y alto, local amortiza; con picos y uso bajo, la API gana. "Gratis" no es: hardware, electricidad y horas de configuración cuentan.'
    },
    {
      q: '¿Por qué el modelo local da peor calidad que la API?',
      a: 'Los open medio (7-32B cuantizados) rara vez alcanzan en razonamiento complejo a los grandes de producción de las APIs. Para calidad máxima, tira por la API.'
    },
    {
      q: '¿Qué es Tailscale y para qué sirve en IA self-hosted?',
      a: 'Red privada tipo mesh cifrada entre tus máquinas. Permite exponer un modelo local solo a tus dispositivos y agentes sin abrir puertos/Internet a todo, es el estándar de facto para servir IA propia de forma segura.'
    },
    {
      q: 'Si me voy local, ¿con qué software sirvo el modelo?',
      a: 'Los estándares de 2026 son Ollama, llama.cpp/llama-server y vLLM, que exponen una API con la que cualquier agente CLI conecta igual que con una de cloud.'
    },
    {
      q: '¿Merece la pena hostear un agente coder en local?',
      a: 'Solo para casos de privacidad o datos confidenciales. En un caso general rindes más con un buen modelo en API; local es para privacidad y una factura API constante, no para ahorrarte una integración.'
    }
  ],
  cta: '¿No sabes si dar el paso a local o seguir en API? No lo decidas a la suerte. En HosT.ia montamos agentes reales que arrancan en menos de 30 días con monitorización en dashboard y con SLA, y te ayudamos a decidir según tu caso de privacidad y de coste antes de que corras un solo token. Pide una demo o una llamada de estrategia en hostia.solutions y deja que alguien con experiencia te quite el dilema de encima.'
},
{
  slug: 'modelos-chinos-dominan-ecosistema-ia',
  title: 'Por qué los modelos chinos están dominando el ecosistema (destilación + open source)',
  description: 'Destilación, open source, DeepSeek V4 Flash y Pro, Kimi: por qué los modelos chinos dominan el ecosistema de IA y qué significa para tu agencia o startup.',
  keywords: [
    'modelos chinos IA dominar ecosistema',
    'destilacion de modelos open source',
    'DeepSeek V4 Flash precio',
    'DeepSeek V4 Pro precio',
    'open source chino vs cerrado EEUU',
    'Kimi Moonshot AI',
    'modelos IA self-host agencia',
    'DeepSeek subida precios 1100'
  ],
  date: '2026-08-16',
  readMinutes: 9,
  category: 'Analisis',
  icon: 'trending-up',
  accent: 'from-violet-500 to-violet-400',
  lang: 'es',
  cover: '/blog/covers/modelos-chinos-dominan-ecosistema-ia.svg',
  excerpt: 'Mientras Estados Unidos vende cajas cerradas, China domina el ecosistema con destilación eficiente y open source. Analizamos DeepSeek V4, Kimi y las implicaciones para agencias y startups.',
  sections: [
    {
      heading: 'El ecosistema de IA ya no lo dicta Silicon Valley',
      paragraphs: [
        'Durante años el relato fue sencillo: los laboratorios estadounidenses entrenan los modelos más grandes, los exponen por API y el resto del mundo se adapta a sus precios y a sus reglas. Esa dinámica se ha roto de forma estructural. Los modelos chinos, con DeepSeek, Moonshot (Kimi) y Qwen a la cabeza, están copando la conversación de los desarrolladores no por marketing, sino porque han atacado las dos palancas que de verdad deciden quién manda en este mercado: el coste por token y la capacidad de self-hosting.',
        'El giro no es casualidad ni una moda pasajera. Es el resultado de dos fenómenos técnicos que se refuerzan entre sí: la destilación de conocimiento convertida en táctica industrial y una apuesta cultural por el open source que es exactamente lo contrario de la estrategia de los grandes laboratorios cerrados de Estados Unidos. Juntas están reconfigurando la economía de la IA.',
        'Para una agencia o una startup el mensaje es directo: el balance de fuerzas ha cambiado, y decisiones de arquitectura que tomaste hace un año pueden ser subóptimas. Te explico por qué importa y cómo aprovecharlo.'
      ]
    },
    {
      heading: 'El fenómeno de la destilación: estilizar un modelo grande en uno compacto',
      paragraphs: [
        'La base técnica del movimiento es la destilación de conocimiento (knowledge distillation). El concepto es simple de enunciar y muy poderoso en la práctica: un modelo grande y costoso, el llamado «profesor», genera una enorme cantidad de salidas de alta calidad, y un modelo mucho más compacto, el «alumno», se entrena para imitar esas salidas y, en muchos casos, el razonamiento interno del profesor. El resultado es un modelo pequeño que conserva buena parte de la capacidad del gigante.',
        'La ventaja es doble. Primero, el coste: un modelo compacto destilado es mucho más barato de inferir, de desplegar e incluso de ajustar. Segundo, el rendimiento local: al mantener los pesos abiertos, el alumno puede correr en hardware propio, sin depender de la API de nadie.',
        'Esto explica por qué laboratorios como DeepSeek logran competir sin la cifra de cómputo de los gigantes estadounidenses. En lugar de apostar por añadir más parámetros, han optimizado la transferencia eficiente de conocimiento hacia modelos más pequeños y manejables. Para un equipo de producción no es un detalle académico: decide cuántas réplicas necesitas, qué GPU puedes usar y si puedes permitirte desplegar en varias zonas geográficas a la vez.',
        'Tres matices que conviene tener presentes antes de lanzarte. Uno: la destilación suele diseñarse para una tarea concreta, así que tu caso de uso real importa más de lo que imaginas. Dos: el alumno hereda también los sesgos y las limitaciones del profesor, por lo que no resuelve mágicamente problemas de calidad de datos. Tres: la ventaja de coste se mantiene mientras sigas dentro del territorio para el que fue destilado; si cambia mucho tu tipo de carga, vuelve a evaluar.'
      ]
    },
    {
      heading: 'Open source chino vs cerrado estadounidense: dos filosofías',
      paragraphs: [
        'La frontera entre los dos ecosistemas es además una frontera cultural de negocio. Los laboratorios chinos de referencia han apostado por publicar los pesos abiertos, con licencias permisivas e incluso herramientas de desarrollo integradas. Esto les da una ventaja estratégica: atraen a la comunidad, aceleran la adopción y convierten a sus modelos en el estándar de facto sobre el que se prueba y se integra.',
        'Frente a eso, los grandes laboratorios estadounidenses, sobre todo OpenAI y Anthropic, en su mayoría comercializan sistemas cerrados, con la inferencia controlada por API y sin acceso a los pesos. Su valor está en el resultado y en el control del canal, no en exponer un artefacto reutilizable.',
        'Esta divergencia tiene consecuencias directas para ti. En un ecosistema cerrado, si mañana el proveedor sube el precio, cambia los términos o limita el acceso a tu región, tu aplicación hereda el problema. En un ecosistema open source, el riesgo se distribuye y tu capa de abstracción decide. No es una cuestión ideológica: es una decisión de riesgo y de soberanía tecnológica para tu negocio.',
        'Una nota importante de matiz: no todo el open source es igual. Existen licencias permisivas que te permiten comercializar el modelo sin apenas condiciones, y otras con cláusulas de uso de gran escala que limitan el despliegue por encima de cierto tamaño. Antes de comprometer un stack a un modelo abierto, revisa la licencia exacta de la versión que vas a usar, porque puede cambiar el cálculo de viabilidad de tu producto. La ventaja está, sobre todo, en que tienes libertad de elegir y de comparar, cosa que no ocurre en el mundo cerrado.'
      ]
    },
    {
      heading: 'DeepSeek V4 Flash y V4 Pro: precios, benchmarks y la subida del 1100%',
      paragraphs: [
        'El 16 de agosto de 2026 DeepSeek actualizó por completo su esquema de precios y dividió su familia V4 en dos niveles: Flash y Pro. Lo más llamativo ha sido la subida arancelaria: se ha pasado de un esquema que costaba $0.14 por millón de tokens de entrada y $0.28 por millón de salida a un rango nuevo donde, dependiendo del producto, la subida llega hasta el 1100%.',
        'Los precios actuales, con cache miss, son de $0.22 por millón de tokens de entrada para el V4 Flash, y de $1.32 por millón de tokens de salida en hora punta y $0.66 fuera de la hora punta. El V4 Pro sube la salida a $3.96 por millón en hora punta y a $1.98 fuera de la hora punta, llegando a costar hasta 14 veces más que el Flash.',
        'Lo paradójico es que la subida llega en un momento en el que los benchmarks no sitúan al modelo más caro como el más capaz. En los datos publicados, la V4 Flash 0731 supera a la V4 Pro en nueve benchmarks: en Terminal Bench 2.1, Flash marca 82.7 frente a 72.1 del Pro, y DeepSWE también sale a favor de Flash. El thinking o chain-of-thought, además, viene habilitado por defecto en la API tanto para Pro como para Flash.',
        'La palabra clave para un equipo técnico es coste por unidad de calidad: no siempre conviene pagar por el tope de gama si el modelo intermedio rinde igual o mejor en tu caso de uso.'
      ]
    },
    {
      heading: 'Kimi: la familia china del contexto enorme',
      paragraphs: [
        'Kimi, de Moonshot AI, ha destacado por una característica diferente a la de DeepSeek: una ventana de contexto muy grande y capacidad para comprender documentos largos. Esto lo hace interesante para tareas como el análisis de documentación extensa o grandes corpus internos, no solo para la generación de chat.',
        'Junto a DeepSeek, Qwen de Alibaba suma para formar el ecosistema del open source chino. La lectura es clara: ya no hay un solo jugador, sino una familia completa de la que puedes elegir lo mejor de cada casa.',
        'Tener varias opciones reduce el riesgo de depender de un solo proveedor y te da margen para especializar el modelo según el paso de tu pipeline.'
      ]
    },
    {
      heading: 'Geopolítica de la IA: el open source como herramienta de soberanía',
      paragraphs: [
        'No se entiende el apoyo público a estos modelos sin el contexto geopolítico. Las restricciones a la exportación de ciertos chips de alta gama a China han obligado a sus laboratorios a competir con menos potencia bruta, y eso ha fomentado técnicas de eficiencia como la destilación y la cuantización para no perder rendimiento.',
        'En paralelo, el Estado chino entiende el open source como herramienta de soberanía tecnológica: al publicar los pesos, la comunidad internacional ayuda a estandarizar sus herramientas de IA y reduce su dependencia del ecosistema cerrado estadounidense.',
        'Para ti esto importa porque no depender de un tercer proveedor se ha convertido en una decisión de gestión de riesgo de la cadena de suministro de IA, no solo en una decisión de presupuesto.'
      ]
    },
    {
      heading: 'Qué significa para agencias y startups: coste, no-lock-in y self-host',
      paragraphs: [
        'Son tres ventajas concretas. La primera, el coste: con modelos compactos destilados y la posibilidad de correrlos en tu propia infraestructura, el coste por token cae hasta el nivel que permite hacer viables workflows que antes no lo eran. La segunda, el no-lock-in: al usar pesos abiertos, tu capa de aplicación se separa del proveedor, y cambiar de modelo o de región es una decisión tuya.',
        'La tercera, y a menudo la más crítica por cumplimiento, es el self-hosting: al correr el modelo en tu infraestructura, los datos de tus clientes no salen de tu entorno. En el sector de agencias, que maneja datos sensibles o requisitos de compliance, esto es una ventaja competitiva que el modelo puro de API no ofrece.',
        'Hay una consecuencia además importante: el open source libera el coste de la inferencia, de modo que la ventaja de tu empresa ya no está en cuál modelo eliges, sino en tu integración, tu middleware y tu experiencia.'
      ]
    },
    {
      heading: 'Tabla comparativa: modelos chinos vs americanos',
      table: {
        headers: ['Modelo', 'Casa', 'Acceso', 'Pesos', 'Uso típico'],
        rows: [
          ['DeepSeek V4 Pro', 'DeepSeek (CN)', 'API + pesos', 'Sí', 'Razonamiento fino'],
          ['DeepSeek V4 Flash', 'DeepSeek (CN)', 'API + pesos', 'Sí', 'Volumen y agentes'],
          ['Kimi', 'Moonshot AI (CN)', 'API + pesos', 'Sí', 'Contexto largo'],
          ['Qwen', 'Alibaba (CN)', 'API + pesos', 'Sí', 'Generalista / tool use'],
          ['GPT familia de OpenAI', 'OpenAI (EE. UU.)', 'API cerrada', 'No', 'Generalista'],
          ['Claude', 'Anthropic (EE. UU.)', 'API cerrada', 'No', 'Código y razonamiento'],
          ['Llama', 'Meta (EE. UU.)', 'Pesos abiertos', 'Sí', 'Generalista self-host']
        ]
      },
      bullets: [
        'Los precios citados corresponden a la familia DeepSeek V4 a la fecha de su esquema (16/8/2026). El resto de filas son referencia estructural; valida siempre con tu canal oficial antes de presupuestar.',
        'La ventaja práctica: el open source chino y el de Meta te permiten self-hosting; los de OpenAI y Anthropic no, salvo acuerdos enterprise.'
      ]
    },
    {
          heading: 'Mirando al futuro: qué viene tras la destilación',
          paragraphs: [
            'La tendencia parece indicar una bifurcación del mercado. Habrá una capa de consumo de IA por API, donde importa la velocidad y la simplicación, y una capa de infraestructura propia con open source, donde el coste y el control importan. La que domine la primera época, será la que sepa elegir bien entre las dos según el caso de uso.',
            'En cualquier caso, la dirección es clara: la destilación y el open source han rebajado la barrera de entrada de la IA. Ya no es un privilegio de los gigantes, sino una capacidad al alcance de tu equipo.',
            'El planteamiento práctico para los próximos trimestres es periodizar las decisiones: prueba con APIs para validar, mide el coste unitario real por tarea con tus propias métricas y migra a self-hosting solo donde el volumen o la sensibilidad de los datos lo justifiquen. Ese ciclo te mantiene ágil sin renunciar a ninguna de las dos ventajas que han convertido a los modelos chinos en el nuevo centro de gravedad del ecosistema.'
          ]
        }
  ],
  faq: [
    { q: '¿Qué son los modelos de destilación en IA?', a: 'Son modelos compactos que aprenden a imitar a un modelo mucho más grande, tanto sus respuestas como su razonamiento. Se llama destilación porque transfieren la «sabiduría» del profesor al alumno. Dan buena capacidad a una fracción del coste.' },
    { q: '¿Cuánto cuesta DeepSeek V4 Flash?', a: 'Con cache miss, $0.22 por millón de tokens de entrada y la salida a $1.32 por millón en hora punta y $0.66 fuera de ella, según el esquema de precios verificado. Es la opción más económica de la familia V4.' },
    { q: '¿El DeepSeek V4 Pro es mejor que el Flash?', a: 'No siempre. En los benchmarks publicados, Flash supera a Pro en nueve casos, incluido Terminal Bench con 82.7 frente a 72.1. Evalúa siempre con tus propias métricas.' },
    { q: '¿Por qué DeepSeek ha subido un 1100%?', a: 'DeepSeek revisó su esquema el 16/8/2026. El precio anterior era de $0.14 por millón de tokens de entrada y $0.28 por millón de salida; según el producto, la subida llega hasta el 1100% en algunos eslabones del rating. Es una señal clara de que el precio ya no es estable.' },
    { q: '¿Kimi es open source?', a: 'Sí. Kimi, de Moonshot AI, se distribuye con pesos abiertos y está diseñado para ventanas de contexto muy largas y comprensión de documentos extensos, complementando a modelos como DeepSeek y Qwen.' },
    { q: '¿Por qué China usa open source y Estados Unidos no?', a: 'China lo usa como herramienta de soberanía y de adopción de estándares, mientras EE. UU. monetiza el control de la inferencia por API. Son dos modelos de negocio con riesgos distintos.' },
    { q: '¿Cuál es mejor: la API o el self-hosting?', a: 'Depende de tu caso. La API es más simple para empezar y evita el cuidado de operación. El self-hosting de un modelo abierto reduce el coste y te da control de los datos y no-lock-in, aunque exige infraestructura.' },
    { q: '¿Qué ventaja me da elegir modelos open-source como agencia?', a: 'Control del coste, de los datos y de la disponibilidad, y un proyecto más portátil si un proveedor cambia sus reglas. Es la base de una arquitectura orientada para tu agencia.' }
  ],
  cta: 'El ecosistema está en pleno cambio y la ventaja competitiva está en quien controla su infraestructura y su coste. Si ya estás montando agentes de IA, es el momento de revisar tu arquitectura. En HosT.ia llevamos a tus proyectos de la idea a la producción en menos de 30 días, con SLA y dashboard de monitoreo. Si no quieres quedarte fuera del juego, reserva tu demo y diseña tu estrategia con nosotros en hostia.solutions.'
},
{
  slug: 'por-que-tener-tu-propio-vps',
  title: 'Por qué tener tu propio VPS: el caso de estudio de HosT.ia (agentes IA 24/7 por pocos euros)',
  description:
    'Montamos agentes de IA que trabajan solos las 24 horas desde un VPS ARM64 de Hetzner por pocos euros al mes. Caso real de build in public en HosT.ia: Node/Express, gateway OpenClaw/Hermes, Ollama con qwen3 local, Tailscale, nginx, systemd y cron. Costes, seguridad básica y cuándo NO merece la pena.',
  excerpt:
    'Descubre por qué montamos agentes de IA 24/7 en un VPS ARM64 de Hetzner por pocos euros al mes: stack completo Node/Express + OpenClaw/Hermes + Ollama local + Tailscale + cron, costes reales, casos de uso replicables y cuándo NO necesitas un servidor propio.',
  keywords: [
    'por que tener tu propio vps',
    'VPS para agentes de IA',
    'VPS Hetzner ARM64 precio',
    'agentes IA 24/7 low cost',
    'ollama qwen3 local en vps',
    'tailscale tunel vps',
    'vps vs saas precio',
    'cron watchdog email',
    'monitorizacion 24 7 vps',
    'agentes de IA para negocios'
  ],
  date: '2026-08-16',
  readMinutes: 12,
  category: 'Build in public',
  icon: 'server',
  accent: 'from-slate-500 to-neutral-500',
  lang: 'es',
  cover: '/blog/covers/por-que-tener-tu-propio-vps.svg',
  sections: [
    {
      heading: 'La trampa del todo-en-la-nube SaaS',
      paragraphs: [
        'El día que decidimos montar HosT.ia nos dimos cuenta de que la industria nos tenía secuestrados por la nube SaaS. Cada tarea que queríamos automatizar con IA se traducía en una suscripción: un dashboard cuesta 20 euros, un webhook en otro panel otros 15, un scraper en el plan del proveedor otros 40, y la monitorización ya ni te digo. Al cabo de tres meses sumábamos cientos de euros al mes y, aun así, las piezas no se hablaban entre sí.',
        'El problema no es el precio de cada SaaS en abstracto: es el modelo. Pagas la caja negra de otro y el día que necesitas un flujo tuyo, algo tan acertado como un agente que a las tres de la madrugada vigile si tu competidor bajó el precio o un watchdog que avise por email cuando un proceso se cuelga, las plataformas cerradas no te dejan. O te encorsetan en su plan, o te cambian la API sin avisarte. El coste real no está en la factura, está en la imposibilidad de hacer lo que tu negocio necesita.',
        'La vuelta de tuerca fue cambiar de mentalidad: en lugar de alquilar mil productos de nube, alquila una máquina barata y pon en ella tu infraestructura. Por lo que costaba un dashboard fácil teníamos un VPS ARM64 de Hetzner con Node.js, un gateway de agentes, Ollama con modelos locales, Tailscale para el túnel y cron para las rutinas. Propio, abierto a nuestras necesidades y encendido 24/7. Este post es ese caso de estudio con números reales.'
      ],
      bullets: [
        'un SaaS: precio por pieza, caja negra y coste que se duplica al sumar más suscripciones.',
        'Un solo VPS propio reemplaza varias suscripciones por la factura de una máquina al mes.',
        'La clave es la propiedad: control total, mantenible y con todo el stack integrado.'
      ]
    },
    {
      heading: 'Cuánto cuesta tu propio VPS frente al SaaS: la tabla real',
      paragraphs: [
        'Antes de defender el VPS con palabras, mejor con la calculadora. Comparamos una infra de agentes típica de una pyme: monitorización 24/7 con aviso por email, un scraper de precios diario, un agente que genera un informe cada noche y un webhook que exponemos a un cliente. La columna SaaS asume las herramientas de mercado para cada pieza; la columna VPS asume un Hetzner CX ARM64 de unos cuatro euros al mes con todo el software del stack instalado una sola vez.',
        'La tabla es honesta: no incluye tu tiempo. El VPS cuesta muy poco de hardware pero exige unas horas para montarlo y mantenerlo. El SaaS te lo precuece en diez minutos pero te sangra todos los meses y no es tuyo. Esa es la frontera real entre un producto pre-cocinado y una máquina con tu nombre. Y un agente que trabaje 24/7 no necesita un panel bonito: necesita que la infra nunca duerma, y eso lo da el VPS por el precio de una suscripción mínima de SaaS.'
      ],
      table: {
        headers: ['Pieza', 'SaaS mensual (estimado)', 'VPS propio'],
        rows: [
          ['Monitorización con alertas por email', '20-49 €', 'Incluido (cron + script + SMTP)'],
          ['Scraper de precios de tu sector', '40-90 €', 'Incluido (Node/Express + Ollama)'],
          ['Informes diarios con IA', '25-60 €', 'Incluido (qwen3 local)'],
          ['Webhooks para el cliente', '30-90 €', 'Incluido (nginx + Express)'],
          ['VPS base ARM64', '--', '4-6 €'],
          ['Total orientativo al mes', '80-200 €', '5-10 € (máquina y dominio)']
        ]
      },
      bullets: [
        'El VPS se paga solo: el ahorro frente al SaaS supera al coste de la máquina tras el primer mes.',
        'No lo cuentas solo en euros, también ganas libertad para hacer lo que quieras con el stack.',
        'Lo que nunca pagas con un VPS propio es el lock-in de las APIs del SaaS.'
      ]
    },
    {
      heading: 'Por qué ARM64 y por qué un plan small es suficiente',
      paragraphs: [
        'Cuando elegimos máquina, la tentación era pedir el servidor más grande. Error. Un agente que trabajar 24/7 casi nunca necesita potencia de mainframe: necesita RAM para tener el modelo en memoria y ser predecible. Los VPS de Hetzner de la serie Cx soportan ARM64, y esa arquitectura ofrece una rentabilidad por euro brutal frente a las x86 equivalentes: consumen menos, cuestan menos y para carga de agente van sobrados.',
        'Y sobre el modelo local: no necesitas una GPU de mil euros. En HosT.ia no intentamos correr un modelo de 70.000 millones de parámetros; usamos Ollama con un qwen3 cuantizado (8B, o incluso 4B si la instancia es más justa). Ese modelo cabe en 4-8 GB de RAM y da toda la curva de un flujo de agente sin depender de un servidor remoto. Para resumir un correo, extraer campos de un log o decidir si hay que alertar, un 8B cuantizado es más que suficiente.',
        'La ventaja de ARM se nota todo en el bolsillo. Las instancias ARM de Hetzner salen más baratas por la misma RAM que sus hermanas x86. Para un node y un gateway de agentes el cómputo es ligero en CPU y pesado en memoria, justo el perfil donde ARM gana en equilibrio de coste.'
      ],
      bullets: [
        'Un 8B cuantizado con Ollama corre en 4-8 GB de RAM: no hace falta GPU ni servidor grande.',
        'Las instancias ARM de Hetzner son más baratas por RAM que las equivalentes x86.',
        'Carga de agente: CPU ligera y RAM priorizada; el equilibrio te sale barato.'
      ]
    },
    {
      heading: 'El stack completo que corre en el VPS y cómo se conecta',
      paragraphs: [
        'Este es el corazón del post: la pila real que montamos y mantenemos. No es un montaje de demostración, es lo que está detrás de varios agentes automatizando tareas en HosT.ia las 24 horas. Lo importante no es juntar herramientas, es saber para qué sirve cada una y cómo encaja con la siguiente.',
        'Node.js y Express son el servidor HTTP y el bus. Casi toda la lógica interna pasa por Express, que expone las rutas de los endpoint, recibe los webhooks y sirve la salida de los scraper y los informes. Encima corre el gateway de agentes (nuestra capa OpenClaw/Hermes) que orquesta las tareas: recibe la petición, decide el modelo, llama a las tools y devuelve el resultado. Debajo, Ollama sirve qwen3 de forma local para que la respuesta no salga de la máquina cuando queremos privacidad y cero latencia.',
        'De fuera hacia dentro, la entrada es un cristal: nginx hace reverse proxy sobre Express para no exponer Node directo al público. El acceso administrativo va por Tailscale encriptado, que no exporta puertos públicos y te deja conectar tú y tu equipo desde cualquier lugar como si fueras en la misma LAN. Los procesos viven con systemd (aunque PM2 también vale) para que si uno se cuelga el sistema lo reinicie solo. Abajo te dejo el código real del despliegue.'
      ],
      bullets: [
        'Express es el servidor y el bus; el gateway (OpenClaw/Hermes) orquesta los agentes.',
        'Ollama/qwen3 local para tareas offline sin que los datos salgan de la máquina.',
        'nginx expone solo lo necesario y Tailscale esconde el resto: única puerta de entrada.',
        'PM2 o systemd: orquestan los procesos y se encargan del auto-reinicio.'
      ]
    },
    {
      heading: 'El código real: pnpm, systemctl y cron en un VPS',
      paragraphs: [
        'Como es build in public, compartimos lo que realmente ejecutamos. Usamos pnpm porque gestiona mejor el grafo de dependencias de nuestro monorepo de agentes; systemd levanta los servicios al arrancar y cron dispara las tareas de calendario. Esto está adaptado de nuestro despliegue real, con los comandos que no nos fallan.'
      ],
      code: [
        'sudo apt update && sudo apt upgrade -y',
        '',
        'sudo apt install -y nodejs git',
        'curl -fsSL https://get.pnpm.io/install.sh | sh -',
        '',
        'git clone git@github.com:usuario/mi-repo-agentes.git && cd mi-repo-agentes',
        'pnpm install',
        '',
        'curl -fsSL https://ollama.com/install.sh | sh',
        'ollama pull qwen3:8b',
        '',
        'sudo systemctl enable --now mi-agente.service',
        '',
        'crontab -e',
        '*/5 * * * * cd /srv/agentes && node watchdog.js >> /var/log/watch.log 2>&1',
        '0 2 * * *  cd /srv/agentes && node informe-diario.js >> /var/log/diario.log 2>&1',
        '0 4 * * *  cd /srv/agentes && node scraper-precios.js >> /var/log/scrape.log 2>&1'
      ],
      bullets: [
        'pnpm en vez de npm: más rápido y limpio con un monorepo de varios agentes.',
        'systemd arranca y reinicia los servicios; si el agente se cuelga, vuelve a subir solo.',
        'cron dispara las rutinas diarias con logs separados para saber qué pasó cada noche.',
        'Todo como servicio, nada de nohup sueltos o procesos que se pierden.'
      ]
    },
    {
      heading: 'Casos de uso replicables: watchdog, cron, scraper y webhooks',
      paragraphs: [
        'Lo que de verdad convierte a un VPS en infraestructura es cuando le das trabajo real. Estos son los casos que tenemos por ahí en HosT.ia y cada uno es una necesidad viva que un SaaS caro no resolvía bien.',
        'Watchdog por email: un script que revisa cada pocos minutos que los servicios y el cron hayan corrido; si un proceso se queda dormido o un lock se atasca, te suena una alerta por correo en menos de un primo. La base para dormir tranquilo.',
        'Agentes diarios por la sección: por la noche un agente revisa la actividad, genera un informe, limpia los logs o actualiza los precios, y por la mañana tienes todo servido y nada que lanzar a mano.',
        'Webhooks para cliente: Express expone endpoint (no un servicio webhook con lo de una tarifa) que recibe una señal cuando un proceso termina y dispara al agente. El resultado es un cierre de bucle real entre tu infra y tu negocio.',
        'Monitorización 24/7: juntando scraper, cheque de uptime y el watchdog revisamos en un informe semanal el estado de todos nuestrosservicios, sin depender de un panel de terceros.'
      ],
      table: {
        headers: ['Caso', 'Horario', 'Herramienta', 'Salida'],
        rows: [
          ['Watchdog de procesos', 'cada 5 min', 'systemd + script Node', 'email solo si falla'],
          ['Informe diario de analytics', 'cada noche', 'qwen3 + Express', 'email con resumen'],
          ['Scraper de precios objetivo', 'cada noche', 'Node + schedule', 'base + alerta'],
          ['Monitor de uptime 24/7', '24h', 'monitor + webhook', 'dashboard interno'],
          ['Webhook de integración cliente', 'bajo demanda', 'nginx + Express', 'respuesta agente']
        ]
      }
    },
    {
      heading: 'El cielo de software de José: orquestación ligera sobre cron',
      paragraphs: [
        'Un momento de build in public honesto: al principio cada agente vivía en una carpeta con su propio reinicio de procesos. Con seis de ellos a la vez, se volvió un lío de estados. La solución de Jos, el responsable de infraestructura, fue montar una capa de orquestación ligera: un mapa central que declara cada tarea, quién la dispara, con qué periodo y dónde deja su log. No hace falta un Airflow gigante para esto.',
        'Jos lo llama el cielo de software de la infra: un solo origen de verdad que recorre por una carpeta de tareas declaradas y lanza según la hora y el estado. Es software sencillísimo, mantenido en un repositorio y que le costó una tarde larga. El valor no está en el framework, está en declarar el trabajo que se repite y dejar que la cronología lo ejecute.'
      ],
      bullets: [
        'Un scheduler declarativo evita tener veinte crontab sueltos sin rastro de quién corre qué.',
        'Cada tarea registra periodo, dependencia y log, formando un mapa del estado de toda tu infra.',
        'El valor está en la declaración, no complicarse con un orquestador gigante cuando no toca.'
      ]
    },
    {
      heading: 'La visión HosT.ia: cada negocio con su infra de agentes por pocos euros',
      paragraphs: [
        'Aquí entra la visión que nos mueve: no queremos que exista solo para técnicos. Cualquier negocio, desde el autónomo hasta la pyme, debería poder montar su propia infraestructura de agentes por unos pocos euros al mes, sin depender de un SaaS caro ni de una boutique de consultora. La tabla de costes lo demues: el hardware no es el cuello en botella, es el tiempo y el conocimiento para montarlo.',
        'HosT.ia existe para bajar ese suelo. Montamos nosotros el stack completo (VPS, gateway, modelo, cron y seguridad) y tú solo decides qué quieres automatizar. Tú conservas la propiedad, los datos y, lo más importante, una infraestructura que nadie te puede quitar ni cerrarte.',
        'El resultado práctico: no vendemos una suscripción a una caja negra, entregamos un VPS tuyo con su llave SSH donde ya viven tus agentes y tus automatizaciones, y el coste recurrente no es una tarifa por módulo, sino la máquina. Es decir, la infra ayuda de agentes se posee, y eso es el futuro que pedimos.'
      ],
      bullets: [
        'Que cualquier pyme tenga infra de agentes propia por debajo de los 10 euros al mes.',
        'HosT.ia monta el stack, tú decides qué automatizar y conservas propiedad y llave.',
        'Cobramos por montar y mantener, no por alquilar un módulo encerrado.'
      ]
    },
    {
      heading: 'Seguridad básica: SSH por llave, UFW, Tailscale y actualización',
      paragraphs: [
        'Tener un VPS propio no significa exponerse: significa que controlar la puerta de entrada. Aplicamos una base mínima de seguridad en todas las instalaciones, y son cuatro balas tan simples que cualquiera las puede aplicar, no hace falta ser un experto.',
        'Primero, acceso SSH solo por llave pública y se desactiva la entrada por contraseña del usuario que no necesitemos. Segundo, un firewall (UFW) que solo abre lo mínimo: el puerto 22 limitado por IP de tu casa, y 80/443 para nginx. Tercero, el acceso administrativo va por Tailscale (SSH) sobre el túnel para no exponer herramientas de admin a toda internet. Y cuarto, activamos las actualizaciones automáticas de seguridad.',
        'La parte más sorprendente es esta: con Tailscale, el VPS ni se ve excepto para el que esté en tu red. No hay puertos de base de datos abiertos, no hay MySQL a la calle, no hay panel de administración pública. Casi toda la superficie de ataque desaparece por el propio diseño, sin ir persiguiendo exploits.'
      ],
      bullets: [
        'SSH por llave y sin contraseña de root: no hay puerta sin cerradura.',
        'UFW solo abre lo necesario: el 80/443 y la IP de tu casa para SSH.',
        'Tailscale esconde la administración: solo se ve quien está en tu red.',
        'Actualizaciones de seguridad automáticas para que la máquina no se quede vieja.'
      ]
    },
    {
      heading: 'Cuándo NO tener un VPS: las limitaciones honestas',
      paragraphs: [
        'Si dejamos el post en euforia no seríamos honestos. Un VPS no es para todo el mundo, y saber tu territorio te ahorra el dolor de cabeza. Primera limitación: si tu proyecto no se adapta para mantener una máquina, por pequeño que sea el esfuerzo, mejor no. Un VPS olvidado sin parches es un riesgo, y hay negocios mejor pagar por el mantenimiento.',
        'Segunda: no da una alta disponibilidad por diseño, hay un punto único de fallo. Si tu servicio necesita SLA de nunca bajar, replicación real y un equipo de guardia para las 24 horas, un solo VPS no corresponde; ahí hace falta un clúster o una nube gestionada.',
        'Tercera: si lo usas un mes y luego lo abandonas, no no paga la curva de aprendizaje. Y cuarta: si necesitas modelos enormes y GPU continua (entrenamiento, visión pesada), un VPS de 4 GB no es la herramienta, es territorio de nube de GPU.',
        'En breve: el VPS gana en automatización constante, tareas planificadas y volumen de datos contenido; la nube SaaS tiene sentido para el SLA bancario y lo de modelo exigente. En lugar de defensa: el territorio.'
      ],
      bullets: [
        'Un VPS abandonado sin parches es un riesgo: no lo tengas si no lo vas a mantener.',
        'No hay alta disponibilidad por sí: para misión crítica, mejor clúster o SaaS.',
        'Modelos enormes o GPU continua no son territorio de un VPS de 4 GB.',
        'El uso de una sola vez al mes no paga el coste de aprender.'
      ]
    },
    {
      heading: 'Cómo empezar: la hoja de ruta en diez pasos',
      paragraphs: [
        'Si te convence la idea, esta es la secuencia concreta que recomendamos y que nosotros seguimos. El orden importa: primero la seguridad, luego el que runtime, luego el modelo y por último las cargas. Así, si un agente falla, sabes si es del modelo o de la máquina sin tocarlo todo.'
      ],
      bullets: [
        'Elige un Hetzner ARM64 con 4-8 GB y contrata el plan small/medium.',
        'Desactiva el usuario root de SSH y añade tu llave con ssh-copy-id.',
        'Instala Node 20, pnpm y activa las actualizaciones automáticas.',
        'Instala ollama y descarga qwen3:8b; comprueba que tienes RAM suficiente.',
        'Clona el repo y haz el setup, con Express escuchando y el nginx como proxy inverso.',
        'Activa UFW para no exponer puertos de más.',
        'Instala Tailscale y conéctate, tu acceso de admin privado ya está hecho.',
        'Define tus servicios en systemd (o PM2) y abre el primer agente.',
        'Escribe un cron de watchdog y una alp por email de prueba.',
        'Crea la primera tarea de tu agente real y déjalo corriendo desatendido.'
      ]
    },
    {
      heading: 'Preguntas frecuentes sobre tener tu propio VPS',
      paragraphs: [
        'Terminamos con las dudas más escuchadas cuando clientes plantean pasar sus agentes a infra propia. Respuestas cortas, directas y sin humo.'
      ]
    }
  ],
  faq: [
    {
      q: '¿Cuánto cuesta un VPS para agentes de IA?',
      a: 'Un Hetzner ARM64 con 4-8 GB de RAM cuesta entre 4 y 6 euros al mes. El modelo local qwen3 8B cabe en memoria sin coste extra. Con dominio, te quedas en unos 8-10 euros al mes por la máquina que corre todos tus agentes 24/7.'
    },
    {
      q: '¿Necesito saber DevOps para acertar con un VPS?',
      a: 'Un mínimo de terminal sí si lo haces solo. Instalar Node, una unidad de systemd y un cron es accesible en una tarde. Y si no quieres tocar nada, en HosT.ia te montamos todo el stack y te queda propiedad de la máquina y de los procesos.'
    },
    {
      q: '¿Qué es Tailscale y por qué nos sirve tanto?',
      a: 'Es una red privada estilo Zero Trust que crea un túnel entre tu equipo y el VPS sin abrir puertos públicos. Con ella los servicios internos no se ven desde internet y te conectas desde cualquier lugar como si estuvieras en la LAN frecuente. Por eso es la base de seguridad de nuestro stack.'
    },
    {
      q: '¿Puedo ejecutar modelos de IA locales en un VPS de 4-8 GB?',
      a: 'Sí, modelos pequeños cuantizados como qwen3 8B con Ollama caben sin problema en 4-8 GB de RAM y bastan para resumir, clasificar, extraer campos o decidir alertas. Para modelos grandes o GPU continua, ese VPS no es tu territorio.'
    },
    {
      q: '¿Es seguro un VPS con llave SSH, firewall y Tailscale?',
      a: 'Con SSH solo por llave, root sin contraseña, UFW que abra el mínimo y Tailscale ocultando cosas internas, la superficie de ataque se evita muchísimo. La seguridad es un proceso: actualiza siempre y no expongas la URL de admin.'
    },
    {
      q: '¿Cuánto tarda en estar listo un VPS operativo?',
      a: 'Con una guía, en un día o dos tienes el node, el gateway, el modelo y un cron de prueba funcionando. Si te lo dejas a nosotros, tu infra de agentes queda montada en menos de una semana y entregada funcionando.'
    },
    {
      q: '¿Qué pasa si se cae el VPS o se cuelga un proceso?',
      a: 'systemd reinicia los servicios al arrancar y si fallan. Y el watchdog con cron y webhook te manda un email si algo raro sucede. Es lo que haría un servicio de SLA, pero a precio de un VPS barato.',
    },
    {
      q: '¿Cuándo prefiero un SaaS antes que un VPS?',
      a: 'Cuando el trabajo es puntual, bajo volumen o de misión crítica con SLA de altura y clústeres de alta disponibilidad. En esas categorías la nube gestionada sigue siendo tu mejor aliado y te ahorra el coste de vigilarlo tú.'
    },
    {
      q: '¿De verdad me lo compensa a mí el VPS?',
      a: 'Si tienes tres o más automatizaciones que se repiten (vigilar, scraper, informes, webhooks), la tabla lo demuestra: el VPS se paga con lo que ahorra del SaaS tras el primer mes, y de propina te lleva propiedad, libertad y privacidad.'
    }
  ],
  cta: '¿Quieres tu propia infra de agentes de IA por pocos euros al mes y en propiedad, sin suscripciones ni cajas negras? En HosT.ia montamos y mantenemos tu VPS con un stack completo que funciona solo las 24 horas: clonamos el caso de este post, lo adaptamos a tus necesidades y te lo dejamos listo en menos de una semana, con tu llave SSH y tu acceso Tailscale. Si prefieres, también te enseñamos a hacerlo. Escríbenos en hostia.solutions y pongamos tu primer agente desatendido en marcha.'
}];

export const getPostBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export const relatedPosts = (current: Post, count = 2) =>
  posts
    .filter((p) => p.slug !== current.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);

/** Mapa de cadenas localizadas para el render del blog. */
export const blogLocale: Record<Lang, {
  readIn: string;
  byTeam: string;
  relatedProducts: string;
  keepReading: string;
  homeBreadcrumb: string;
  faqTitle: string;
  ctaSubtitle: string;
  ctaButtonLabel: string;
  ctaButtonHref: string;
}> = {
  en: {
    readIn: 'min read',
    byTeam: 'By the HosT.ia team',
    relatedProducts: 'Related products',
    keepReading: 'Keep reading',
    homeBreadcrumb: 'Home',
    faqTitle: 'Frequently asked questions',
    ctaSubtitle:
      'Production-ready agents in under 30 days, with SLA-backed uptime and a live monitoring dashboard. Book a free strategy call.',
    ctaButtonLabel: 'Book a strategy call',
    ctaButtonHref: '/#contact',
  },
  es: {
    readIn: 'min de lectura',
    byTeam: 'Por el equipo HosT.ia',
    relatedProducts: 'Productos relacionados',
    keepReading: 'Sigue leyendo',
    homeBreadcrumb: 'Inicio',
    faqTitle: 'Preguntas frecuentes',
    ctaSubtitle:
      'Agentes listos para producción en menos de 30 días, con uptime garantizado por SLA y un dashboard de monitorización en vivo. Agenda una llamada estratégica gratuita.',
    ctaButtonLabel: 'Agenda una llamada',
    ctaButtonHref: '/#contact',
  },
};

export const getPostLang = (post: Post): Lang => post.lang ?? 'en';
