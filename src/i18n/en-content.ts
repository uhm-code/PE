/** English project and journal text. Keys match src/data/projects.ts. */

import type { Content } from './types.ts';

export const enContent: Content = {
  projects: {
    'casa-curva': {
      title: 'Casa Curva',
      subtitle: 'A house that holds its garden like a cupped hand',
      location: 'Auroville, Tamil Nadu',
      client: 'Private',
      materials: ['Rammed earth', 'Lime plaster', 'Reclaimed teak'],
      summary:
        'A single-storey house drawn as one continuous curve around a banyan, so that every room opens twice: to the shade and to the sun.',
      story: [
        'The brief was a familiar one — a house for two people and a great many books — but the site asked for something else. It fell away to the west with an old banyan at its centre, and a rectangular plan would have meant either cutting the tree down or building a corridor beside it. So the house became a crescent, and the tree became the middle of the plan.',
        'Walls are rammed earth lifted from the excavation, mixed with a little lime and left unsealed, so the rooms change colour slightly with the monsoon. Nothing in the house meets at a right angle except the bookshelves, which the clients insisted on and which, in the end, look pleasantly stubborn against all that curvature.',
      ],
      highlights: [
        'One continuous wall of rammed earth, 41 m long, cast in nine lifts',
        'Every room opens onto the courtyard and to an outer garden',
        'No corridor: circulation is the widest part of the curve',
      ],
      awards: ['Regional Earth Building Prize, 1981'],
    },
    'paviljoen-rond': {
      title: 'Round Pavilion',
      subtitle: 'A reading room with no corners to sit in',
      location: 'Auroville, International Zone',
      client: 'Auroville Neighbourhood Library',
      materials: ['Casuarina', 'Cast glass', 'Coir board'],
      summary:
        'A circular public reading room built as a single ring of casuarina ribs with a glazed oculus at its centre.',
      story: [
        'The pavilion is a ring, 22 m across, with a 6 m opening at the top. On a grey day the light arrives as a soft cylinder; in the dry season it moves across the floor like a slow clock. The ribs were cut from casuarinas felled in the Green Belt and assembled in eleven days without a crane.',
        'Seating follows the wall in a long, unbroken bench. There is no obvious place to sit alone, and that was deliberate: the librarians wanted a room where reading in public felt companionable rather than exposed.',
      ],
      highlights: [
        '38 timber ribs, each a different length, from trees felled on site',
        'Acoustics tuned with a coir ceiling that absorbs the middle register',
        'Disassembles onto six carts — the plot is only lent for twenty years',
      ],
      awards: ['Indian Timber Award, 1988 — commendation'],
    },
    'teahouse-of-nine-arcs': {
      title: 'Tea Pavilion of Nine Arcs',
      subtitle: 'Nine openings, one room, four seasons',
      location: 'Kodaikanal, Tamil Nadu',
      client: 'Private tea school',
      materials: ['Bamboo', 'Handmade paper', 'River stone'],
      summary:
        'A tea room whose walls are nine shallow arcs, each framing a different part of the garden and each closing with a paper screen.',
      story: [
        'Nine arcs, nine views. The room is small enough that the arcs read as a single scalloped enclosure rather than as nine separate windows, but each one is set at a different depth, so the garden arrives in nine slightly different shades of green.',
        'The floor is a single slab of river stone, worn where people step. We spent a season deciding the height of the sill — 42 cm in the end — because it is the height at which a seated guest sees the moss but not the fence.',
      ],
      highlights: [
        'Nine arcs at nine depths, from 12 cm to 40 cm',
        'Paper screens close the room without sealing it',
        'Built by three carpenters over one hill winter',
      ],
      awards: ['Craft in Architecture Prize, Chennai, 1995'],
    },
    'cupula-library': {
      title: 'Cúpula Library',
      subtitle: 'A civic room with a dome you can hear',
      location: 'Puducherry',
      client: 'Municipality of Puducherry',
      materials: ['Limecrete', 'Terracotta', 'Teak'],
      summary:
        'A neighbourhood library organised around a shallow dome, with reading terraces spiralling up its inner surface.',
      story: [
        'The dome is 31 m across and only 4 m deep — shallow enough that it reads as a lifted ceiling rather than a monument. Its underside carries a limecrete acoustic lining pressed with a pattern taken from the tiles of the building next door, which is two centuries older.',
        'Terraces climb the inside of the dome in a single spiral. You can hear a page turn three terraces above you, which the librarians warned us about and then, after a month, asked us not to change.',
      ],
      highlights: [
        '31 m limecrete dome, 4 m deep, cast in place on a temporary earth former',
        'Reading terraces spiral 3.5 turns to the lantern',
        'Passive cooling: the dome draws air through ground pipes',
      ],
      awards: ['South India Civic Architecture Prize, 2003'],
    },
    'the-clay-ring': {
      title: 'The Clay Ring',
      subtitle: 'Twelve rooms around a water court',
      location: 'Auroville, Green Belt',
      client: 'Private guesthouse',
      materials: ['Rammed earth', 'Lime', 'Cut stone'],
      summary:
        'A small guesthouse built as a ring of twelve curved rooms around a shallow water court, cooled by evaporation and shade.',
      story: [
        'Twelve rooms, no corridors, no doors facing each other. Each room is a segment of a ring and each is a slightly different shape, because a ring divided into twelve equal parts still produces twelve unequal rooms — a fact we chose to enjoy rather than correct.',
        'The court holds 20 cm of water. Between April and October it drops the temperature of the surrounding rooms by four degrees without a single mechanical part. In the dry season it is drained and becomes the quietest place in the building.',
      ],
      highlights: [
        'Twelve rooms, twelve different plans, one ring',
        'Evaporative court cools the ring by ~4 °C in summer',
        'Rammed earth walls, 60 cm thick, made from the site soil',
      ],
      awards: ['Indian Hospitality Design Award, 2011'],
    },
    'rotunda-bathhouse': {
      title: 'Rotunda Bathhouse',
      subtitle: 'A public bath built from three circles',
      location: 'Mahabalipuram, Tamil Nadu',
      client: 'Town of Mahabalipuram',
      materials: ['Brick', 'Stone', 'Cast iron'],
      summary:
        'Three interlocking rotundas — hot, warm, cold — restoring a public bathing tradition beside the old temple tanks.',
      story: [
        'Three circles of different sizes, tangent to one another, each with its own temperature and its own acoustic character. The hot room is small and loud with water; the cold room is large and quiet; the warm room in between is where people talk.',
        'The brick was salvaged from a demolished wing of the neighbouring market, cleaned by hand, and laid in the same bond. Roughly a third of the building is, materially, another building.',
      ],
      highlights: [
        'Three tangent rotundas of 9 m, 14 m and 21 m',
        '31 % of the brickwork comes from a nearby demolition',
        'All pools are step-free and reachable by wheelchair',
      ],
      awards: ['Living Heritage Prize, 2018'],
    },
    'silo-sonata': {
      title: 'Silo Sonata',
      subtitle: 'Eight grain silos, one concert hall',
      location: 'Auroville, Industrial Zone',
      client: 'Auroville Cultural Foundation',
      materials: ['Reinforced concrete', 'Steel', 'Reclaimed timber'],
      summary:
        'Eight disused grain silos hollowed into a 900-seat concert hall, keeping the drums as the room itself.',
      story: [
        'The eight drums were emptied rather than demolished. Their walls became the walls of the hall; the gaps between them became foyers, tea counters and stairs. Only two new structural elements were added, both circular.',
        'The acoustic brief asked for a shoebox. We gave them eight cylinders and a great deal of persuasion, and after the first rehearsal the musicians asked whether the concrete could be left unpainted. It was.',
      ],
      highlights: [
        '8 silo drums retained; 0 demolished',
        'New structure limited to two circular cores',
        'Reverberation time 2.1 s, measured, unamplified',
      ],
      awards: ['Adaptive Reuse Prize, 2022', 'Concert Hall Acoustics Award, 2023'],
    },
    'sunroom-for-two': {
      title: 'Sunroom for Two',
      subtitle: 'A 34 m² room that follows the sun',
      location: 'Auroville, Tamil Nadu',
      client: 'Private',
      materials: ['Glulam', 'Coir insulation', 'Clay render'],
      summary:
        'A garden studio for a pair of illustrators: one round room, one curved desk, and a window that tracks the afternoon.',
      story: [
        'A single round room in a back garden, 6.6 m across, with a curved desk that follows the wall for 4 m. The roof is a shallow cone of glulam that lifts 30 cm at its centre, which is enough to pull warm air up and out through a ring of small openings.',
        'Construction began in January and is due to finish before the monsoon. The clients have asked, reasonably, for the desk to be finished first.',
      ],
      highlights: [
        'One room, 6.6 m across, no corners',
        '4 m curved desk in a single glue-laminated piece',
        'Coir walls with clay render, breathable and repairable',
      ],
      awards: [],
    },
  },

  journal: [
    {
      slug: 'against-the-right-angle',
      title: 'Against the right angle',
      body: [
        'A right angle is not neutral. It is a decision about how a person will move, where they will stop, and what they will be able to see without turning their head. We build millions of them and then wonder why buildings feel like paperwork.',
        'Here, red earth and the monsoon decide a great deal. A straight wall takes the noon sun full in the face; a curved wall lets it slide. This is not an aesthetic preference, it is a question of the temperature at four in the afternoon.',
        'What I am against, in the end, is not the angle but the assumption. The angle should have to argue for itself, the way a curve does.',
      ],
    },
    {
      slug: 'nine-arcs-nine-depths',
      title: 'Nine arcs, nine depths',
      body: [
        'The tea pavilion taught me that a repeated shape is only interesting if it is repeated imperfectly. Nine identical arcs would have been a diagram. Nine arcs at nine depths became a room.',
        'We built three full-size mock-ups in the workshop and sat in each one for an afternoon. The differences between them were between 8 and 30 cm. Everyone could tell them apart immediately, and nobody could say why. That is the scale at which buildings are actually experienced.',
      ],
    },
    {
      slug: 'what-the-silo-kept',
      title: 'What the silo kept',
      body: [
        'Adaptive reuse is usually described as a saving. It is also a negotiation with a building that has opinions. The silos had walls 400 mm thick and no windows, and every one of our early schemes tried to soften them.',
        'The musicians settled it. They stood in the empty drums, sang a chord, and asked us to leave the concrete alone. The final hall is 71 % original fabric by volume, and the parts we added are the quietest things in the room.',
      ],
    },
    {
      slug: 'notes-on-a-round-house',
      title: 'Notes on a round house',
      body: [
        'Everyone warns you about furniture. Yes, a round room is awkward for a sideboard. But a round room is generous with a bed, a mat, a chair and a person reading in the shade, which is most of what a house is for here.',
        'The real difficulty is the door. In a curve, a door frame has to be persuaded to be straight, or the whole wall has to thicken to receive it. At Casa Curva we thickened the wall and made the reveals into seats.',
      ],
    },
  ],
};
