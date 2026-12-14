/**
 * English interface strings and page copy.
 * French is the original language (see fr.ts); this file must mirror its shape.
 * Identity: Pierre Elouard, architect, in Auroville (India) since 1972.
 */

import type { BudgetKey, ProjectTypeKey, SortKey, StatusKey, TypologyKey } from './types.ts';

export const en = {
  site: {
    name: 'Atmarati Architects',
    tagline: 'Pierre Elouard · architect',
    email: 'contact@atmarati.example',
    phone: '+91 413 000 0000',
    phoneHref: '+914130000000',
  },

  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main',
    langNav: 'Language',
    brandHome: 'Atmarati Architects — home',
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
    note: 'The practice of Pierre Elouard, in Auroville since 1972: buildings of earth, lime and timber, drawn in curves for the Tamil Nadu climate.',
    studioHeading: 'Studio',
    workLink: 'Work',
    aboutLink: 'About the studio',
    journalLink: 'Journal',
    enquiries: 'Enquiries',
    contactHeading: 'Contact',
    address: 'Atmarati Architects, Auroville 605101, Tamil Nadu, India',
    legal: (year: number) =>
      `© ${year} Atmarati Architects. Demonstration site — the projects, clients and awards shown are fictional.`,
    backToTop: 'Back to top',
  },

  home: {
    eyebrow: 'Auroville, India · since 1972',
    titleBefore: 'Fifty years of buildings that ',
    titleEm: 'curve',
    titleAfter: ' under the Tamil Nadu sun.',
    lede: 'Pierre Elouard arrived in Auroville in 1972 and never left. Since then he has drawn rooms as circles, arcs and continuous walls — not because corners are wrong, but because a curve holds shade, monsoon and conversation better than a square.',
    ctaWork: 'See the work',
    ctaContact: 'Start a conversation',
    stats: {
      built: 'Built',
      builtValue: (n: number) => `${n} projects`,
      boards: 'On the boards',
      boardsValue: (n: number) => `${n} in progress`,
      sites: 'Sites',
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
          body: 'We begin with the banyan, the slope, the monsoon wind, the neighbour’s window. The plan is a response, not a template — which is why no two of our buildings share an outline.',
        },
        {
          title: 'Curves must earn themselves',
          body: 'A curve that explains nothing is a square with better manners. Every arc in our work can be traced to shade, air movement, acoustics or structure — and we will happily draw a straight wall when it is the honest answer.',
        },
        {
          title: 'Build with what is already there',
          body: 'Red earth from the excavation, Tamil Nadu lime, brick from the demolished wing, the beams of a shed nobody wants to take down. Reuse is not a constraint we tolerate; it is usually the best idea in the building.',
        },
      ],
    },
    quote:
      'A round room is generous with a bed, a mat, a chair and a person reading in the shade — which is most of what a house is for in this climate.',
    quoteFooter: 'Pierre Elouard, from the journal',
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
      `${total} projects, from 1979 to now, all in Tamil Nadu and Auroville. Filter by kind of building, or search for a place, a material or a word you are curious about.`,
    searchLabel: 'Search projects',
    searchPlaceholder: 'Auroville, earth, courtyard…',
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
    disclaimer:
      'The projects shown on this site are demonstration content. Pierre Elouard’s actual work includes Recueillement, Courage, the Alliance française auditorium and school buildings.',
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
    disclaimer:
      'Demonstration content: this project is fictional. Pierre Elouard’s actual work includes Recueillement, Courage, the Alliance française auditorium and school buildings.',
  },

  studio: {
    eyebrow: 'Studio',
    title: 'Pierre Elouard',
    lede: 'Self-taught architect and builder · Auroville, India',
    portraitCaption: 'Pierre Elouard · Auroville',
    bioHeading: 'Pierre Elouard',
    bio: [
      'For more than fifty years, Pierre Elouard has helped give shape to Auroville, the experimental international township in Tamil Nadu dedicated to human unity.',
      'He came from France in Auroville’s first years and found an arid, eroded plateau. Without any architectural training, he learned the way Auroville itself is built: by doing. In the 1970s, on the first building sites, he built the earliest Auromodèle houses under Roger Anger, Auroville’s chief architect. With Cristo and others he founded one of the community’s first construction services, which built houses, schools and workshops. Every project taught him something new. By the late 1980s he had become Auroville’s principal builder: he led a team of 250 craftsmen and completed almost every large building in the township. He then moved from construction to design.',
      'Having learned with his hands, Pierre has always held that a good building begins with a conscious relationship with material. He spent decades passing that knowledge on. He trained masons, carpenters and electricians from the region, and he argued for the creation of a technical school in Auroville. Many young architects learned their trade on his sites, as he had learned his.',
      'His work covers Auroville and Puducherry: private houses such as Recueillement, community housing such as Courage, the Alliance française auditorium in the Maison Bellocq park, and school buildings for the region’s children. With his practice, Atmarati Architects, he continues to design buildings suited to the South Indian climate, making the most of local craft and of the spirit of each place.',
      'After half a century, Pierre’s life has become inseparable from the built history of Auroville. Few people have done as much to turn a vision on paper into a town where people actually live.',
    ],
    signoff: 'Atmarati Architects · Auroville',
    historyEyebrow: 'Trajectory',
    historyTitle: 'Fifty years of building sites',
    timeline: [
      { year: '1970s', text: 'The first Auromodèle houses, under Roger Anger, Auroville’s chief architect.' },
      { year: '1970s', text: 'With Cristo and others, founds one of the community’s first construction services: houses, schools, workshops.' },
      { year: 'late 1980s', text: 'Auroville’s principal builder: 250 craftsmen, and almost every large building in the township.' },
      { year: '1990s', text: 'Moves from construction to design; trains masons, carpenters and electricians from the region.' },
      { year: 'today', text: 'With Atmarati Architects, designs buildings suited to the South Indian climate and attentive to local craft.' },
    ],
    transmissionEyebrow: 'Transmission',
    transmissionTitle: 'What gets handed on',
    transmission: [
      'He trained masons, carpenters and electricians from the region.',
      'He argued for the creation of a technical school in Auroville.',
      'Many young architects learned their trade on his building sites.',
    ],
    workWith: 'Work with the practice',
    statsEyebrow: 'The practice in numbers',
    statsTitle: 'What can be stated',
    stats: [
      { label: 'Years in Auroville', value: '53' },
      { label: 'Craftsmen at the peak', value: '250' },
      { label: 'Towns', value: 'Auroville and Puducherry' },
      { label: 'Practice', value: 'Atmarati Architects' },
    ],
    fineprint: 'Figures taken from Pierre Elouard’s trajectory in Auroville; nothing is estimated.',
    portraitLabel: 'Abstract circular drawing used as the practice portrait',
  },


  journal: {
    eyebrow: 'Journal',
    title: 'Notes from the drawing board',
    lede: 'Short essays on curves, the monsoon and the arguments a building makes for itself.',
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
      'I agree that Atmarati Architects may reply to me by email about this enquiry.',
    messageCount: (n: number) => `${n} / 2000 characters`,
    submit: 'Send enquiry',
    fineprint:
      'We store your enquiry to answer it, and nothing else. No newsletter, no tracking.',
    asideDirect: 'Or write directly',
    asideHours: 'Studio hours',
    asideHoursText:
      'Monday to Thursday, 09:00 – 18:00 IST. Visits by appointment; the model shelf is worth the trip.',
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
        `The studio has received several enquiries from this connection. Please try again in ${minutes} minutes, or email contact@atmarati.example directly.`,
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
      'The page could not be drawn just now. Nothing you sent has been lost if you were submitting the enquiry form — please try again, or write to contact@atmarati.example.',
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
      title: 'Atmarati Architects',
      description:
        'Pierre Elouard, architect in Auroville since 1972: buildings of earth and lime, drawn as circles, arcs and continuous walls.',
    },
    projects: {
      title: 'Work',
      description: 'Selected projects by Atmarati Architects, in Auroville and across Tamil Nadu.',
    },
    project: (title: string, summary: string) => ({ title, description: summary }),
    studio: {
      title: 'Studio',
      description:
        'Pierre Elouard, self-taught architect and builder, in Auroville for more than fifty years.',
    },
    journal: {
      title: 'Journal',
      description:
        'Short essays on curves, the monsoon and the arguments a building makes for itself.',
    },
    contact: {
      title: 'Enquiries',
      description: 'Write to Atmarati Architects about a site, a brief or a room that has never worked.',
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
