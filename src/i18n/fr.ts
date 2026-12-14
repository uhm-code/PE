/**
 * Chaînes d'interface et textes de page — français.
 * Le français est la langue d'origine du site ; ce fichier définit la forme
 * canonique que l'anglais et l'espagnol doivent reproduire.
 *
 * Identité : Pierre Elouard, architecte, installé à Auroville (Inde) depuis 1972.
 */

import type { BudgetKey, ProjectTypeKey, SortKey, StatusKey, TypologyKey } from './types.ts';

export const fr = {
  site: {
    name: 'Atmarati Architects',
    tagline: 'Pierre Elouard · architecte',
    email: 'contact@atmarati.example',
    phone: '+91 413 000 0000',
    phoneHref: '+914130000000',
  },

  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    langNav: 'Langue',
    brandHome: 'Atmarati Architects — accueil',
    themeToDark: 'Passer au thème sombre',
    themeToLight: 'Passer au thème clair',
    breadcrumb: 'Fil d’Ariane',
    moreProjects: 'Autres projets',
    filterGroup: 'Filtrer par type de bâtiment',
    filterForm: 'Filtrer les projets',
    currentLanguage: 'Langue actuelle',
  },

  nav: { work: 'Projets', studio: 'Agence', journal: 'Journal', contact: 'Contact' },

  footer: {
    note: 'L’agence de Pierre Elouard, à Auroville depuis 1972 : des bâtiments de terre, de chaux et de bois, dessinés en courbes pour le climat du Tamil Nadu.',
    studioHeading: 'Atelier',
    workLink: 'Projets',
    aboutLink: 'L’agence',
    journalLink: 'Journal',
    enquiries: 'Demandes',
    contactHeading: 'Contact',
    address: 'Atmarati Architects, Auroville 605101, Tamil Nadu, Inde',
    legal: (year: number) =>
      `© ${year} Atmarati Architects. Site de démonstration — les projets, clients et distinctions présentés sont fictifs.`,
    backToTop: 'Retour en haut',
  },

  home: {
    eyebrow: 'Auroville, Inde · depuis 1972',
    titleBefore: 'Cinquante ans de bâtiments qui ',
    titleEm: 's’incurvent',
    titleAfter: ' sous le soleil du Tamil Nadu.',
    lede: 'Pierre Elouard est arrivé à Auroville en 1972 et n’en est pas reparti. Il dessine depuis des pièces en cercles, en arcs et en murs continus — non que l’angle droit soit fautif, mais parce qu’une courbe tient mieux l’ombre, la mousson et la conversation qu’un carré.',
    ctaWork: 'Voir les projets',
    ctaContact: 'Engager la conversation',
    stats: {
      built: 'Livrés',
      builtValue: (n: number) => `${n} projets`,
      boards: 'Sur la table à dessin',
      boardsValue: (n: number) => `${n} en cours`,
      sites: 'Lieux',
      drawn: 'Dessinés',
      drawnValue: (total: string) => `${total} m²`,
    },
    selected: {
      eyebrow: 'Sélection',
      title: 'Trois pièces qui valent le détour',
      lede: 'Chaque projet ci-dessous part de la même question : quelle forme ce terrain, cette lumière et ces gens réclament-ils vraiment ?',
      all: (n: number) => `Les ${n} projets`,
    },
    approach: {
      eyebrow: 'Démarche',
      title: 'Trois habitudes de l’atelier',
      principles: [
        {
          title: 'Le terrain dessine d’abord',
          body: 'Nous commençons par le banian, la pente, le vent de mousson, la fenêtre du voisin. Le plan est une réponse, pas un gabarit — c’est pourquoi deux de nos bâtiments ne partagent jamais la même silhouette.',
        },
        {
          title: 'Une courbe doit gagner sa place',
          body: 'Une courbe qui n’explique rien est un carré mieux élevé. Chaque arc de notre travail se rattache à l’ombre, au mouvement de l’air, à l’acoustique ou à la structure — et nous dessinons volontiers un mur droit quand c’est la réponse honnête.',
        },
        {
          title: 'Bâtir avec ce qui est déjà là',
          body: 'La terre rouge du terrassement, la chaux du Tamil Nadu, la brique de l’aile démolie, les madriers d’un hangar qu’on ne démonte pas. Réemployer n’est pas une contrainte que l’on tolère ; c’est presque toujours la meilleure idée du bâtiment.',
        },
      ],
    },
    quote:
      'Une pièce ronde est généreuse avec un lit, une natte, une chaise et quelqu’un qui lit à l’ombre — c’est-à-dire l’essentiel de ce à quoi sert une maison sous ce climat.',
    quoteFooter: 'Pierre Elouard, extrait du journal',
    journal: {
      eyebrow: 'Journal',
      title: 'Notes depuis la table à dessin',
      readMinutes: (n: number) => `${n} min de lecture`,
      readAll: 'Lire le journal',
    },
    cta: {
      title: 'Un terrain avec un angle ingrat ?',
      lede: 'C’est souvent là que se trouve la meilleure pièce. Parlez-nous-en — nous répondons à chaque demande sous huit jours.',
      button: 'Écrire à l’atelier',
    },
    planLabel: (title: string) => `Plan généré de ${title}`,
  },

  projects: {
    eyebrow: 'Projets',
    title: 'Chaque bâtiment, et la forme qu’il a défendue',
    lede: (total: number) =>
      `${total} projets, de 1979 à aujourd’hui, tous dans le Tamil Nadu et à Auroville. Filtrez par type de bâtiment, ou cherchez un lieu, un matériau, un mot qui vous intrigue.`,
    searchLabel: 'Rechercher un projet',
    searchPlaceholder: 'Auroville, terre, cour…',
    searchButton: 'Rechercher',
    sortLabel: 'Trier par',
    apply: 'Appliquer',
    allTypes: 'Tous les types',
    showingPrefix: 'Affichage de ',
    showingMiddle: (total: number) => ` sur ${total} projets`,
    showingFor: (q: string) => ` pour « ${q} »`,
    showingIn: (type: string) => ` en ${type}`,
    noneFor: (q: string) => `Aucun projet ne correspond à « ${q} ».`,
    noneFilters: 'Aucun projet ne correspond à ces filtres.',
    emptyTitle: 'Rien ne s’est encore courbé ainsi.',
    emptyBody: 'Élargissez la recherche, ou effacez les filtres pour tout parcourir.',
    clearFilters: 'Effacer les filtres',
    cardLabel: (title: string) => `Plan de ${title}`,
    disclaimer:
      'Les projets présentés sur ce site sont des contenus de démonstration. L’œuvre réelle de Pierre Elouard comprend notamment Recueillement, Courage, l’auditorium de l’Alliance française et des bâtiments scolaires.',
  },

  project: {
    facts: {
      client: 'Maître d’ouvrage',
      location: 'Lieu',
      year: 'Année',
      status: 'Statut',
      area: 'Surface',
      materials: 'Matériaux',
      awards: 'Distinctions',
    },
    asideTitle: 'Ce que les plans devaient résoudre',
    previous: 'Précédent',
    next: 'Suivant',
    moreEyebrow: 'Dans la même veine',
    moreTitle: (type: string) => `Autres projets — ${type.toLowerCase()}`,
    caption: (title: string, year: number) =>
      `Plan généré — ${title}, ${year}. Hors échelle.`,
    planLabel: (title: string) => `Plan de ${title}`,
    disclaimer:
      'Contenu de démonstration : ce projet est fictif. L’œuvre réelle de Pierre Elouard comprend notamment Recueillement, Courage, l’auditorium de l’Alliance française et des bâtiments scolaires.',
  },

  studio: {
    eyebrow: 'Agence',
    title: 'Pierre Elouard',
    lede: 'Architecte et bâtisseur autodidacte · Auroville, Inde',
    portraitCaption: 'Pierre Elouard · Auroville',
    bioHeading: 'Pierre Elouard',
    bio: [
      'Depuis plus de cinquante ans, Pierre Elouard contribue à donner forme à Auroville, la cité internationale expérimentale du Tamil Nadu consacrée à l’unité humaine.',
      'Venu de France dans les premières années d’Auroville, il découvre un plateau aride et érodé. Sans formation d’architecte, il apprend comme Auroville elle-même se construit : en faisant. Dans les années 1970, sur les premiers chantiers, il bâtit les premières maisons d’Auromodèle sous la direction de Roger Anger, l’architecte en chef d’Auroville. Avec Cristo et d’autres, il fonde l’un des premiers services de construction de la communauté, qui réalise des maisons, des écoles et des ateliers. Chaque projet lui apprend quelque chose de nouveau. À la fin des années 1980, il est devenu le principal constructeur d’Auroville : il dirige une équipe de 250 artisans et a réalisé presque tous les grands bâtiments de la cité. Il passe ensuite de la construction à la conception.',
      'Ayant appris de ses mains, Pierre a toujours pensé qu’un bon bâtiment commence par une relation consciente avec la matière. Il a passé des décennies à transmettre ce savoir. Il a formé des maçons, des charpentiers et des électriciens de la région, et il a plaidé pour la création d’une école technique à Auroville. Beaucoup de jeunes architectes ont appris leur métier sur ses chantiers, comme lui avait appris le sien.',
      'Son œuvre couvre Auroville et Pondichéry. On y trouve des maisons particulières comme Recueillement, des logements communautaires comme Courage, l’auditorium de l’Alliance française dans le parc de la Maison Bellocq et des bâtiments scolaires pour les enfants de la région. Avec son agence, Atmarati Architects, il continue de concevoir des bâtiments adaptés au climat de l’Inde du Sud, qui mettent en valeur le savoir-faire local et l’esprit des lieux.',
      'Après un demi-siècle, la vie de Pierre se confond avec l’histoire bâtie d’Auroville. Peu de gens ont autant fait pour transformer une vision sur papier en une ville où l’on vit vraiment.',
    ],
    signoff: 'Atmarati Architects · Auroville',
    historyEyebrow: 'Parcours',
    historyTitle: 'Cinquante ans de chantiers',
    timeline: [
      { year: 'années 1970', text: 'Premières maisons d’Auromodèle, sous la direction de Roger Anger, architecte en chef d’Auroville.' },
      { year: 'années 1970', text: 'Fonde avec Cristo et d’autres l’un des premiers services de construction de la communauté : maisons, écoles, ateliers.' },
      { year: 'fin des années 1980', text: 'Principal constructeur d’Auroville : 250 artisans, et presque tous les grands bâtiments de la cité.' },
      { year: 'années 1990', text: 'Passe de la construction à la conception ; forme maçons, charpentiers et électriciens de la région.' },
      { year: 'aujourd’hui', text: 'Avec Atmarati Architects, conçoit des bâtiments adaptés au climat de l’Inde du Sud, attentifs au savoir-faire local.' },
    ],
    transmissionEyebrow: 'Transmission',
    transmissionTitle: 'Ce qui se transmet',
    transmission: [
      'Il a formé des maçons, des charpentiers et des électriciens de la région.',
      'Il a plaidé pour la création d’une école technique à Auroville.',
      'Beaucoup de jeunes architectes ont appris leur métier sur ses chantiers.',
    ],
    workWith: 'Travailler avec l’agence',
    statsEyebrow: 'L’agence en chiffres',
    statsTitle: 'Ce que l’on peut affirmer',
    stats: [
      { label: 'Années à Auroville', value: '53' },
      { label: 'Artisans au plus fort', value: '250' },
      { label: 'Villes', value: 'Auroville et Pondichéry' },
      { label: 'Agence', value: 'Atmarati Architects' },
    ],
    fineprint: 'Chiffres issus du parcours de Pierre Elouard à Auroville ; aucune estimation.',
    portraitLabel: 'Dessin circulaire abstrait utilisé comme portrait de l’agence',
  },


  journal: {
    eyebrow: 'Journal',
    title: 'Notes depuis la table à dessin',
    lede: 'Courts essais sur les courbes, la mousson et les arguments qu’un bâtiment avance pour lui-même.',
    readMinutes: (n: number) => `${n} min de lecture`,
    ctaTitle: 'Vous préférez en parler ?',
    ctaLede: 'Nous répondons aux lettres, et nous y répondons sérieusement.',
    ctaButton: 'Écrire à l’atelier',
  },

  contact: {
    eyebrow: 'Demandes',
    title: 'Parlez-nous du terrain',
    lede: 'Plus vous êtes précis — une pente, un arbre, une pièce qui n’a jamais fonctionné — mieux nous pourrons répondre. Nous répondons à chaque demande sous huit jours, y compris celles que nous ne pouvons pas prendre.',
    fields: {
      name: 'Nom',
      email: 'Courriel',
      organisation: 'Organisation',
      projectType: 'Type de projet',
      budget: 'Budget',
      message: 'À propos du projet',
      consent: 'Autorisation de réponse',
    },
    optional: '(facultatif)',
    chooseOne: 'Choisir…',
    budgetUndefined: 'Je préfère ne pas le dire pour l’instant',
    consentLabel:
      'J’accepte qu’Atmarati Architects me réponde par courriel au sujet de cette demande.',
    messageCount: (n: number) => `${n} / 2000 caractères`,
    submit: 'Envoyer la demande',
    fineprint:
      'Nous conservons votre demande pour y répondre, rien d’autre. Pas de lettre d’information, pas de pistage.',
    asideDirect: 'Ou écrire directement',
    asideHours: 'Horaires de l’atelier',
    asideHoursText:
      'Du lundi au jeudi, 9 h – 18 h (IST). Visites sur rendez-vous ; l’étagère à maquettes vaut le déplacement.',
    asideNext: 'La suite',
    steps: [
      'Nous lisons et répondons sous huit jours.',
      'Si cela nous convient : un appel et une visite du terrain, sans honoraires.',
      'Sinon, nous le disons et indiquons quelqu’un de mieux placé.',
    ],
    errorSummaryForm: 'Votre demande n’a pas été envoyée',
    errorSummaryFields: (n: number) => `Veuillez vérifier ${n} champ${n > 1 ? 's' : ''}`,
    thankYouTitle: 'Merci — votre demande nous est parvenue',
    thankYouLede: (reference: string) =>
      `Référence ${reference}. Nous répondons à chaque demande sous huit jours, souvent moins. Pour ajouter une précision, répondez au courriel de confirmation ou citez la référence ci-dessus.`,
    thankYouCta: 'Voir les projets en attendant',
    thankYouBack: 'Retour à l’atelier',
    projectTypes: {
      house: 'Maison individuelle',
      renovation: 'Rénovation',
      reuse: 'Réaffectation',
      civic: 'Équipement public ou culturel',
      hospitality: 'Hôtellerie',
      competition: 'Concours ou recherche',
    } satisfies Record<ProjectTypeKey, string>,
    budgets: {
      under100: 'Moins de 100 k€',
      '100to250': '100 k€ – 250 k€',
      '250to750': '250 k€ – 750 k€',
      over750: '750 k€ et plus',
      undefined: 'Pas encore défini',
    } satisfies Record<BudgetKey, string>,
    honeypotLabel: 'Laissez ce champ vide',
  },

  form: {
    errors: {
      name: 'Indiquez votre nom — au moins 2 caractères.',
      nameLong: 'Ce nom dépasse 80 caractères.',
      email: 'Cette adresse ne semble pas valide.',
      emailMissing: 'Indiquez une adresse de courriel.',
      organisation: 'Gardez le nom de l’organisation sous 120 caractères.',
      projectType: 'Choisissez le type de projet.',
      message: 'Encore quelques mots, s’il vous plaît — au moins 20 caractères.',
      messageLong: 'Gardez le message sous 2000 caractères.',
      consent: 'Merci de confirmer que nous pouvons vous répondre.',
      expired:
        'Ce formulaire a expiré. Renvoyez votre demande — le texte ci-dessous est conservé.',
      tooMany: (minutes: number) =>
        `Trop de demandes depuis cette connexion. Réessayez dans ${minutes} minutes.`,
      rateLimited: (minutes: number) =>
        `L’atelier a reçu plusieurs demandes depuis cette connexion. Réessayez dans ${minutes} minutes, ou écrivez à contact@atmarati.example.`,
      bodyTooLarge:
        'Ce message était trop long. Restez sous 2000 caractères.',
      badBody: 'Le formulaire n’a pas pu être lu. Merci de réessayer.',
    },
  },

  errors: {
    notFoundTitle: 'Cette page n’a pas de plan',
    notFoundLede:
      'L’adresse demandée ne fait pas partie du bâtiment. Elle a peut-être été renommée, ou le dessin n’a jamais existé.',
    notFoundCta: 'Parcourir les projets',
    serverTitle: 'Quelque chose a échoué de notre côté',
    serverLede:
      'La page n’a pas pu être dessinée à l’instant. Rien n’est perdu si vous envoyiez une demande — réessayez, ou écrivez à contact@atmarati.example.',
    serverCta: 'Retour à l’atelier',
    serverSecondary: 'Nous écrire plutôt',
    backHome: 'Retour à l’atelier',
  },

  typologies: {
    residential: 'Résidentiel',
    cultural: 'Culturel',
    civic: 'Équipement public',
    hospitality: 'Hôtellerie',
    reuse: 'Réaffectation',
  } satisfies Record<TypologyKey, string>,

  statuses: {
    completed: 'Livré',
    inProgress: 'En chantier',
  } satisfies Record<StatusKey, string>,

  sorts: {
    'year-desc': 'Plus récents',
    'year-asc': 'Plus anciens',
    'area-desc': 'Plus grands',
    'area-asc': 'Plus petits',
    'title-asc': 'A → Z',
  } satisfies Record<SortKey, string>,

  meta: {
    home: {
      title: 'Atmarati Architects',
      description:
        'Pierre Elouard, architecte à Auroville depuis 1972 : des bâtiments de terre et de chaux, dessinés en cercles, en arcs et en murs continus.',
    },
    projects: {
      title: 'Projets',
      description: 'Une sélection de projets d’Atmarati Architects, à Auroville et dans le Tamil Nadu.',
    },
    project: (title: string, summary: string) => ({ title, description: summary }),
    studio: {
      title: 'Agence',
      description:
        'Pierre Elouard, architecte et bâtisseur autodidacte à Auroville depuis plus de cinquante ans.',
    },
    journal: {
      title: 'Journal',
      description:
        'Courts essais sur les courbes, la mousson et les arguments qu’un bâtiment avance pour lui-même.',
    },
    contact: {
      title: 'Demandes',
      description:
        'Écrire à Atmarati Architects à propos d’un terrain, d’un programme ou d’une pièce qui n’a jamais fonctionné.',
    },
    thankYou: { title: 'Merci', description: 'Votre demande est arrivée à l’atelier.' },
    notFound: { title: 'Page introuvable', description: 'Cette page n’existe pas.' },
    serverError: { title: 'Erreur serveur', description: 'Quelque chose a échoué.' },
    expired: { title: 'Formulaire expiré', description: 'Merci de renvoyer votre demande.' },
    invalid: {
      title: 'Vérifiez le formulaire',
      description: 'Quelques détails demandent votre attention.',
    },
    notSent: { title: 'Demande non envoyée', description: 'Vérifiez le formulaire.' },
    tooMany: {
      title: 'Trop de demandes',
      description: 'Merci de patienter avant de réessayer.',
    },
  },
};

export type Strings = typeof fr;
