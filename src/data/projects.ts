/**
 * Studio content. All projects, clients and awards below are fictional
 * placeholder content written for this demonstration build — see README.
 */

export type Typology =
  | 'Residential'
  | 'Cultural'
  | 'Civic'
  | 'Hospitality'
  | 'Adaptive reuse';

export const TYPOLOGIES: readonly Typology[] = [
  'Residential',
  'Cultural',
  'Civic',
  'Hospitality',
  'Adaptive reuse',
];

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  year: number;
  location: string;
  typology: Typology;
  status: string;
  areaM2: number;
  materials: string[];
  summary: string;
  story: string[];
  highlights: string[];
  awards: string[];
  client: string;
  /** Deterministic seed for the generated plan drawing. */
  planSeed: number;
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'casa-curva',
    title: 'Casa Curva',
    subtitle: 'A house that holds its garden like a cupped hand',
    year: 2023,
    location: 'Oaxaca, Mexico',
    typology: 'Residential',
    status: 'Completed',
    areaM2: 210,
    materials: ['Rammed earth', 'Lime plaster', 'Reclaimed pine'],
    summary:
      'A single-storey house drawn as one continuous curve around a courtyard, so that every room opens twice: to the shade and to the sun.',
    story: [
      'The brief was a familiar one — a house for two people and a great many books — but the site asked for something else. It sat on a slope with an old jacaranda at its centre, and a rectangular plan would have meant either cutting the tree down or building a corridor beside it. So the house became a crescent, and the tree became the middle of the plan.',
      'Walls are rammed earth lifted from the excavation, mixed with a little lime and left unsealed, so the rooms change colour slightly with the season. Nothing in the house meets at a right angle except the bookshelves, which the clients insisted on and which, in the end, look pleasantly stubborn against all that curvature.',
    ],
    highlights: [
      'One continuous wall of rammed earth, 41 m long, cast in nine lifts',
      'Every room opens onto the courtyard and to an outer garden',
      'No corridor: circulation is the widest part of the curve',
    ],
    awards: ['Regional Earth Building Prize, 2024'],
    client: 'Private',
    planSeed: 1187,
  },
  {
    slug: 'paviljoen-rond',
    title: 'Paviljoen Rond',
    subtitle: 'A reading pavilion with no corners to sit in',
    year: 2021,
    location: 'Rotterdam, Netherlands',
    typology: 'Cultural',
    status: 'Completed',
    areaM2: 340,
    materials: ['Cross-laminated timber', 'Cast glass', 'Cork'],
    summary:
      'A circular public reading room in a former dockyard, built as a single ring of timber ribs with a glazed oculus at its centre.',
    story: [
      'The pavilion is a ring, 22 m across, with a 6 m opening at the top. On a grey day the light arrives as a soft cylinder; on a bright one it moves across the floor like a slow clock. The timber ribs were cut from a single spruce felled in the city forest and assembled in eleven days without a crane large enough to need a permit.',
      'Seating follows the wall in a long, unbroken bench. There is no obvious place to sit alone, and that was deliberate: the librarians wanted a room where reading in public felt companionable rather than exposed.',
    ],
    highlights: [
      '38 timber ribs, each a different length, cut from one tree',
      'Acoustics tuned with a cork ceiling that absorbs the middle register',
      'Disassembles into 6 lorry loads — the lease is only 20 years',
    ],
    awards: ['Dutch Timber Award, 2022 — commendation'],
    client: 'Dockyard Reading Rooms Foundation',
    planSeed: 4021,
  },
  {
    slug: 'teahouse-of-nine-arcs',
    title: 'Teahouse of Nine Arcs',
    subtitle: 'Nine openings, one room, four seasons',
    year: 2019,
    location: 'Kyoto, Japan',
    typology: 'Cultural',
    status: 'Completed',
    areaM2: 62,
    materials: ['Hinoki cypress', 'Washi', 'River stone'],
    summary:
      'A tea room whose walls are nine shallow arcs, each framing a different part of the garden and each closing with a paper screen.',
    story: [
      'Nine arcs, nine views. The room is small enough that the arcs read as a single scalloped enclosure rather than as nine separate windows, but each one is set at a different depth, so the garden arrives in nine slightly different shades of green.',
      'The floor is a single slab of river stone, worn where people step. We spent a season deciding the height of the sill — 42 cm in the end — because it is the height at which a seated guest sees the moss but not the fence.',
    ],
    highlights: [
      'Nine arcs at nine depths, from 12 cm to 40 cm',
      'Paper screens close the room without sealing it',
      'Built by three carpenters over one winter',
    ],
    awards: ['Kansai Craft in Architecture Prize, 2020'],
    client: 'Private tea school',
    planSeed: 7733,
  },
  {
    slug: 'cupula-library',
    title: 'Cúpula Library',
    subtitle: 'A civic room with a dome you can hear',
    year: 2022,
    location: 'Lisbon, Portugal',
    typology: 'Civic',
    status: 'Completed',
    areaM2: 1850,
    materials: ['Limecrete', 'Azulejo', 'Oak'],
    summary:
      'A neighbourhood library organised around a shallow dome, with reading terraces spiralling up its inner surface.',
    story: [
      'The dome is 31 m across and only 4 m deep — shallow enough that it reads as a lifted ceiling rather than a monument. Its underside carries a limecrete acoustic lining pressed with a pattern taken from the tiles of the building next door, which is 200 years older and considerably more famous.',
      'Terraces climb the inside of the dome in a single spiral. You can hear a page turn three terraces above you, which the librarians warned us about and then, after a month, asked us not to change.',
    ],
    highlights: [
      '31 m limecrete dome, 4 m deep, cast in place on a temporary earth former',
      'Reading terraces spiral 3.5 turns to the lantern',
      'Passive cooling: the dome draws air through ground pipes',
    ],
    awards: ['Iberian Civic Architecture Prize, 2023'],
    client: 'Câmara Municipal de Lisboa',
    planSeed: 2560,
  },
  {
    slug: 'the-clay-ring',
    title: 'The Clay Ring',
    subtitle: 'Twelve rooms around a water court',
    year: 2024,
    location: 'Marrakech, Morocco',
    typology: 'Hospitality',
    status: 'Completed',
    areaM2: 920,
    materials: ['Pisé', 'Tadelakt', 'Zellige'],
    summary:
      'A small guesthouse built as a ring of twelve curved rooms around a shallow water court, cooled by evaporation and shade.',
    story: [
      'Twelve rooms, no corridors, no doors facing each other. Each room is a segment of a ring and each is a slightly different shape, because a ring divided into twelve equal parts still produces twelve unequal rooms — a fact we chose to enjoy rather than correct.',
      'The court holds 20 cm of water. Between April and October it drops the temperature of the surrounding rooms by four degrees without a single mechanical part. In winter it is drained and becomes the quietest place in the building.',
    ],
    highlights: [
      'Twelve rooms, twelve different plans, one ring',
      'Evaporative court cools the ring by ~4 °C in summer',
      'Pisé walls, 60 cm thick, made from the site soil',
    ],
    awards: ['North Africa Hospitality Design Award, 2025'],
    client: 'Riad Nūr (private operator)',
    planSeed: 9184,
  },
  {
    slug: 'rotunda-bathhouse',
    title: 'Rotunda Bathhouse',
    subtitle: 'A public bath built from three circles',
    year: 2018,
    location: 'Budapest, Hungary',
    typology: 'Civic',
    status: 'Completed',
    areaM2: 1240,
    materials: ['Brick', 'Terrazzo', 'Cast iron'],
    summary:
      'Three interlocking rotundas — hot, warm, cold — restoring a public bathing tradition on a site that had held a bath since 1889.',
    story: [
      'Three circles of different sizes, tangent to one another, each with its own temperature and its own acoustic character. The hot room is small and loud with water; the cold room is large and quiet; the warm room in between is where people talk.',
      'The brick was salvaged from the demolished wing of the original bath, cleaned by hand, and laid in the same bond. Roughly a third of the building is, materially, the building that stood there before.',
    ],
    highlights: [
      'Three tangent rotundas of 9 m, 14 m and 21 m',
      '31 % of the brickwork is reclaimed from the 1889 building',
      'All pools are step-free and reachable by wheelchair',
    ],
    awards: ['European Heritage Intervention Award, 2019'],
    client: 'City of Budapest',
    planSeed: 6312,
  },
  {
    slug: 'silo-sonata',
    title: 'Silo Sonata',
    subtitle: 'Eight grain silos, one concert hall',
    year: 2020,
    location: 'Antwerp, Belgium',
    typology: 'Adaptive reuse',
    status: 'Completed',
    areaM2: 2600,
    materials: ['Reinforced concrete', 'Weathering steel', 'Ash'],
    summary:
      'A disused grain terminal hollowed into a 900-seat concert hall, keeping the eight silo drums as the room itself.',
    story: [
      'The eight drums were emptied rather than demolished. Their walls became the walls of the hall; the gaps between them became foyers, bars and stairwells. Only two new structural elements were added, both circular.',
      'The acoustic brief asked for a shoebox. We gave them eight cylinders and a great deal of persuasion, and after the first rehearsal the orchestra asked whether the drums could be left unpainted. They were.',
    ],
    highlights: [
      '8 silo drums retained; 0 demolished',
      'New structure limited to two circular cores',
      'Reverberation time 2.1 s, measured, unamplified',
    ],
    awards: ['Flemish Adaptive Reuse Prize, 2021', 'Concert Hall Acoustics Award, 2021'],
    client: 'Port of Antwerp Cultural Trust',
    planSeed: 3477,
  },
  {
    slug: 'sunroom-for-two',
    title: 'Sunroom for Two',
    subtitle: 'A 34 m² room that follows the sun',
    year: 2025,
    location: 'Copenhagen, Denmark',
    typology: 'Residential',
    status: 'In construction',
    areaM2: 34,
    materials: ['Glulam', 'Flax insulation', 'Clay render'],
    summary:
      'A garden studio for a pair of illustrators: one round room, one curved desk, and a window that tracks the afternoon.',
    story: [
      'A single round room in a back garden, 6.6 m across, with a curved desk that follows the wall for 4 m. The roof is a shallow cone of glulam that lifts 30 cm at its centre, which is enough to pull warm air up and out through a ring of small openings.',
      'Construction began in March and is due to finish before the winter. The clients have asked, reasonably, for the desk to be finished first.',
    ],
    highlights: [
      'One room, 6.6 m across, no corners',
      '4 m curved desk in a single glue-laminated piece',
      'Clay-rendered flax walls, breathable and repairable',
    ],
    awards: [],
    client: 'Private',
    planSeed: 8815,
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function neighbours(slug: string): { prev: Project; next: Project } {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const n = PROJECTS.length;
  return {
    prev: PROJECTS[(i - 1 + n) % n]!,
    next: PROJECTS[(i + 1) % n]!,
  };
}

export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  readingMinutes: number;
  body: string[];
}

