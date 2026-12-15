/**
 * Italian interface strings and page copy.
 * French is the original language (see fr.ts); this file must mirror its shape.
 * Identity: Pierre Elouard, architect, in Auroville (India) since 1972.
 */

import type { BudgetKey, ProjectTypeKey, SortKey, StatusKey, TypologyKey } from './types.ts';

export const it = {
  site: {
    name: 'Atmarati Architects',
    tagline: 'Pierre Elouard · architetto',
    email: 'contact@atmarati.example',
    phone: '+91 413 000 0000',
    phoneHref: '+914****0000',
  },

  a11y: {
    skip: 'Vai al contenuto',
    mainNav: 'Principale',
    langNav: 'Lingua',
    brandHome: 'Atmarati Architects — pagina iniziale',
    themeToDark: 'Passa al tema scuro',
    themeToLight: 'Passa al tema chiaro',
    breadcrumb: 'Percorso di navigazione',
    moreProjects: 'Altri progetti',
    filterGroup: 'Filtra per tipo di edificio',
    filterForm: 'Filtra i progetti',
    currentLanguage: 'Lingua attuale',
  },

  nav: { work: 'Opere', studio: 'Studio', journal: 'Diario', contact: 'Contatti' },

  footer: {
    note: 'Lo studio di Pierre Elouard, ad Auroville dal 1972: edifici in terra, calce e legno, disegnati in curve per il clima del Tamil Nadu.',
    studioHeading: 'Studio',
    workLink: 'Opere',
    aboutLink: 'Lo studio',
    journalLink: 'Diario',
    enquiries: 'Richieste',
    contactHeading: 'Contatti',
    address: 'Atmarati Architects, Auroville 605101, Tamil Nadu, India',
    legal: (year: number) =>
      `© ${year} Atmarati Architects. Sito dimostrativo — i progetti, i committenti e i premi mostrati sono di fantasia.`,
    backToTop: 'Torna in alto',
  },

  home: {
    eyebrow: 'Auroville, India · dal 1972',
    titleBefore: 'Cinquant’anni di edifici che ',
    titleEm: 'si curvano',
    titleAfter: ' sotto il sole del Tamil Nadu.',
    lede: 'Pierre Elouard è arrivato ad Auroville nel 1972 e non se n’è più andato. Da allora disegna stanze come cerchi, archi e muri continui — non perché gli angoli siano sbagliati, ma perché una curva custodisce l’ombra, il monsone e la conversazione meglio di un quadrato.',
    ctaWork: 'Guardate le opere',
    ctaContact: 'Iniziamo a parlarne',
    stats: {
      built: 'Costruiti',
      builtValue: (n: number) => `${n} progetti`,
      boards: 'Sul tavolo',
      boardsValue: (n: number) => `${n} in corso`,
      sites: 'Luoghi',
      drawn: 'Disegnati',
      drawnValue: (total: string) => `${total} m²`,
    },
    selected: {
      eyebrow: 'Opere scelte',
      title: 'Tre stanze per cui vale la camminata',
      lede: 'Ogni progetto qui sotto nasce dalla stessa domanda iniziale: quale forma vogliono davvero questo terreno, questa luce e queste persone?',
      all: (n: number) => `Tutti i ${n} progetti`,
    },
    approach: {
      eyebrow: 'Metodo',
      title: 'Tre abitudini dello studio',
      principles: [
        {
          title: 'Disegna prima il terreno',
          body: 'Partiamo dal baniano, dalla pendenza, dal vento del monsone, dalla finestra del vicino. La pianta è una risposta, non un modello — per questo nessuno dei nostri edifici condivide il profilo di un altro.',
        },
        {
          title: 'Una curva deve guadagnarsi il suo posto',
          body: 'Una curva che non spiega nulla è un quadrato con le buone maniere. Ogni arco del nostro lavoro risale all’ombra, al movimento dell’aria, all’acustica o alla struttura — e disegniamo volentieri un muro dritto quando è la risposta onesta.',
        },
        {
          title: 'Costruire con ciò che c’è già',
          body: 'Terra rossa dallo scavo, calce del Tamil Nadu, mattoni dall’ala demolita, le travi di un capannone che nessuno vuole buttare giù. Il riuso non è un vincolo che sopportiamo: di solito è l’idea migliore dell’edificio.',
        },
      ],
    },
    quote:
      'Una stanza rotonda è generosa con un letto, una stuoia, una sedia e una persona che legge all’ombra — cioè con quasi tutto ciò per cui serve una casa in questo clima.',
    quoteFooter: 'Pierre Elouard, dal diario',
    journal: {
      eyebrow: 'Diario',
      title: 'Appunti dal tavolo da disegno',
      readMinutes: (n: number) => `${n} min di lettura`,
      readAll: 'Leggete il diario',
    },
    cta: {
      title: 'Avete un terreno con un angolo scomodo?',
      lede: 'Di solito è lì che sta la stanza migliore. Raccontatecelo — rispondiamo a ogni richiesta entro una settimana.',
      button: 'Scrivete allo studio',
    },
    planLabel: (title: string) => `Pianta generata di ${title}`,
  },

  projects: {
    eyebrow: 'Opere',
    title: 'Ogni edificio, e la forma che ha reclamato',
    lede: (total: number) =>
      `${total} progetti, dal 1979 a oggi, tutti in Tamil Nadu e ad Auroville. Filtrate per tipo di edificio, oppure cercate un luogo, un materiale o una parola che vi incuriosisce.`,
    searchLabel: 'Cerca nei progetti',
    searchPlaceholder: 'Auroville, terra, cortile…',
    searchButton: 'Cerca',
    sortLabel: 'Ordina per',
    apply: 'Applica',
    allTypes: 'Tutti i tipi',
    showingPrefix: 'Mostrati ',
    showingMiddle: (total: number) => ` di ${total} progetti`,
    showingFor: (q: string) => ` per «${q}»`,
    showingIn: (type: string) => ` in ${type}`,
    noneFor: (q: string) => `Nessun progetto corrisponde a «${q}».`,
    noneFilters: 'Nessun progetto corrisponde a questi filtri.',
    emptyTitle: 'Niente si curva ancora così.',
    emptyBody: 'Provate una ricerca più ampia, oppure cancellate i filtri e guardate tutto.',
    clearFilters: 'Cancella i filtri',
    cardLabel: (title: string) => `Pianta di ${title}`,
    disclaimer:
      'I progetti mostrati su questo sito sono contenuti dimostrativi. Le opere reali di Pierre Elouard comprendono Recueillement, Courage, l’auditorium dell’Alliance française e edifici scolastici.',
  },

  project: {
    facts: {
      client: 'Committente',
      location: 'Luogo',
      year: 'Anno',
      status: 'Stato',
      area: 'Superficie',
      materials: 'Materiali',
      awards: 'Riconoscimenti',
    },
    asideTitle: 'Ciò che i disegni dovevano risolvere',
    previous: 'Precedente',
    next: 'Successivo',
    moreEyebrow: 'Altro nello stesso spirito',
    moreTitle: (type: string) => `Altre opere di tipo ${type.toLowerCase()}`,
    caption: (title: string, year: number) =>
      `Pianta generata — ${title}, ${year}. Non in scala.`,
    planLabel: (title: string) => `Pianta di ${title}`,
    disclaimer:
      'Contenuto dimostrativo: questo progetto è di fantasia. Le opere reali di Pierre Elouard comprendono Recueillement, Courage, l’auditorium dell’Alliance française e edifici scolastici.',
  },

  studio: {
    eyebrow: 'Studio',
    title: 'Pierre Elouard',
    lede: 'Architetto e costruttore autodidatta · Auroville, India',
    portraitCaption: 'Pierre Elouard · Auroville',
    bioHeading: 'Pierre Elouard',
    bio: [
      'Da più di cinquant’anni Pierre Elouard contribuisce a dare forma ad Auroville, la città internazionale sperimentale del Tamil Nadu dedicata all’unità umana.',
      'Arrivato dalla Francia nei primi anni di Auroville, trovò un altopiano arido ed eroso. Senza alcuna formazione da architetto, imparò come si costruisce Auroville stessa: facendo. Negli anni Settanta, nei primi cantieri, costruì le prime case di Auromodèle sotto la direzione di Roger Anger, architetto capo di Auroville. Con Cristo e altri fondò uno dei primi servizi di costruzione della comunità, che realizzò case, scuole e laboratori. Ogni progetto gli insegnava qualcosa di nuovo. Alla fine degli anni Ottanta era diventato il principale costruttore di Auroville: guidava una squadra di 250 artigiani e aveva realizzato quasi tutti i grandi edifici della città. Passò poi dalla costruzione alla progettazione.',
      'Avendo imparato con le mani, Pierre ha sempre pensato che un buon edificio cominci da un rapporto consapevole con la materia. Ha passato decenni a trasmettere quel sapere. Ha formato muratori, falegnami ed elettricisti della regione, e si è battuto per la creazione di una scuola tecnica ad Auroville. Molti giovani architetti hanno imparato il mestiere nei suoi cantieri, come lui aveva imparato il suo.',
      'La sua opera comprende Auroville e Puducherry: case private come Recueillement, abitazioni comunitarie come Courage, l’auditorium dell’Alliance française nel parco di Maison Bellocq e edifici scolastici per i bambini della regione. Con il suo studio, Atmarati Architects, continua a progettare edifici adatti al clima dell’India del Sud, che valorizzano il saper fare locale e lo spirito dei luoghi.',
      'Dopo mezzo secolo, la vita di Pierre si confonde con la storia costruita di Auroville. Poche persone hanno fatto altrettanto per trasformare una visione sulla carta in una città dove si vive davvero.',
    ],
    signoff: 'Atmarati Architects · Auroville',
    historyEyebrow: 'Percorso',
    historyTitle: 'Cinquant’anni di cantieri',
    timeline: [
      { year: 'anni 1970', text: 'Le prime case di Auromodèle, sotto la direzione di Roger Anger, architetto capo di Auroville.' },
      { year: 'anni 1970', text: 'Con Cristo e altri fonda uno dei primi servizi di costruzione della comunità: case, scuole, laboratori.' },
      { year: 'fine anni 1980', text: 'Principale costruttore di Auroville: 250 artigiani e quasi tutti i grandi edifici della città.' },
      { year: 'anni 1990', text: 'Passa dalla costruzione alla progettazione; forma muratori, falegnami ed elettricisti della regione.' },
      { year: 'oggi', text: 'Con Atmarati Architects progetta edifici adatti al clima dell’India del Sud e attenti al saper fare locale.' },
    ],
    transmissionEyebrow: 'Trasmissione',
    transmissionTitle: 'Ciò che si trasmette',
    transmission: [
      'Ha formato muratori, falegnami ed elettricisti della regione.',
      'Si è battuto per la creazione di una scuola tecnica ad Auroville.',
      'Molti giovani architetti hanno imparato il mestiere nei suoi cantieri.',
    ],
    workWith: 'Lavorate con lo studio',
    statsEyebrow: 'Lo studio in cifre',
    statsTitle: 'Ciò che si può affermare',
    stats: [
      { label: 'Anni ad Auroville', value: '53' },
      { label: 'Artigiani nel periodo di punta', value: '250' },
      { label: 'Città', value: 'Auroville e Puducherry' },
      { label: 'Studio', value: 'Atmarati Architects' },
    ],
    fineprint: 'Dati tratti dal percorso di Pierre Elouard ad Auroville; nulla è stimato.',
    portraitLabel: 'Disegno circolare astratto usato come ritratto dello studio',
  },

  journal: {
    eyebrow: 'Diario',
    title: 'Appunti dal tavolo da disegno',
    lede: 'Brevi testi sulle curve, sul monsone e sulle ragioni che un edificio porta a proprio favore.',
    readMinutes: (n: number) => `${n} min di lettura`,
    ctaTitle: 'Preferite parlarne a voce?',
    ctaLede: 'Rispondiamo alle lettere, e rispondiamo sul serio.',
    ctaButton: 'Scrivete allo studio',
  },

  contact: {
    eyebrow: 'Richieste',
    title: 'Raccontateci il terreno',
    lede: 'Più siete precisi — una pendenza, un albero, una stanza che non ha mai funzionato — meglio possiamo rispondere. Rispondiamo a ogni richiesta entro una settimana, comprese quelle che non possiamo accettare.',
    fields: {
      name: 'Nome',
      email: 'Email',
      organisation: 'Organizzazione',
      projectType: 'Tipo di progetto',
      budget: 'Budget',
      message: 'Il progetto',
      consent: 'Permesso di rispondere',
    },
    optional: '(facoltativo)',
    chooseOne: 'Scegliete…',
    budgetUndefined: 'Preferisco non dirlo ora',
    consentLabel:
      'Acconsento che Atmarati Architects mi risponda via email in merito a questa richiesta.',
    messageCount: (n: number) => `${n} / 2000 caratteri`,
    submit: 'Invia la richiesta',
    fineprint:
      'Conserviamo la vostra richiesta per rispondervi, e nulla di più. Nessuna newsletter, nessun tracciamento.',
    asideDirect: 'Oppure scrivete direttamente',
    asideHours: 'Orari dello studio',
    asideHoursText:
      'Da lunedì a giovedì, 09:00 – 18:00 IST. Visite su appuntamento; la mensola dei modelli vale il viaggio.',
    asideNext: 'Cosa succede dopo',
    steps: [
      'La leggiamo e rispondiamo entro una settimana.',
      'Se il progetto è adatto, una chiamata e una visita al terreno — senza compenso.',
      'Se non lo è, ve lo diciamo e vi indichiamo chi è messo meglio di noi.',
    ],
    errorSummaryForm: 'La richiesta non è stata inviata',
    errorSummaryFields: (n: number) => `Controllate ${n} ${n === 1 ? 'campo' : 'campi'}`,
    thankYouTitle: 'Grazie — la vostra richiesta è arrivata',
    thankYouLede: (reference: string) =>
      `Riferimento ${reference}. Rispondiamo a ogni richiesta entro una settimana, di solito prima. Se dovete aggiungere qualcosa, rispondete all’email di conferma o citate il riferimento qui sopra.`,
    thankYouCta: 'Intanto guardate le opere',
    thankYouBack: 'Tornate allo studio',
    projectTypes: {
      house: 'Nuova casa',
      renovation: 'Ristrutturazione',
      reuse: 'Riuso adattivo',
      civic: 'Civico o culturale',
      hospitality: 'Ospitalità',
      competition: 'Concorso o ricerca',
    } satisfies Record<ProjectTypeKey, string>,
    budgets: {
      under100: 'Meno di 100 k€',
      '100to250': '100 k€ – 250 k€',
      '250to750': '250 k€ – 750 k€',
      over750: '750 k€ e oltre',
      undefined: 'Non ancora definito',
    } satisfies Record<BudgetKey, string>,
    honeypotLabel: 'Lasciate vuoto questo campo',
  },

  form: {
    errors: {
      name: 'Indicate il vostro nome — almeno 2 caratteri.',
      nameLong: 'Il nome supera gli 80 caratteri.',
      email: 'Questo indirizzo email non sembra corretto.',
      emailMissing: 'Indicate un indirizzo email.',
      organisation: 'Mantenete il nome dell’organizzazione sotto i 120 caratteri.',
      projectType: 'Scegliete il tipo di progetto.',
      message: 'Ancora qualche parola — almeno 20 caratteri.',
      messageLong: 'Mantenete il messaggio sotto i 2000 caratteri.',
      consent: 'Confermate che possiamo rispondervi.',
      expired:
        'Questo modulo è scaduto. Inviate di nuovo la richiesta — il testo qui sotto è conservato.',
      tooMany: (minutes: number) =>
        `Troppe richieste da questa connessione. Riprovate tra ${minutes} minuti.`,
      rateLimited: (minutes: number) =>
        `Lo studio ha ricevuto diverse richieste da questa connessione. Riprovate tra ${minutes} minuti, oppure scrivete direttamente a contact@atmarati.example.`,
      bodyTooLarge:
        'Il messaggio era troppo lungo per essere inviato. Mantenetelo sotto i 2000 caratteri.',
      badBody: 'Il modulo non è stato letto. Riprovate.',
    },
  },

  errors: {
    notFoundTitle: 'Questa pagina non ha una pianta',
    notFoundLede:
      'L’indirizzo richiesto non fa parte dell’edificio. Potrebbe essere stato rinominato, oppure il disegno potrebbe non essere mai esistito.',
    notFoundCta: 'Sfogliate i progetti',
    serverTitle: 'Qualcosa non ha funzionato da parte nostra',
    serverLede:
      'La pagina non è stata disegnata. Se stavate inviando la richiesta, nulla di ciò che avete scritto è andato perduto — riprovate, oppure scrivete a contact@atmarati.example.',
    serverCta: 'Tornate allo studio',
    serverSecondary: 'Scriveteci invece',
    backHome: 'Tornate allo studio',
  },

  typologies: {
    residential: 'Residenziale',
    cultural: 'Culturale',
    civic: 'Civico',
    hospitality: 'Ospitalità',
    reuse: 'Riuso adattivo',
  } satisfies Record<TypologyKey, string>,

  statuses: {
    completed: 'Completato',
    inProgress: 'In costruzione',
  } satisfies Record<StatusKey, string>,

  sorts: {
    'year-desc': 'Più recenti',
    'year-asc': 'Più vecchi',
    'area-desc': 'Più grandi',
    'area-asc': 'Più piccoli',
    'title-asc': 'A–Z',
  } satisfies Record<SortKey, string>,

  meta: {
    home: {
      title: 'Atmarati Architects',
      description:
        'Pierre Elouard, architetto ad Auroville dal 1972: edifici in terra e calce, disegnati come cerchi, archi e muri continui.',
    },
    projects: {
      title: 'Opere',
      description: 'Progetti scelti di Atmarati Architects, ad Auroville e in tutto il Tamil Nadu.',
    },
    project: (title: string, summary: string) => ({ title, description: summary }),
    studio: {
      title: 'Studio',
      description:
        'Pierre Elouard, architetto e costruttore autodidatta, ad Auroville da più di cinquant’anni.',
    },
    journal: {
      title: 'Diario',
      description:
        'Brevi testi sulle curve, sul monsone e sulle ragioni che un edificio porta a proprio favore.',
    },
    contact: {
      title: 'Richieste',
      description:
        'Scrivete ad Atmarati Architects per un terreno, un programma o una stanza che non ha mai funzionato.',
    },
    thankYou: { title: 'Grazie', description: 'La vostra richiesta è arrivata allo studio.' },
    notFound: { title: 'Pagina non trovata', description: 'Questa pagina non esiste.' },
    serverError: { title: 'Errore del server', description: 'Qualcosa non ha funzionato.' },
    expired: { title: 'Modulo scaduto', description: 'Inviate di nuovo la richiesta.' },
    invalid: { title: 'Controllate il modulo', description: 'Alcuni dati richiedono attenzione.' },
    notSent: { title: 'Richiesta non inviata', description: 'Controllate il modulo.' },
    tooMany: { title: 'Troppe richieste', description: 'Attendete prima di riprovare.' },
  },
};

export type Strings = typeof it;
