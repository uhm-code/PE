/**
 * Cadenas de interfaz y textos de página — español (es-ES).
 * El francés es la lengua original (véase fr.ts); este archivo reproduce su
 * forma clave por clave, igual que en.ts.
 * Identidad: Pierre Elouard, arquitecto, en Auroville (India) desde 1972.
 */

import type { BudgetKey, ProjectTypeKey, SortKey, StatusKey, TypologyKey } from './types.ts';

export const es = {
  site: {
    name: 'Atmarati Architects',
    tagline: 'Pierre Elouard · arquitecto',
    email: 'contact@atmarati.example',
    phone: '+91 413 000 0000',
    phoneHref: '+914****0000',
  },

  a11y: {
    skip: 'Saltar al contenido',
    mainNav: 'Principal',
    langNav: 'Idioma',
    brandHome: 'Atmarati Architects — inicio',
    themeToDark: 'Cambiar al tema oscuro',
    themeToLight: 'Cambiar al tema claro',
    breadcrumb: 'Ruta de navegación',
    moreProjects: 'Más proyectos',
    filterGroup: 'Filtrar por tipo de edificio',
    filterForm: 'Filtrar proyectos',
    currentLanguage: 'Idioma actual',
  },

  nav: { work: 'Obra', studio: 'Estudio', journal: 'Diario', contact: 'Contacto' },

  footer: {
    note: 'El estudio de Pierre Elouard, en Auroville desde 1972: edificios de tierra, cal y madera, dibujados en curvas para el clima de Tamil Nadu.',
    studioHeading: 'Estudio',
    workLink: 'Obra',
    aboutLink: 'Sobre el estudio',
    journalLink: 'Diario',
    enquiries: 'Consultas',
    contactHeading: 'Contacto',
    address: 'Atmarati Architects, Auroville 605101, Tamil Nadu, India',
    legal: (year: number) =>
      `© ${year} Atmarati Architects. Sitio de demostración — los proyectos, clientes y premios que se muestran son ficticios.`,
    backToTop: 'Volver arriba',
  },

  home: {
    eyebrow: 'Auroville, India · desde 1972',
    titleBefore: 'Cincuenta años de edificios que se ',
    titleEm: 'curvan',
    titleAfter: ' bajo el sol de Tamil Nadu.',
    lede: 'Pierre Elouard llegó a Auroville en 1972 y no se marchó. Desde entonces dibuja las estancias como círculos, arcos y muros continuos — no porque el ángulo recto esté mal, sino porque una curva sostiene mejor la sombra, el monzón y la conversación que un cuadrado.',
    ctaWork: 'Ver la obra',
    ctaContact: 'Empezar una conversación',
    stats: {
      built: 'Construidos',
      builtValue: (n: number) => `${n} proyectos`,
      boards: 'En el tablero',
      boardsValue: (n: number) => `${n} en curso`,
      sites: 'Lugares',
      drawn: 'Dibujados',
      drawnValue: (total: string) => `${total} m²`,
    },
    selected: {
      eyebrow: 'Obra seleccionada',
      title: 'Tres estancias que merecen el paseo',
      lede: 'Cada proyecto de abajo parte de la misma pregunta inicial: ¿qué forma piden de verdad este terreno, esta luz y esta gente?',
      all: (n: number) => `Los ${n} proyectos`,
    },
    approach: {
      eyebrow: 'Método',
      title: 'Tres costumbres del estudio',
      principles: [
        {
          title: 'El lugar dibuja primero',
          body: 'Empezamos por el baniano, la pendiente, el viento del monzón, la ventana del vecino. El plano es una respuesta, no una plantilla — por eso dos de nuestros edificios nunca comparten silueta.',
        },
        {
          title: 'Una curva tiene que ganarse su sitio',
          body: 'Una curva que no explica nada es un cuadrado con mejores modales. Cada arco de nuestro trabajo se puede remontar a la sombra, al movimiento del aire, a la acústica o a la estructura — y dibujamos con gusto un muro recto cuando es la respuesta honesta.',
        },
        {
          title: 'Construir con lo que ya está ahí',
          body: 'Tierra roja de la excavación, cal de Tamil Nadu, ladrillo del ala demolida, las vigas de una nave que nadie quiere derribar. Reutilizar no es una limitación que toleramos; casi siempre es la mejor idea del edificio.',
        },
      ],
    },
    quote:
      'Una estancia redonda es generosa con una cama, una estera, una silla y alguien leyendo a la sombra — que es casi todo para lo que sirve una casa en este clima.',
    quoteFooter: 'Pierre Elouard, del diario',
    journal: {
      eyebrow: 'Diario',
      title: 'Notas desde la mesa de dibujo',
      readMinutes: (n: number) => `${n} min de lectura`,
      readAll: 'Leer el diario',
    },
    cta: {
      title: '¿Tiene un terreno con una esquina incómoda?',
      lede: 'Ahí suele estar la mejor estancia. Cuéntenoslo — respondemos a cada consulta en el plazo de una semana.',
      button: 'Escribir al estudio',
    },
    planLabel: (title: string) => `Plano generado de ${title}`,
  },

  projects: {
    eyebrow: 'Obra',
    title: 'Cada edificio, y la forma que defendió',
    lede: (total: number) =>
      `${total} proyectos, de 1979 a hoy, todos en Tamil Nadu y Auroville. Filtre por tipo de edificio, o busque un lugar, un material o una palabra que le intrigue.`,
    searchLabel: 'Buscar proyectos',
    searchPlaceholder: 'Auroville, tierra, patio…',
    searchButton: 'Buscar',
    sortLabel: 'Ordenar por',
    apply: 'Aplicar',
    allTypes: 'Todos los tipos',
    showingPrefix: 'Mostrando ',
    showingMiddle: (total: number) => ` de ${total} proyectos`,
    showingFor: (q: string) => ` para «${q}»`,
    showingIn: (type: string) => ` en ${type}`,
    noneFor: (q: string) => `Ningún proyecto coincide con «${q}».`,
    noneFilters: 'Ningún proyecto coincide con estos filtros.',
    emptyTitle: 'Todavía nada se ha curvado así.',
    emptyBody: 'Pruebe una búsqueda más amplia, o borre los filtros y véalo todo.',
    clearFilters: 'Borrar filtros',
    cardLabel: (title: string) => `Plano de ${title}`,
    disclaimer:
      'Los proyectos que se muestran en este sitio son contenido de demostración. La obra real de Pierre Elouard incluye Recueillement, Courage, el auditorio de la Alliance française y edificios escolares.',
  },

  project: {
    facts: {
      client: 'Cliente',
      location: 'Lugar',
      year: 'Año',
      status: 'Estado',
      area: 'Superficie',
      materials: 'Materiales',
      awards: 'Reconocimientos',
    },
    asideTitle: 'Lo que los planos tenían que resolver',
    previous: 'Anterior',
    next: 'Siguiente',
    moreEyebrow: 'En la misma línea',
    moreTitle: (type: string) => `Otras obras de tipo ${type.toLowerCase()}`,
    caption: (title: string, year: number) =>
      `Plano generado — ${title}, ${year}. Sin escala.`,
    planLabel: (title: string) => `Plano de ${title}`,
    disclaimer:
      'Contenido de demostración: este proyecto es ficticio. La obra real de Pierre Elouard incluye Recueillement, Courage, el auditorio de la Alliance française y edificios escolares.',
  },

  studio: {
    eyebrow: 'Estudio',
    title: 'Pierre Elouard',
    lede: 'Arquitecto y constructor autodidacta · Auroville, India',
    portraitCaption: 'Pierre Elouard · Auroville',
    bioHeading: 'Pierre Elouard',
    bio: [
      'Desde hace más de cincuenta años, Pierre Elouard contribuye a dar forma a Auroville, la ciudad internacional experimental de Tamil Nadu dedicada a la unidad humana.',
      'Llegó de Francia en los primeros años de Auroville y encontró una meseta árida y erosionada. Sin ninguna formación en arquitectura, aprendió del modo en que se construye la propia Auroville: haciendo. En los años setenta, en las primeras obras, construyó las primeras casas Auromodèle bajo la dirección de Roger Anger, arquitecto jefe de Auroville. Con Cristo y otros fundó uno de los primeros servicios de construcción de la comunidad, que levantó casas, escuelas y talleres. Cada proyecto le enseñó algo nuevo. A finales de los años ochenta se había convertido en el constructor principal de Auroville: dirigió un equipo de 250 artesanos y completó casi todos los edificios grandes de la ciudad. Más tarde pasó de la construcción al diseño.',
      'Habiendo aprendido con las manos, Pierre siempre ha sostenido que un buen edificio empieza por una relación consciente con el material. Pasó décadas transmitiendo ese conocimiento. Formó a albañiles, carpinteros y electricistas de la región, y defendió la creación de una escuela técnica en Auroville. Muchos arquitectos jóvenes aprendieron el oficio en sus obras, como él había aprendido el suyo.',
      'Su obra abarca Auroville y Puducherry: casas privadas como Recueillement, vivienda comunitaria como Courage, el auditorio de la Alliance française en el parque de la Maison Bellocq, y edificios escolares para los niños de la región. Con su estudio, Atmarati Architects, sigue diseñando edificios adaptados al clima del sur de la India, aprovechando al máximo el oficio local y el espíritu de cada lugar.',
      'Después de medio siglo, la vida de Pierre se ha vuelto inseparable de la historia construida de Auroville. Pocas personas han hecho tanto por convertir una visión sobre el papel en una ciudad donde la gente vive de verdad.',
    ],
    signoff: 'Atmarati Architects · Auroville',
    historyEyebrow: 'Trayectoria',
    historyTitle: 'Cincuenta años de obras',
    timeline: [
      { year: 'años setenta', text: 'Las primeras casas Auromodèle, bajo la dirección de Roger Anger, arquitecto jefe de Auroville.' },
      { year: 'años setenta', text: 'Con Cristo y otros, funda uno de los primeros servicios de construcción de la comunidad: casas, escuelas, talleres.' },
      { year: 'finales de los ochenta', text: 'Constructor principal de Auroville: 250 artesanos y casi todos los edificios grandes de la ciudad.' },
      { year: 'años noventa', text: 'Pasa de la construcción al diseño; forma a albañiles, carpinteros y electricistas de la región.' },
      { year: 'hoy', text: 'Con Atmarati Architects, diseña edificios adaptados al clima del sur de la India y atentos al oficio local.' },
    ],
    transmissionEyebrow: 'Transmisión',
    transmissionTitle: 'Lo que se transmite',
    transmission: [
      'Formó a albañiles, carpinteros y electricistas de la región.',
      'Defendió la creación de una escuela técnica en Auroville.',
      'Muchos arquitectos jóvenes aprendieron el oficio en sus obras.',
    ],
    workWith: 'Trabajar con el estudio',
    statsEyebrow: 'El estudio en cifras',
    statsTitle: 'Lo que se puede afirmar',
    stats: [
      { label: 'Años en Auroville', value: '53' },
      { label: 'Artesanos en el momento álgido', value: '250' },
      { label: 'Ciudades', value: 'Auroville y Puducherry' },
      { label: 'Estudio', value: 'Atmarati Architects' },
    ],
    fineprint: 'Cifras tomadas de la trayectoria de Pierre Elouard en Auroville; nada es una estimación.',
    portraitLabel: 'Dibujo circular abstracto usado como retrato del estudio',
  },


  journal: {
    eyebrow: 'Diario',
    title: 'Notas desde la mesa de dibujo',
    lede: 'Ensayos breves sobre las curvas, el monzón y los argumentos que un edificio presenta a su favor.',
    readMinutes: (n: number) => `${n} min de lectura`,
    ctaTitle: '¿Prefiere hablarlo?',
    ctaLede: 'Contestamos las cartas, y las contestamos en serio.',
    ctaButton: 'Escribir al estudio',
  },

  contact: {
    eyebrow: 'Consultas',
    title: 'Háblenos del terreno',
    lede: 'Cuanto más concreto sea — una pendiente, un árbol, una estancia que nunca ha funcionado — mejor podremos responder. Respondemos a cada consulta en el plazo de una semana, incluidas las que no podemos aceptar.',
    fields: {
      name: 'Nombre',
      email: 'Correo electrónico',
      organisation: 'Organización',
      projectType: 'Tipo de proyecto',
      budget: 'Presupuesto',
      message: 'Sobre el proyecto',
      consent: 'Permiso para responder',
    },
    optional: '(opcional)',
    chooseOne: 'Elija una opción…',
    budgetUndefined: 'Prefiero no decirlo todavía',
    consentLabel:
      'Acepto que Atmarati Architects me responda por correo electrónico sobre esta consulta.',
    messageCount: (n: number) => `${n} / 2000 caracteres`,
    submit: 'Enviar consulta',
    fineprint:
      'Guardamos su consulta para responderla, y nada más. Sin boletín, sin seguimiento.',
    asideDirect: 'O escriba directamente',
    asideHours: 'Horario del estudio',
    asideHoursText:
      'De lunes a jueves, 09:00 – 18:00 IST. Visitas con cita previa; la estantería de maquetas merece el viaje.',
    asideNext: 'Qué pasa después',
    steps: [
      'La leemos y respondemos en el plazo de una semana.',
      'Si encaja, una llamada y una visita al terreno — sin honorarios.',
      'Si no encaja, se lo decimos y le sugerimos a alguien mejor situado.',
    ],
    errorSummaryForm: 'Su consulta no se ha enviado',
    errorSummaryFields: (n: number) => `Revise ${n} ${n === 1 ? 'campo' : 'campos'}`,
    thankYouTitle: 'Gracias — su consulta ya está con nosotros',
    thankYouLede: (reference: string) =>
      `Referencia ${reference}. Respondemos a cada consulta en el plazo de una semana, normalmente antes. Si necesita añadir algo, responda al correo de confirmación o cite la referencia de arriba.`,
    thankYouCta: 'Mientras tanto, vea la obra',
    thankYouBack: 'Volver al estudio',
    projectTypes: {
      house: 'Casa nueva',
      renovation: 'Reforma',
      reuse: 'Reutilización adaptativa',
      civic: 'Equipamiento público o cultural',
      hospitality: 'Hostelería',
      competition: 'Concurso o investigación',
    } satisfies Record<ProjectTypeKey, string>,
    budgets: {
      under100: 'Menos de 100 k€',
      '100to250': '100 k€ – 250 k€',
      '250to750': '250 k€ – 750 k€',
      over750: '750 k€ o más',
      undefined: 'Todavía no definido',
    } satisfies Record<BudgetKey, string>,
    honeypotLabel: 'Deje este campo vacío',
  },

  form: {
    errors: {
      name: 'Indique su nombre — al menos 2 caracteres.',
      nameLong: 'Ese nombre supera los 80 caracteres.',
      email: 'Esa dirección de correo electrónico no parece correcta.',
      emailMissing: 'Indique una dirección de correo electrónico.',
      organisation: 'Mantenga el nombre de la organización por debajo de 120 caracteres.',
      projectType: 'Elija el tipo de proyecto.',
      message: 'Unas palabras más, por favor — al menos 20 caracteres.',
      messageLong: 'Mantenga el mensaje por debajo de 2000 caracteres.',
      consent: 'Confirme que podemos responderle.',
      expired:
        'Este formulario ha caducado. Vuelva a enviar su consulta — el texto de abajo se conserva.',
      tooMany: (minutes: number) =>
        `Demasiadas consultas desde esta conexión. Inténtelo de nuevo en ${minutes} minutos.`,
      rateLimited: (minutes: number) =>
        `El estudio ha recibido varias consultas desde esta conexión. Inténtelo de nuevo en ${minutes} minutos, o escriba directamente a contact@atmarati.example.`,
      bodyTooLarge:
        'Ese mensaje era demasiado largo para enviarlo. Manténgalo por debajo de 2000 caracteres.',
      badBody: 'No se ha podido leer el formulario. Inténtelo de nuevo.',
    },
  },

  errors: {
    notFoundTitle: 'Esta página no tiene planta',
    notFoundLede:
      'La dirección que ha pedido no forma parte del edificio. Puede que haya cambiado de nombre, o que el dibujo no haya existido nunca.',
    notFoundCta: 'Ver los proyectos',
    serverTitle: 'Algo ha fallado de nuestro lado',
    serverLede:
      'La página no se ha podido dibujar en este momento. Si estaba enviando el formulario de consulta, no se ha perdido nada: inténtelo de nuevo o escriba a contact@atmarati.example.',
    serverCta: 'Volver al estudio',
    serverSecondary: 'Escríbanos mejor',
    backHome: 'Volver al estudio',
  },

  typologies: {
    residential: 'Residencial',
    cultural: 'Cultural',
    civic: 'Equipamiento público',
    hospitality: 'Hostelería',
    reuse: 'Reutilización adaptativa',
  } satisfies Record<TypologyKey, string>,

  statuses: {
    completed: 'Terminado',
    inProgress: 'En obra',
  } satisfies Record<StatusKey, string>,

  sorts: {
    'year-desc': 'Más recientes',
    'year-asc': 'Más antiguos',
    'area-desc': 'Más grandes',
    'area-asc': 'Más pequeños',
    'title-asc': 'A–Z',
  } satisfies Record<SortKey, string>,

  meta: {
    home: {
      title: 'Atmarati Architects',
      description:
        'Pierre Elouard, arquitecto en Auroville desde 1972: edificios de tierra y cal, dibujados como círculos, arcos y muros continuos.',
    },
    projects: {
      title: 'Obra',
      description: 'Una selección de proyectos de Atmarati Architects, en Auroville y por todo Tamil Nadu.',
    },
    project: (title: string, summary: string) => ({ title, description: summary }),
    studio: {
      title: 'Estudio',
      description:
        'Pierre Elouard, arquitecto y constructor autodidacta, en Auroville desde hace más de cincuenta años.',
    },
    journal: {
      title: 'Diario',
      description:
        'Ensayos breves sobre las curvas, el monzón y los argumentos que un edificio presenta a su favor.',
    },
    contact: {
      title: 'Consultas',
      description:
        'Escriba a Atmarati Architects sobre un terreno, un encargo o una estancia que nunca ha funcionado.',
    },
    thankYou: { title: 'Gracias', description: 'Su consulta está en el estudio.' },
    notFound: { title: 'Página no encontrada', description: 'Esa página no existe.' },
    serverError: { title: 'Error del servidor', description: 'Algo ha fallado.' },
    expired: { title: 'Formulario caducado', description: 'Vuelva a enviar su consulta.' },
    invalid: {
      title: 'Revise el formulario',
      description: 'Algunos datos necesitan atención.',
    },
    notSent: { title: 'Consulta no enviada', description: 'Revise el formulario.' },
    tooMany: {
      title: 'Demasiadas consultas',
      description: 'Espere antes de intentarlo de nuevo.',
    },
  },
};

export type Strings = typeof es;
