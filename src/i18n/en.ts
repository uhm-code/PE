/**
 * English interface strings and page copy.
 * French is the original language (see fr.ts); this file must mirror its shape.
 */

import type { BudgetKey, ProjectTypeKey, SortKey, StatusKey, TypologyKey } from './types.ts';

export const en = {
  site: { name: 'Atelier Ronde', tagline: 'Mirea Solano · architect' },

  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main',
    langNav: 'Language',
    brandHome: 'Atelier Ronde — home',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    breadcrumb: 'Breadcrumb',
    moreProjects: 'More projects',
    filterGroup: 'Filter by building type',
    filterForm: 'Filter projects',
    currentLanguage: 'Current language',
  },

  nav: { work: 'Work', studio: 'Studio', journal: 'Journal', contact: 'Contact' },

  footer: {
    note: 'A small studio for buildings that curve. Founded 2011 in Lisbon, working across Europe, North Africa and Japan.',
    studioHeading: 'Studio',
    workLink: 'Work',
    aboutLink: 'About the studio',
    journalLink: 'Journal',
    enquiries: 'Enquiries',
    contactHeading: 'Contact',
    address: 'Rua da Curva 14, 1200-109 Lisboa',
    legal: (year: number) =>
      `© ${year} Atelier Ronde. Demonstration site — projects, clients and awards are fictional.`,
    backToTop: 'Back to top',
  },

  home: {
    eyebrow: 'Lisbon · practising since 2011',
    titleBefore: 'Buildings that ',
    titleEm: 'curve',
    titleAfter: ' toward the people in them.',
    lede: 'Atelier Ronde is the studio of architect Mirea Solano. We draw rooms as circles, arcs and continuous walls — not because corners are wrong, but because a curve can hold a courtyard, a tree, or a conversation in a way a square rarely does.',
    ctaWork: 'See the work',
    ctaContact: 'Start a conversation',
    stats: {
      built: 'Built',
      builtValue: (n: number) => `${n} projects`,
      boards: 'On the boards',
      boardsValue: (n: number) => `${n} in progress`,
      countries: 'Countries',
      drawn: 'Drawn',
      drawnValue: (total: string) => `${total} m²`,
    },
    selected: {
      eyebrow: 'Selected work',
      title: 'Three rooms worth the walk',
      lede: 'Each project below is drawn from the same starting question: what shape does this site, this light, and these people actually want?',
      all: (n: number) => `All ${n} projects`,
    },
    approach: {
      eyebrow: 'Approach',
      title: 'Three habits of the studio',
      principles: [
        {
          title: 'The site draws first',
          body: "We begin with the tree, the slope, the prevailing wind, the neighbour's window. The plan is a response, not a template — which is why no two of our buildings share an outline.",
        },
        {
          title: 'Curves must earn themselves',
          body: 'A curve that explains nothing is a square with better manners. Every arc in our work can be traced to light, movement, acoustics or structure — and we will happily draw a straight wall when it is the honest answer.',
        },
        {
          title: 'Build with what is already there',
          body: 'Rammed earth from the excavation, brick from the demolished wing, eight silos left standing. Reuse is not a constraint we tolerate; it is usually the best idea in the building.',
        },
      ],
    },
    quote:
      'A round room is generous with a table, a bed, a chair and a person reading — which is most of what a house is for.',
    quoteFooter: 'Mirea Solano, from the journal',
    journal: {
      eyebrow: 'Journal',
      title: 'Notes from the drawing board',
      readMinutes: (n: number) => `${n} min read`,
      readAll: 'Read the journal',
    },
    cta: {
      title: 'Have a site with an awkward corner?',
      lede: 'That is usually where the best room is. Tell us about it — we reply to every enquiry within a week.',
      button: 'Write to the studio',
    },
    planLabel: (title: string) => `Generated plan drawing of ${title}`,
  },

  projects: {
    eyebrow: 'Work',
    title: 'Every building, and the shape it argued for',
    lede: (total: number) =>
      `${total} projects from 2018 to now. Filter by kind of building, or search for a place, a material or a word you are curious about.`,
    searchLabel: 'Search projects',
    searchPlaceholder: 'Oaxaca, timber, courtyard…',
    searchButton: 'Search',
    sortLabel: 'Sort by',
    apply: 'Apply',
    allTypes: 'All types',
    showingPrefix: 'Showing ',
    showingMiddle: (total: number) => ` of ${total} projects`,
    showingFor: (q: string) => ` for “${q}”`,
    showingIn: (type: string) => ` in ${type}`,
    noneFor: (q: string) => `No projects match “${q}”.`,
    noneFilters: 'No projects match these filters.',
    emptyTitle: 'Nothing curved quite like that — yet.',
    emptyBody: 'Try a broader search, or clear the filters and browse everything.',
    clearFilters: 'Clear filters',
    cardLabel: (title: string) => `Plan of ${title}`,
  },

  project: {
    facts: {
      client: 'Client',
      location: 'Location',
      year: 'Year',
      status: 'Status',
      area: 'Area',
      materials: 'Materials',
      awards: 'Recognition',
    },
    asideTitle: 'What the drawings had to solve',
    previous: 'Previous',
    next: 'Next',
    moreEyebrow: 'More in this vein',
    moreTitle: (type: string) => `Other ${type.toLowerCase()} work`,
    caption: (title: string, year: number) =>
      `Generated plan drawing — ${title}, ${year}. Not to scale.`,
    planLabel: (title: string) => `Plan drawing of ${title}`,
  },

  studio: {
    eyebrow: 'Studio',
    title: 'A small studio, drawn in circles',
    lede: 'Six people — five in Lisbon, one in Kyoto — and a rule we have kept since 2011: never take on more projects than we can draw by hand first.',
    portraitCaption: 'Mirea Solano · founder',
    bioHeading: 'Mirea Solano',
    bio: [
      'I trained as an architect in Barcelona and as a cabinetmaker in Girona, in that order, which is probably why I think about buildings at the scale of a hand. For eleven years I worked on rectangular buildings for rectangular briefs and was quietly unhappy about it.',
      'Atelier Ronde began with a small commission nobody else wanted: a garden room wrapped around a lemon tree. The tree refused to move, so the room curved. Everything since has started from a similar refusal — a slope, a silo, nine views, twelve rooms that cannot be equal.',
      'I am interested in buildings that are generous rather than impressive: rooms where people linger, where the acoustics forgive a loud conversation, where the material can be repaired by hand in fifty years. Most of our work is decided in section and in the joinery drawings, not in the render.',
    ],
    signoff: '— Mirea, Lisbon, 2025',
    historyEyebrow: 'History',
    historyTitle: 'Fourteen years, briefly',
    timeline: [
      { year: '2011', text: 'Studio founded in a two-room office above a bakery in Alfama, Lisbon.' },
      { year: '2015', text: 'First civic commission: a reading room for a parish library, drawn as a single curve.' },
      { year: '2018', text: 'Rotunda Bathhouse opens in Budapest; the studio grows to six people.' },
      { year: '2021', text: 'Paviljoen Rond is assembled in eleven days without a tower crane.' },
      { year: '2023', text: 'Casa Curva completes; the studio stops accepting more than four projects a year.' },
      { year: '2025', text: 'Sunroom for Two enters construction — the smallest building we have drawn.' },
    ],
    peopleEyebrow: 'People',
    peopleTitle: 'Who draws what',
    people: [
      { name: 'Mirea Solano', role: 'Founder, architect · Lisbon' },
      { name: 'Tomás Beirão', role: 'Associate, structures · Lisbon' },
      { name: 'Ilse Vandenberg', role: 'Associate, adaptive reuse · Lisbon' },
      { name: 'Noor Haddad', role: 'Studio lead, drawings and models · Lisbon' },
      { name: 'Rui Palma', role: 'Studio manager · Lisbon' },
      { name: 'Kenji Aoki', role: 'Craft and detailing · Kyoto' },
    ],
    workWith: 'Work with the studio',
    numbersEyebrow: 'The studio in numbers',
    numbersTitle: 'What we can actually claim',
    numbers: {
      projects: 'Projects in this portfolio',
      completed: 'Completed and in use',
      people: 'People in the studio',
      perYear: 'Projects taken per year',
    },
    fineprint: 'Figures count the work published on this site only; nothing is estimated.',
    portraitLabel: 'Abstract circular drawing used as the studio portrait',
  },

  journal: {
    eyebrow: 'Journal',
    title: 'Notes from the drawing board',
    lede: 'Short essays on curves, craft and the arguments a building makes for itself.',
    readMinutes: (n: number) => `${n} min read`,
    ctaTitle: 'Prefer to talk it through?',
    ctaLede: 'We answer letters, and we answer them properly.',
    ctaButton: 'Write to the studio',
  },

  contact: {
    eyebrow: 'Enquiries',
    title: 'Tell us about the site',
    lede: 'The more specific you are — a slope, a tree, a room that has never worked — the better we can answer. We reply to every enquiry within a week, including the ones we cannot take on.',
    fields: {
      name: 'Name',
      email: 'Email',
      organisation: 'Organisation',
      projectType: 'Kind of project',
      budget: 'Budget',
      message: 'About the project',
      consent: 'Permission to reply',
    },
    optional: '(optional)',
    chooseOne: 'Choose one…',
    budgetUndefined: 'Rather not say yet',
    consentLabel:
      'I agree that Atelier Ronde may reply to me by email about this enquiry.',
    messageCount: (n: number) => `${n} / 2000 characters`,
    submit: 'Send enquiry',
    fineprint:
      'We store your enquiry to answer it, and nothing else. No newsletter, no tracking.',
    asideDirect: 'Or write directly',
    asideHours: 'Studio hours',
    asideHoursText:
      'Monday to Thursday, 09:00 – 18:00 WET. Visits by appointment; the model shelf is worth it.',
    asideNext: 'What happens next',
    steps: [
      'We read it and reply within a week.',
      'If it fits, a call and a site visit — no fee.',
      'If it does not, we say so and suggest someone better placed.',
    ],
    errorSummaryForm: 'Your enquiry was not sent',
    errorSummaryFields: (n: number) => `Please check ${n} ${n === 1 ? 'field' : 'fields'}`,
    thankYouTitle: 'Thank you — your enquiry is with us',
    thankYouLede: (reference: string) =>
      `Reference ${reference}. We reply to every enquiry within a week, usually sooner. If you need to add anything, reply to the confirmation email or quote the reference above.`,
    thankYouCta: 'Look at the work meanwhile',
    thankYouBack: 'Back to the studio',
    projectTypes: {
      house: 'New house',
      renovation: 'Renovation',
      reuse: 'Adaptive reuse',
      civic: 'Civic or cultural',
      hospitality: 'Hospitality',
      competition: 'Competition or research',
    } satisfies Record<ProjectTypeKey, string>,
    budgets: {
      under100: 'Under €100k',
      '100to250': '€100k – €250k',
      '250to750': '€250k – €750k',
      over750: '€750k and above',
      undefined: 'Not yet defined',
    } satisfies Record<BudgetKey, string>,
    honeypotLabel: 'Leave this field empty',
  },

  form: {
    errors: {
      name: 'Please give your name — at least 2 characters.',
      nameLong: 'That name is longer than 80 characters.',
      email: 'That email address does not look right.',
      emailMissing: 'Please give an email address.',
      organisation: 'Please keep the organisation name under 120 characters.',
      projectType: 'Please choose the kind of project.',
      message: 'A few more words, please — at least 20 characters.',
      messageLong: 'Please keep the message under 2000 characters.',
      consent: 'Please confirm we may reply to you.',
      expired:
        'This form has expired. Please send your enquiry again — the text below is kept.',
      tooMany: (minutes: number) =>
        `Too many enquiries from this connection. Please try again in ${minutes} minutes.`,
      rateLimited: (minutes: number) =>
        `The studio has received several enquiries from this connection. Please try again in ${minutes} minutes, or email studio@atelier-ronde.example directly.`,
      bodyTooLarge:
        'That message was too long to send. Please keep it under 2000 characters.',
      badBody: 'The form could not be read. Please try again.',
    },
  },

  errors: {
    notFoundTitle: 'This page has no floor plan',
    notFoundLede:
      'The address you asked for is not part of the building. It may have been renamed, or the drawing may never have existed.',
    notFoundCta: 'Browse the projects',
    serverTitle: 'Something went wrong at our end',
    serverLede:
      'The page could not be drawn just now. Nothing you sent has been lost if you were submitting the enquiry form — please try again, or write to studio@atelier-ronde.example.',
    serverCta: 'Back to the studio',
    serverSecondary: 'Write to us instead',
    backHome: 'Back to the studio',
  },

  typologies: {
    residential: 'Residential',
    cultural: 'Cultural',
    civic: 'Civic',
    hospitality: 'Hospitality',
    reuse: 'Adaptive reuse',
  } satisfies Record<TypologyKey, string>,

  statuses: {
    completed: 'Completed',
    inProgress: 'In construction',
  } satisfies Record<StatusKey, string>,

  sorts: {
    'year-desc': 'Newest first',
    'year-asc': 'Oldest first',
    'area-desc': 'Largest first',
    'area-asc': 'Smallest first',
    'title-asc': 'A–Z',
  } satisfies Record<SortKey, string>,

  meta: {
    home: {
      title: 'Atelier Ronde',
      description:
        'Atelier Ronde is the Lisbon studio of architect Mirea Solano — buildings drawn as circles, arcs and continuous walls.',
    },
    projects: { title: 'Work', description: 'Selected projects by Atelier Ronde.' },
    project: (title: string, summary: string) => ({ title, description: summary }),
    studio: {
      title: 'Studio',
      description:
        'Mirea Solano and five colleagues in Lisbon: a small studio for buildings that curve.',
    },
    journal: {
      title: 'Journal',
      description: 'Short essays on curves, craft and the arguments a building makes for itself.',
    },
    contact: {
      title: 'Enquiries',
      description: 'Write to Atelier Ronde about a site, a brief or a room that has never worked.',
    },
    thankYou: { title: 'Thank you', description: 'Your enquiry is with the studio.' },
    notFound: { title: 'Page not found', description: 'That page does not exist.' },
    serverError: { title: 'Server error', description: 'Something went wrong.' },
    expired: { title: 'Form expired', description: 'Please resend your enquiry.' },
    invalid: { title: 'Please check the form', description: 'Some details need attention.' },
    notSent: { title: 'Enquiry not sent', description: 'Please check the form.' },
    tooMany: { title: 'Too many enquiries', description: 'Please wait before trying again.' },
  },
};

export type Strings = typeof en;
