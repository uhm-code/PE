/**
 * Spanish interface strings and page copy.
 * Mirrors en.ts key for key; French is the original language (see fr.ts).
 */

import type { BudgetKey, ProjectTypeKey, SortKey, StatusKey, TypologyKey } from './types.ts';

export const es = {
  site: { name: 'Atelier Ronde', tagline: 'Mirea Solano · arquitecta' },

  a11y: {
    skip: 'Saltar al contenido',
    mainNav: 'Principal',
    langNav: 'Idioma',
    brandHome: 'Atelier Ronde — inicio',
    themeToDark: 'Cambiar al tema oscuro',
    themeToLight: 'Cambiar al tema claro',
    breadcrumb: 'Migas de pan',
    moreProjects: 'Más proyectos',
    filterGroup: 'Filtrar por tipo de edificio',
    filterForm: 'Filtrar proyectos',
    currentLanguage: 'Idioma actual',
  },

  nav: { work: 'Proyectos', studio: 'Estudio', journal: 'Diario', contact: 'Contacto' },

  footer: {
    note: 'Un estudio pequeño para edificios que se curvan. Fundado en 2011 en Lisboa, trabaja en Europa, el norte de África y Japón.',
    studioHeading: 'Estudio',
    workLink: 'Proyectos',
    aboutLink: 'Sobre el estudio',
    journalLink: 'Diario',
    enquiries: 'Consultas',
    contactHeading: 'Contacto',
    address: 'Rua da Curva 14, 1200-109 Lisboa',
    legal: (year: number) =>
      `© ${year} Atelier Ronde. Sitio de demostración: los proyectos, los clientes y los premios son ficticios.`,
    backToTop: 'Volver arriba',
  },

  home: {
    eyebrow: 'Lisboa · en activo desde 2011',
    titleBefore: 'Edificios que se ',
    titleEm: 'curvan',
    titleAfter: ' hacia quienes los habitan.',
    lede: 'Atelier Ronde es el estudio de la arquitecta Mirea Solano. Dibujamos las salas como círculos, arcos y muros continuos: no porque las esquinas estén mal, sino porque una curva puede acoger un patio, un árbol o una conversación como rara vez lo hace un cuadrado.',
    ctaWork: 'Ver la obra',
    ctaContact: 'Empezar una conversación',
    stats: {
      built: 'Construidos',
      builtValue: (n: number) => `${n} proyectos`,
      boards: 'En la mesa de dibujo',
      boardsValue: (n: number) => `${n} en curso`,
      countries: 'Países',
      drawn: 'Dibujados',
      drawnValue: (total: string) => `${total} m²`,
    },
    selected: {
      eyebrow: 'Obra seleccionada',
      title: 'Tres salas que merecen el paseo',
      lede: 'Cada proyecto de esta selección parte de la misma pregunta inicial: ¿qué forma piden de verdad este lugar, esta luz y esta gente?',
      all: (n: number) => `Los ${n} proyectos`,
    },
    approach: {
      eyebrow: 'Método',
      title: 'Tres costumbres del estudio',
      principles: [
        {
          title: 'El lugar dibuja primero',
          body: 'Empezamos por el árbol, la pendiente, el viento dominante, la ventana del vecino. El plano es una respuesta, no una plantilla: por eso ninguno de nuestros edificios comparte contorno.',
        },
        {
          title: 'Una curva tiene que ganarse el sitio',
          body: 'Una curva que no explica nada es un cuadrado con mejores modales. Cada arco de nuestro trabajo se puede remontar a la luz, al movimiento, a la acústica o a la estructura, y dibujamos encantados un muro recto cuando es la respuesta honesta.',
        },
        {
          title: 'Construir con lo que ya está',
          body: 'Tierra apisonada de la excavación, ladrillo del ala demolida, ocho silos que se quedaron en pie. Reutilizar no es una limitación que toleramos: casi siempre es la mejor idea del edificio.',
        },
      ],
    },
    quote:
      'Una sala redonda es generosa con una mesa, una cama, una silla y una persona leyendo, que es para lo que sirve casi toda una casa.',
    quoteFooter: 'Mirea Solano, en el diario',
    journal: {
      eyebrow: 'Diario',
      title: 'Notas desde la mesa de dibujo',
      readMinutes: (n: number) => `${n} min de lectura`,
      readAll: 'Leer el diario',
    },
    cta: {
      title: '¿Tiene un solar con una esquina incómoda?',
      lede: 'Ahí suele estar la mejor sala. Cuéntenoslo: respondemos a todas las consultas en una semana.',
      button: 'Escribir al estudio',
    },
    planLabel: (title: string) => `Plano generado de ${title}`,
  },

  projects: {
    eyebrow: 'Obra',
    title: 'Cada edificio y la forma que defendió',
    lede: (total: number) =>
      `${total} proyectos desde 2018 hasta hoy. Filtre por tipo de edificio o busque un lugar, un material o una palabra que le intrigue.`,
    searchLabel: 'Buscar proyectos',
    searchPlaceholder: 'Oaxaca, madera, patio…',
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
    emptyTitle: 'Nada se ha curvado así todavía.',
    emptyBody: 'Pruebe una búsqueda más amplia o borre los filtros y véalo todo.',
    clearFilters: 'Borrar filtros',
    cardLabel: (title: string) => `Plano de ${title}`,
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
    asideTitle: 'Lo que los planos tuvieron que resolver',
    previous: 'Anterior',
    next: 'Siguiente',
    moreEyebrow: 'Más en esta línea',
    moreTitle: (type: string) => `Otros proyectos de ${type.toLowerCase()}`,
    caption: (title: string, year: number) =>
      `Plano generado: ${title}, ${year}. Sin escala.`,
    planLabel: (title: string) => `Plano de ${title}`,
  },

  studio: {
    eyebrow: 'Estudio',
    title: 'Un estudio pequeño, dibujado en círculos',
    lede: 'Seis personas —cinco en Lisboa, una en Kioto— y una regla que mantenemos desde 2011: no aceptar más proyectos de los que podamos dibujar a mano primero.',
    portraitCaption: 'Mirea Solano · fundadora',
    bioHeading: 'Mirea Solano',
    bio: [
      'Me formé como arquitecta en Barcelona y como ebanista en Girona, en ese orden, que es probablemente la razón por la que pienso los edificios a la escala de una mano. Durante once años trabajé en edificios rectangulares para encargos rectangulares y no era feliz con ello, aunque apenas lo dijera.',
      'Atelier Ronde empezó con un encargo pequeño que nadie quería: una sala de jardín enrollada alrededor de un limonero. El árbol se negó a moverse, así que la sala se curvó. Todo lo que vino después ha partido de una negativa parecida: una pendiente, un silo, nueve vistas, doce habitaciones que no pueden ser iguales.',
      'Me interesan los edificios generosos más que los impresionantes: salas donde la gente se queda, donde la acústica perdona una conversación alta, donde el material se puede reparar a mano dentro de cincuenta años. Casi todo nuestro trabajo se decide en la sección y en los planos de carpintería, no en el render.',
    ],
    signoff: '— Mirea, Lisboa, 2025',
    historyEyebrow: 'Historia',
    historyTitle: 'Catorce años, en breve',
    timeline: [
      { year: '2011', text: 'El estudio se funda en un despacho de dos salas sobre una panadería, en el Alfama de Lisboa.' },
      { year: '2015', text: 'Primer encargo público: una sala de lectura para una biblioteca parroquial, dibujada como una sola curva.' },
      { year: '2018', text: 'Abre los Baños Rotonda en Budapest; el estudio crece hasta seis personas.' },
      { year: '2021', text: 'El Paviljoen Rond se monta en once días sin grúa torre.' },
      { year: '2023', text: 'Termina Casa Curva; el estudio deja de aceptar más de cuatro proyectos al año.' },
      { year: '2025', text: 'La habitación del sol entra en obra: el edificio más pequeño que hemos dibujado.' },
    ],
    peopleEyebrow: 'Equipo',
    peopleTitle: 'Quién dibuja qué',
    people: [
      { name: 'Mirea Solano', role: 'Fundadora, arquitecta · Lisboa' },
      { name: 'Tomás Beirão', role: 'Socio, estructuras · Lisboa' },
      { name: 'Ilse Vandenberg', role: 'Socia, reutilización · Lisboa' },
      { name: 'Noor Haddad', role: 'Jefa de estudio, planos y maquetas · Lisboa' },
      { name: 'Rui Palma', role: 'Director de estudio · Lisboa' },
      { name: 'Kenji Aoki', role: 'Oficio y detalle · Kioto' },
    ],
    workWith: 'Trabajar con el estudio',
    numbersEyebrow: 'El estudio en cifras',
    numbersTitle: 'Lo que podemos afirmar de verdad',
    numbers: {
      projects: 'Proyectos en esta selección',
      completed: 'Terminados y en uso',
      people: 'Personas en el estudio',
      perYear: 'Proyectos aceptados al año',
    },
    fineprint: 'Las cifras cuentan solo la obra publicada en este sitio; nada está estimado.',
    portraitLabel: 'Dibujo circular abstracto usado como retrato del estudio',
  },

  journal: {
    eyebrow: 'Diario',
    title: 'Notas desde la mesa de dibujo',
    lede: 'Ensayos breves sobre curvas, oficio y los argumentos que un edificio da a su favor.',
    readMinutes: (n: number) => `${n} min de lectura`,
    ctaTitle: '¿Prefiere hablarlo?',
    ctaLede: 'Contestamos las cartas, y las contestamos bien.',
    ctaButton: 'Escribir al estudio',
  },

  contact: {
    eyebrow: 'Consultas',
    title: 'Cuéntenos cómo es el lugar',
    lede: 'Cuanto más concreto sea —una pendiente, un árbol, una sala que nunca ha funcionado— mejor podremos responder. Respondemos a todas las consultas en una semana, también a las que no podemos aceptar.',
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
      'Acepto que Atelier Ronde me responda por correo electrónico sobre esta consulta.',
    messageCount: (n: number) => `${n} / 2000 caracteres`,
    submit: 'Enviar consulta',
    fineprint:
      'Guardamos su consulta para responderla y nada más. Sin boletín, sin seguimiento.',
    asideDirect: 'O escriba directamente',
    asideHours: 'Horario del estudio',
    asideHoursText:
      'De lunes a jueves, 09:00 – 18:00 WET. Visitas con cita previa; la estantería de maquetas merece la pena.',
    asideNext: 'Qué ocurre después',
    steps: [
      'La leemos y respondemos en una semana.',
      'Si encaja, una llamada y una visita al solar, sin honorarios.',
      'Si no encaja, se lo decimos y le sugerimos a alguien mejor situado.',
    ],
    errorSummaryForm: 'Su consulta no se ha enviado',
    errorSummaryFields: (n: number) => `Revise ${n} ${n === 1 ? 'campo' : 'campos'}`,
    thankYouTitle: 'Gracias: su consulta ya está con nosotros',
    thankYouLede: (reference: string) =>
      `Referencia ${reference}. Respondemos a todas las consultas en una semana, normalmente antes. Si necesita añadir algo, responda al correo de confirmación o cite la referencia de arriba.`,
    thankYouCta: 'Mientras tanto, vea la obra',
    thankYouBack: 'Volver al estudio',
    projectTypes: {
      house: 'Casa nueva',
      renovation: 'Reforma',
      reuse: 'Reutilización adaptativa',
      civic: 'Equipamiento cívico o cultural',
      hospitality: 'Hotelero y restauración',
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
      name: 'Escriba su nombre: al menos 2 caracteres.',
      nameLong: 'Ese nombre supera los 80 caracteres.',
      email: 'Esa dirección de correo electrónico no parece correcta.',
      emailMissing: 'Escriba una dirección de correo electrónico.',
      organisation: 'El nombre de la organización no debe superar los 120 caracteres.',
      projectType: 'Elija el tipo de proyecto.',
      message: 'Unas palabras más, por favor: al menos 20 caracteres.',
      messageLong: 'El mensaje no debe superar los 2000 caracteres.',
      consent: 'Confirme que podemos responderle.',
      expired:
        'Este formulario ha caducado. Vuelva a enviar su consulta: el texto de abajo se conserva.',
      tooMany: (minutes: number) =>
        `Demasiadas consultas desde esta conexión. Inténtelo de nuevo en ${minutes} minutos.`,
      rateLimited: (minutes: number) =>
        `El estudio ha recibido varias consultas desde esta conexión. Inténtelo de nuevo en ${minutes} minutos o escriba directamente a studio@atelier-ronde.example.`,
      bodyTooLarge:
        'El mensaje era demasiado largo para enviarlo. No supere los 2000 caracteres.',
      badBody: 'No se ha podido leer el formulario. Inténtelo de nuevo.',
    },
  },

  errors: {
    notFoundTitle: 'Esta página no tiene planta',
    notFoundLede:
      'La dirección que pide no forma parte del edificio. Puede que haya cambiado de nombre, o que el plano no existiera nunca.',
    notFoundCta: 'Ver los proyectos',
    serverTitle: 'Algo ha fallado en nuestro lado',
    serverLede:
      'La página no se ha podido dibujar ahora mismo. Si estaba enviando el formulario, no se ha perdido nada: inténtelo otra vez o escriba a studio@atelier-ronde.example.',
    serverCta: 'Volver al estudio',
    serverSecondary: 'Escríbanos',
    backHome: 'Volver al estudio',
  },

  typologies: {
    residential: 'Residencial',
    cultural: 'Cultural',
    civic: 'Cívico',
    hospitality: 'Hotelería',
    reuse: 'Reutilización adaptativa',
  } satisfies Record<TypologyKey, string>,

  statuses: {
    completed: 'Terminado',
    inProgress: 'En obra',
  } satisfies Record<StatusKey, string>,

  sorts: {
    'year-desc': 'Más recientes primero',
    'year-asc': 'Más antiguos primero',
    'area-desc': 'Mayor superficie primero',
    'area-asc': 'Menor superficie primero',
    'title-asc': 'De la A a la Z',
  } satisfies Record<SortKey, string>,

  meta: {
    home: {
      title: 'Atelier Ronde',
      description:
        'Atelier Ronde es el estudio lisboeta de la arquitecta Mirea Solano: edificios dibujados como círculos, arcos y muros continuos.',
    },
    projects: { title: 'Proyectos', description: 'Proyectos seleccionados de Atelier Ronde.' },
    project: (title: string, summary: string) => ({ title, description: summary }),
    studio: {
      title: 'Estudio',
      description:
        'Mirea Solano y cinco colegas en Lisboa: un estudio pequeño para edificios que se curvan.',
    },
    journal: {
      title: 'Diario',
      description: 'Ensayos breves sobre curvas, oficio y los argumentos que un edificio da a su favor.',
    },
    contact: {
      title: 'Consultas',
      description: 'Escriba a Atelier Ronde sobre un solar, un encargo o una sala que nunca ha funcionado.',
    },
    thankYou: { title: 'Gracias', description: 'Su consulta ya está con el estudio.' },
    notFound: { title: 'Página no encontrada', description: 'Esa página no existe.' },
    serverError: { title: 'Error del servidor', description: 'Algo ha fallado.' },
    expired: { title: 'Formulario caducado', description: 'Vuelva a enviar su consulta.' },
    invalid: { title: 'Revise el formulario', description: 'Algunos datos necesitan atención.' },
    notSent: { title: 'Consulta no enviada', description: 'Revise el formulario.' },
    tooMany: { title: 'Demasiadas consultas', description: 'Espere antes de intentarlo de nuevo.' },
  },
};

export type Strings = typeof es;