export const JOURNAL: readonly JournalEntry[] = [
  {
    slug: 'against-the-right-angle',
    title: 'Against the right angle',
    date: '2025-11-04',
    readingMinutes: 5,
    body: [
      'A right angle is not neutral. It is a decision about how a person will move, where they will stop, and what they will be able to see without turning their head. We build millions of them and then wonder why buildings feel like paperwork.',
      'Curves are not automatically kinder. A curve that has no reason is just a right angle with better manners. The test I use is simple: does the curve tell you something about the site, the light, or the way someone will walk? If not, straighten it.',
      'What I am against, in the end, is not the angle but the assumption. The angle should have to argue for itself, the way a curve does.',
    ],
  },
  {
    slug: 'nine-arcs-nine-depths',
    title: 'Nine arcs, nine depths',
    date: '2025-08-19',
    readingMinutes: 4,
    body: [
      'The teahouse taught me that a repeated shape is only interesting if it is repeated imperfectly. Nine identical arcs would have been a diagram. Nine arcs at nine depths became a room.',
      'We built three full-size mock-ups in the workshop and sat in each one for an afternoon. The differences between them were between 8 and 30 cm. Everyone could tell them apart immediately, and nobody could say why. That is the scale at which buildings are actually experienced.',
    ],
  },
  {
    slug: 'what-the-silo-kept',
    title: 'What the silo kept',
    date: '2025-05-02',
    readingMinutes: 6,
    body: [
      'Adaptive reuse is usually described as a saving. It is also a negotiation with a building that has opinions. The silos had walls 400 mm thick and no windows, and every one of our early schemes tried to soften them.',
      'The orchestra settled it. They stood in the empty drums, sang a chord, and asked us to leave the concrete alone. The final hall is 71 % original fabric by volume, and the parts we added are the quietest things in the room.',
    ],
  },
  {
    slug: 'notes-on-a-round-house',
    title: 'Notes on a round house',
    date: '2024-02-27',
    readingMinutes: 7,
    body: [
      'Everyone warns you about furniture. Yes, a round room is awkward for a sideboard. But a round room is generous with a table, a bed, a chair and a person reading, which is most of what a house is for.',
      'The real difficulty is the door. In a curve, a door frame has to be persuaded to be straight, or the whole wall has to thicken to receive it. At Casa Curva we thickened the wall and made the reveals into seats.',
    ],
  },
];
