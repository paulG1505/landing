export const es = {
  meta: {
    home: "AIworks | Creamos productos con IA",
    howWeWork: "Cómo trabajamos | AIworks",
    faq: "Preguntas frecuentes | AIworks",
    privacy: "Política de privacidad | AIworks",
    demo: "Demo | AIworks",
    notFound: "Página no encontrada | AIworks",
  },
  header: {
    homeLabel: "AIworks, ir al inicio",
    navLabel: "Principal",
    languageLabel: "Idioma",
    skip: "Saltar al contenido",
    signIn: "Ingresar",
    nav: {
      products: "Productos",
      howWeWork: "Cómo trabajamos",
      pricing: "Precios",
    },
  },
  products: {
    label: "Productos",
    hero: {
      title: "Creamos productos con IA.",
      body: "El primero ya está listo. El siguiente puede ser el suyo, diseñado para la forma en que trabaja su negocio.",
      cta: "Cuéntenos su idea",
      more: "Ver lo que hacemos",
    },
    assistant: {
      name: "Asistente de WhatsApp",
      title: "Un asistente que atiende su WhatsApp.",
      body: "Contesta a sus clientes, agenda sus citas y avisa a una persona cuando hace falta. Es nuestro primer producto y está listo para usar.",
      cta: "Probarlo",
      pricing: "Precios",
      note: "Conversación de ejemplo",
      customer: "Cliente",
      assistant: "Asistente",
      messages: ["¿Tiene algo temprano mañana?", "Sí: 08:00 u 08:30.", "08:00, soy Ana", "Listo, Ana. La esperamos a las 08:00."],
    },
    bank: {
      name: "Conciliación bancaria",
      title: "Un sistema que concilia su banco.",
      body: "Cruza cada depósito con su factura. Usted revisa solo lo que no cuadra.",
      note: "Ejemplo de lo que podemos construirle",
      cta: "Quiero algo así",
      head: ["Banco", "Factura"],
      rows: [
        ["1.240,00", "0412"],
        ["380,50", "0415"],
        ["96,00", "0416"],
        ["2.015,75", "0419"],
      ],
      pending: ["150,00", "Falta revisar"],
    },
    invoices: {
      name: "Lector de facturas",
      title: "Un lector para las facturas que hoy digita.",
      body: "Saca los datos de cada PDF apenas llega. Una persona revisa solo lo que no está claro.",
      note: "Ejemplo de lo que podemos construirle",
      cta: "Quiero algo así",
      heading: "Factura",
      fields: [
        ["Proveedor", "Papelera Ejemplo"],
        ["Número", "001-0418"],
        ["Fecha", "12 dic 2026"],
        ["Subtotal", "84,00"],
        ["Total", "96,60"],
      ],
      result: "Leída completa. Nada por revisar.",
    },
    idea: {
      name: "El suyo",
      title: "Y el que usted tiene en mente.",
      body: "Escríbalo en una línea. Le diremos si vale la pena construirlo.",
      label: "Su idea",
      placeholder: "Necesito un sistema que…",
      send: "Enviar",
      sendNotice: "abre WhatsApp",
      message: "Hola, esta es mi idea: {idea}",
    },
  },
  approach: {
    heading: "Primero, un prototipo que funciona.",
    body: "La marca es nueva. La experiencia no: más de 7 años resolviendo procesos de negocio, hoy en un equipo pequeño que diseña, construye y opera lo que entrega.",
    more: "Ver las tres fases",
    steps: [
      { when: "Primera llamada", what: "15 minutos, sin costo" },
      { when: "En 2 días hábiles", what: "Un prototipo de su proceso, funcionando" },
      { when: "Cerca del día 45", what: "El sistema completo, en uso" },
    ],
    stack: {
      heading: "Hecho con herramientas probadas en producción.",
      body: "Elegimos cada una por el trabajo que hace, y lo que construimos se conecta con lo que usted ya usa.",
      layers: [
        { role: "Inteligencia", tools: "Claude, OpenAI, LangChain" },
        { role: "Lo que la gente usa", tools: "Next.js, TypeScript, WhatsApp" },
        { role: "Lo que hace el trabajo", tools: "Python, FastAPI, PostgreSQL, n8n" },
        { role: "Donde corre", tools: "Azure, AWS, Docker, Terraform" },
      ],
    },
  },
  howWeWork: {
    page: {
      title: "Cómo trabajamos",
      description:
        "Tres fases, cada una con algo concreto que usted recibe al final: descubrimiento, arquitectura y ejecución, y puesta en producción.",
    },
    title: { before: "Tres fases.", highlight: "Sin sorpresas." },
    phaseLabel: "Fase",
    subtitle:
      "Tres fases, cada una con algo concreto que usted recibe al final. Si la primera no encuentra nada que valga la pena automatizar, se lo decimos y ahí queda.",
    deliverableLabel: "Usted recibe",
    phases: [
      {
        number: "01",
        title: "Descubrimiento",
        description:
          "Miramos el proceso donde está, con la gente que lo hace hoy. Medimos cuánto tiempo toma y dónde se rompe.",
        deliverable: "Un documento con el proceso tal como está, qué parte se puede automatizar y qué no conviene tocar.",
      },
      {
        number: "02",
        title: "Arquitectura y ejecución",
        description:
          "Diseñamos la solución y la construimos en entregas cortas, de modo que usted la vea funcionando antes de que esté terminada.",
        deliverable: "El sistema funcionando sobre sus datos reales, con las reglas de revisión humana ya definidas.",
      },
      {
        number: "03",
        title: "Puesta en producción",
        description:
          "Lo conectamos a lo que ya usa, capacitamos a quien lo va a operar y dejamos el registro de auditoría andando.",
        deliverable: "El sistema en producción, la documentación para operarlo y el registro de cada decisión que toma.",
      },
    ],
    stackLabel: "Tecnologías con las que trabajamos",
  },
  pricing: {
    heading: "El asistente tiene precio fijo.",
    intro: "Elija un plan y empiece. Un producto a medida se cotiza según su proceso.",
    tax: "+ IVA",
    items: [
      {
        label: "Instalación, una sola vez",
        figure: "169",
        amount: "USD 169 + IVA",
        line: "Precio de fundador para las primeras 10 empresas; después, USD 600. Lista en 15 días hábiles.",
      },
      {
        label: "Plan Básico, al mes",
        figure: "49",
        amount: "USD 49 + IVA al mes",
        line: "Su WhatsApp atendido, hasta 250 conversaciones. No agenda citas.",
      },
      {
        label: "Plan Crecimiento, al mes",
        figure: "89",
        amount: "USD 89 + IVA al mes",
        line: "Hasta 750 conversaciones, la agenda de citas en Google Calendar y el chat de su web.",
      },
    ],
    terms: "Precios más IVA. Los mensajes de Meta están incluidos y la permanencia es de 3 meses. Si se pasa de las conversaciones de su plan, el asistente no se corta: solo paga lo que cobre Meta.",
    custom: {
      lead: "¿Algo a medida?",
      amount: "Se cotiza según su proceso",
      cta: "Hablemos de su proceso",
      message: "Hola, quiero ver un prototipo de un sistema a medida para mi proceso.",
    },
    cta: "Quiero mi asistente",
    ctaMessage: "Hola, quiero el asistente de WhatsApp para mi negocio.",
  },
  faq: {
    page: {
      title: "Preguntas frecuentes",
      description:
        "Cuánto cuesta, cuánto demora, qué pasa si la IA se equivoca y qué pasa con los datos de su empresa.",
    },
    title: { before: "Lo que suelen", highlight: "preguntarnos." },
    items: [
      {
        question: "¿Cuánto cuesta?",
        answer:
          "El asistente de WhatsApp tiene precio fijo: instalación de fundador de USD 169 + IVA y planes desde USD 49 + IVA al mes; con agenda de citas, USD 89 + IVA (vea Precios). Un sistema a su medida depende de su proceso: en 2 días hábiles le mostramos un prototipo funcionando y le damos el alcance, el precio y el plazo cerrados. La llamada de 15 minutos no tiene costo.",
      },
      {
        question: "¿Cuánto demora?",
        answer:
          "El asistente de WhatsApp queda funcionando en 15 días hábiles. En un sistema a su medida, en 2 días hábiles le mostramos un prototipo funcionando con su propio proceso y el sistema completo suele tomar unos 45 días.",
      },
      {
        question: "¿Qué pasa si la IA se equivoca?",
        answer:
          "Por eso no decide sola en lo que importa. Los pasos sensibles pasan por una persona antes de ejecutarse, y cada decisión queda registrada con su hora, así se puede ver qué hizo el sistema y corregirlo.",
      },
      {
        question: "¿Qué pasa con los datos de mi empresa?",
        answer:
          "Se quedan donde usted decida, y acordamos confidencialidad al iniciar el proyecto. Trabajamos bajo la Ley Orgánica de Protección de Datos Personales del Ecuador, y en el diagnóstico no necesitamos datos reales para decirle si el proceso se puede automatizar.",
      },
    ],
  },
  cta: {
    heading: "¿Qué construimos?",
    description: "En 15 minutos, sin costo, nos cuenta qué le quita más tiempo y le decimos si vale la pena automatizarlo.",
    whatsapp: "Escríbanos por WhatsApp",
    whatsappMessage: "Hola, quiero agendar la llamada de 15 minutos.",
  },
  footer: {
    navLabel: "Pie",
    howWeWork: "Cómo trabajamos",
    faq: "Preguntas",
    privacy: "Privacidad",
    portal: "Portal de clientes",
    copyright: "© 2026 AIworks",
  },
  notFound: {
    title: "Esta página no existe",
    home: "Ir al inicio",
  },
  legal: {
    back: "Volver al inicio",
    privacy: {
      title: "Política de privacidad",
      updated: "Última actualización: 29 de diciembre de 2026",
      intro:
        "Esta política explica qué datos personales recibe AIworks a través de este sitio, para qué los usa y cómo puede ejercer sus derechos según la Ley Orgánica de Protección de Datos Personales del Ecuador (LOPDP).",
      sections: [
        {
          title: "Quién es responsable",
          paragraphs: [
            "AIworks (RUC 1727406223001), consultora de software con sede en Quito, Ecuador, es responsable del tratamiento de los datos descritos aquí. Puede escribirnos a {email}.",
          ],
        },
        {
          title: "Qué datos recibimos",
          paragraphs: [
            "Este sitio tiene un asistente de chat. Si usted lo usa, guardamos la conversación y la borramos 30 días después de su última actividad. Durante ese tiempo, personas autorizadas del equipo de AIworks pueden leerla para dar seguimiento a su consulta y mejorar las respuestas. No guardamos su dirección IP en claro: solo una huella que cambia cada día y que sirve para limitar abusos.",
            "Si usted pide una llamada, la empresa y el cargo que indique pasan a nuestro registro comercial. Si además deja su número de teléfono en el chat, lo guardamos en ese registro para contactarle y lo borramos a los 90 días de haberlo creado. También recibimos su número si nos escribe por WhatsApp. El equipo autorizado de AIworks también puede leer las conversaciones de WhatsApp con el asistente. Por correo recibimos lo que decida enviarnos: su dirección y el contenido de su mensaje.",
            "El sitio no usa cookies de seguimiento ni herramientas de analítica. Su navegador guarda el idioma que eligió y, mientras la pestaña esté abierta, un identificador de la sesión del chat. Nada de eso sirve para identificarle.",
          ],
        },
        {
          title: "Citas en las demostraciones",
          paragraphs: [
            "Algunas demostraciones de este sitio permiten reservar, cambiar y cancelar una cita de prueba. En ellas el asistente le pide solo su nombre y un teléfono de contacto; no le pide síntomas, cédula ni datos médicos, y le sugerimos usar datos inventados.",
            "Esos datos, junto con el servicio, la fecha y la hora, se guardan en un calendario de AIworks en Google (Google LLC, en Estados Unidos) y en nuestro servidor, y se borran todas las noches. La conversación con el asistente de la demostración, donde usted escribió esos datos, se borra 30 días después de su última actividad. Una demostración no genera ninguna cita real ni se comunica a ninguna clínica.",
          ],
        },
        {
          title: "Para qué los usamos",
          paragraphs: [
            "Para responder su consulta, preparar un diagnóstico o una propuesta, y dar seguimiento a la conversación que usted inició. La base legal es su consentimiento al contactarnos y, si llegamos a trabajar juntos, la ejecución del contrato.",
            "No vendemos ni cedemos sus datos a terceros. No los usamos para enviarle publicidad que no haya pedido.",
          ],
        },
        {
          title: "Dónde se guardan y por cuánto tiempo",
          paragraphs: [
            "Los mensajes quedan en los servicios que usted eligió para escribirnos (WhatsApp de Meta o nuestro proveedor de correo), que pueden procesar datos fuera del Ecuador. Los mensajes del chat los procesa nuestro proveedor de inteligencia artificial (Anthropic, en Estados Unidos) y el registro comercial vive en Notion; ninguno usa sus datos para otros fines. La empresa y el cargo del registro comercial los conservamos mientras dure la relación comercial o hasta que usted pida su eliminación. La conversación del chat de este sitio se borra en el plazo indicado arriba. Los mensajes de WhatsApp y de correo los conservamos mientras dure la relación comercial o hasta que usted pida su eliminación.",
            "Si usted nos envía una nota de voz por WhatsApp, Google (servicio Vertex AI de Google Cloud) la convierte en texto para que nuestro asistente o nuestro equipo puedan leerla y atenderle. Nosotros no guardamos el audio: solo el texto, con el mismo plazo que el resto de sus mensajes. Google no usa el audio ni el texto para entrenar sus modelos. Puede conservarlos en una memoria temporal hasta 24 horas y, si sus controles automáticos detectan un posible abuso, hasta 90 días, con posible revisión de su personal. Este proceso puede ocurrir fuera del Ecuador. Si prefiere que Google no procese su voz, escríbanos en lugar de enviar un audio. Más información: [Google Cloud, retención de datos](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance) y [control de abuso](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/abuse-monitoring).",
          ],
        },
        {
          title: "Sus derechos",
          paragraphs: [
            "Puede pedir en cualquier momento acceder a sus datos, corregirlos, eliminarlos, oponerse a su tratamiento o recibirlos en un formato portable. Escríbanos a {email} y le responderemos en un plazo máximo de 15 días.",
            "Si considera que no atendimos su solicitud, puede acudir a la Superintendencia de Protección de Datos Personales del Ecuador.",
          ],
        },
        {
          title: "Cambios a esta política",
          paragraphs: [
            "Si esta política cambia, publicaremos la nueva versión en esta misma página con su fecha de actualización.",
          ],
        },
      ],
    },
  },
} as const;
