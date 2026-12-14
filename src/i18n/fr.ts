/**
 * Chaînes d'interface et textes de page — français.
 * Le français est la langue d'origine du site ; ce fichier définit la forme
 * canonique que l'anglais et l'espagnol doivent reproduire.
 */

import type { BudgetKey, ProjectTypeKey, SortKey, StatusKey, TypologyKey } from './types.ts';

export const fr = {
  site: { name: 'Atelier Ronde', tagline: 'Mirea Solano · architecte' },

  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    langNav: 'Langue',
    brandHome: 'Atelier Ronde — accueil',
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
    note: 'Un petit atelier pour des bâtiments qui s’incurvent. Fondé en 2011 à Lisbonne, actif en Europe, en Afrique du Nord et au Japon.',
    studioHeading: 'Atelier',
    workLink: 'Projets',
    aboutLink: 'L’agence',
    journalLink: 'Journal',
    enquiries: 'Demandes',
    contactHeading: 'Contact',
    address: 'Rua da Curva 14, 1200-109 Lisbonne',
    legal: (year: number) =>
      `© ${year} Atelier Ronde. Site de démonstration — projets, clients et distinctions sont fictifs.`,
    backToTop: 'Retour en haut',
  },

  home: {
    eyebrow: 'Lisbonne · en pratique depuis 2011',
    titleBefore: 'Des bâtiments qui ',
    titleEm: 's’incurvent',
    titleAfter: ' vers ceux qui les habitent.',
    lede: 'L’Atelier Ronde est le studio de l’architecte Mirea Solano. Nous dessinons des pièces en cercles, en arcs et en murs continus — non que l’angle droit soit fautif, mais parce qu’une courbe peut tenir une cour, un arbre ou une conversation comme un carré y parvient rarement.',
    ctaWork: 'Voir les projets',
    ctaContact: 'Engager la conversation',
    stats: {
      built: 'Livrés',
      builtValue: (n: number) => `${n} projets`,
      boards: 'Sur la table à dessin',
      boardsValue: (n: number) => `${n} en cours`,
      countries: 'Pays',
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
          body: 'Nous commençons par l’arbre, la pente, le vent dominant, la fenêtre du voisin. Le plan est une réponse, pas un gabarit — c’est pourquoi deux de nos bâtiments ne partagent jamais la même silhouette.',
        },
        {
          title: 'Une courbe doit gagner sa place',
          body: 'Une courbe qui n’explique rien est un carré mieux élevé. Chaque arc de notre travail se rattache à la lumière, au mouvement, à l’acoustique ou à la structure — et nous dessinons volontiers un mur droit quand c’est la réponse honnête.',
        },
        {
          title: 'Bâtir avec ce qui est déjà là',
          body: 'La terre crue du terrassement, la brique de l’aile démolie, huit silos laissés debout. Réemployer n’est pas une contrainte que l’on tolère ; c’est presque toujours la meilleure idée du bâtiment.',
        },
      ],
    },
    quote:
      'Une pièce ronde est généreuse avec une table, un lit, une chaise et quelqu’un qui lit — c’est-à-dire l’essentiel de ce à quoi sert une maison.',
    quoteFooter: 'Mirea Solano, extrait du journal',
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
      `${total} projets depuis 2018. Filtrez par type de bâtiment, ou cherchez un lieu, un matériau, un mot qui vous intrigue.`,
    searchLabel: 'Rechercher un projet',
    searchPlaceholder: 'Oaxaca, bois, cour…',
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
  },

  studio: {
    eyebrow: 'Agence',
    title: 'Un petit atelier, dessiné en cercles',
    lede: 'Six personnes — cinq à Lisbonne, une à Kyoto — et une règle tenue depuis 2011 : ne jamais accepter plus de projets que nous ne pouvons en dessiner à la main.',
    portraitCaption: 'Mirea Solano · fondatrice',
    bioHeading: 'Mirea Solano',
    bio: [
      'Je me suis formée comme architecte à Barcelone et comme ébéniste à Gérone, dans cet ordre, ce qui explique sans doute que je pense les bâtiments à l’échelle de la main. Pendant onze ans, j’ai travaillé sur des bâtiments rectangulaires pour des programmes rectangulaires, et j’en étais discrètement malheureuse.',
      'L’Atelier Ronde a commencé par une petite commande que personne ne voulait : une pièce de jardin enroulée autour d’un citronnier. L’arbre a refusé de bouger, la pièce s’est donc courbée. Tout ce qui a suivi est parti d’un refus du même ordre — une pente, un silo, neuf vues, douze chambres qui ne peuvent pas être égales.',
      'Ce qui m’intéresse, ce sont les bâtiments généreux plutôt qu’impressionnants : des pièces où l’on s’attarde, où l’acoustique pardonne une conversation forte, où la matière pourra être réparée à la main dans cinquante ans. L’essentiel de notre travail se décide en coupe et dans les dessins d’agencement, pas dans l’image de synthèse.',
    ],
    signoff: '— Mirea, Lisbonne, 2025',
    historyEyebrow: 'Histoire',
    historyTitle: 'Quatorze années, en bref',
    timeline: [
      { year: '2011', text: 'L’atelier ouvre dans deux pièces au-dessus d’une boulangerie, à Alfama, Lisbonne.' },
      { year: '2015', text: 'Première commande publique : une salle de lecture pour une bibliothèque paroissiale, dessinée d’une seule courbe.' },
      { year: '2018', text: 'Les Bains Rotonde ouvrent à Budapest ; l’atelier passe à six personnes.' },
      { year: '2021', text: 'Le Paviljoen Rond est assemblé en onze jours, sans grue à tour.' },
      { year: '2023', text: 'Casa Curva est livrée ; l’atelier cesse d’accepter plus de quatre projets par an.' },
      { year: '2025', text: 'La Chambre du soleil entre en chantier — le plus petit bâtiment que nous ayons dessiné.' },
    ],
    peopleEyebrow: 'Équipe',
    peopleTitle: 'Qui dessine quoi',
    people: [
      { name: 'Mirea Solano', role: 'Fondatrice, architecte · Lisbonne' },
      { name: 'Tomás Beirão', role: 'Associé, structures · Lisbonne' },
      { name: 'Ilse Vandenberg', role: 'Associée, réaffectation · Lisbonne' },
      { name: 'Noor Haddad', role: 'Responsable des plans et des maquettes · Lisbonne' },
      { name: 'Rui Palma', role: 'Direction de l’atelier · Lisbonne' },
      { name: 'Kenji Aoki', role: 'Mise en œuvre et détails · Kyoto' },
    ],
    workWith: 'Travailler avec l’atelier',
    numbersEyebrow: 'L’atelier en chiffres',
    numbersTitle: 'Ce que nous pouvons vraiment affirmer',
    numbers: {
      projects: 'Projets dans ce portfolio',
      completed: 'Livrés et en usage',
      people: 'Personnes à l’atelier',
      perYear: 'Projets acceptés par an',
    },
    fineprint: 'Les chiffres ne comptent que le travail publié sur ce site ; rien n’est estimé.',
    portraitLabel: 'Dessin circulaire abstrait utilisé comme portrait de l’atelier',
  },

  journal: {
    eyebrow: 'Journal',
    title: 'Notes depuis la table à dessin',
    lede: 'Courts essais sur les courbes, la main-d’œuvre et les arguments qu’un bâtiment avance pour lui-même.',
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
      'J’accepte que l’Atelier Ronde me réponde par courriel au sujet de cette demande.',
    messageCount: (n: number) => `${n} / 2000 caractères`,
    submit: 'Envoyer la demande',
    fineprint:
      'Nous conservons votre demande pour y répondre, rien d’autre. Pas de lettre d’information, pas de pistage.',
    asideDirect: 'Ou écrire directement',
    asideHours: 'Horaires de l’atelier',
    asideHoursText:
      'Du lundi au jeudi, 9 h – 18 h (WET). Visites sur rendez-vous ; l’étagère à maquettes vaut le déplacement.',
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
        `L’atelier a reçu plusieurs demandes depuis cette connexion. Réessayez dans ${minutes} minutes, ou écrivez à studio@atelier-ronde.example.`,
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
      'La page n’a pas pu être dessinée à l’instant. Rien n’est perdu si vous envoyiez une demande — réessayez, ou écrivez à studio@atelier-ronde.example.',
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
      title: 'Atelier Ronde',
      description:
        'L’Atelier Ronde est le studio lisboète de l’architecte Mirea Solano — des bâtiments dessinés en cercles, en arcs et en murs continus.',
    },
    projects: {
      title: 'Projets',
      description: 'Une sélection de projets de l’Atelier Ronde.',
    },
    project: (title: string, summary: string) => ({ title, description: summary }),
    studio: {
      title: 'Agence',
      description:
        'Mirea Solano et cinq collègues à Lisbonne : un petit atelier pour des bâtiments qui s’incurvent.',
    },
    journal: {
      title: 'Journal',
      description:
        'Courts essais sur les courbes, la main-d’œuvre et les arguments qu’un bâtiment avance pour lui-même.',
    },
    contact: {
      title: 'Demandes',
      description:
        'Écrire à l’Atelier Ronde à propos d’un terrain, d’un programme ou d’une pièce qui n’a jamais fonctionné.',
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
