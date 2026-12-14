var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/vercel.ts
var vercel_exports = {};
__export(vercel_exports, {
  default: () => vercelHandler,
  originalUrl: () => originalUrl
});
module.exports = __toCommonJS(vercel_exports);

// src/server.ts
var import_node_http = require("node:http");
var import_promises2 = require("node:fs/promises");
var import_node_fs = require("node:fs");
var import_node_crypto3 = require("node:crypto");
var import_node_path2 = require("node:path");
var import_node_url = require("node:url");

// src/data/projects.ts
var TYPOLOGIES = [
  "Residential",
  "Cultural",
  "Civic",
  "Hospitality",
  "Adaptive reuse"
];
var PROJECTS = [
  {
    slug: "casa-curva",
    title: "Casa Curva",
    subtitle: "A house that holds its garden like a cupped hand",
    year: 2023,
    location: "Oaxaca, Mexico",
    typology: "Residential",
    status: "Completed",
    areaM2: 210,
    materials: ["Rammed earth", "Lime plaster", "Reclaimed pine"],
    summary: "A single-storey house drawn as one continuous curve around a courtyard, so that every room opens twice: to the shade and to the sun.",
    story: [
      "The brief was a familiar one \u2014 a house for two people and a great many books \u2014 but the site asked for something else. It sat on a slope with an old jacaranda at its centre, and a rectangular plan would have meant either cutting the tree down or building a corridor beside it. So the house became a crescent, and the tree became the middle of the plan.",
      "Walls are rammed earth lifted from the excavation, mixed with a little lime and left unsealed, so the rooms change colour slightly with the season. Nothing in the house meets at a right angle except the bookshelves, which the clients insisted on and which, in the end, look pleasantly stubborn against all that curvature."
    ],
    highlights: [
      "One continuous wall of rammed earth, 41 m long, cast in nine lifts",
      "Every room opens onto the courtyard and to an outer garden",
      "No corridor: circulation is the widest part of the curve"
    ],
    awards: ["Regional Earth Building Prize, 2024"],
    client: "Private",
    planSeed: 1187
  },
  {
    slug: "paviljoen-rond",
    title: "Paviljoen Rond",
    subtitle: "A reading pavilion with no corners to sit in",
    year: 2021,
    location: "Rotterdam, Netherlands",
    typology: "Cultural",
    status: "Completed",
    areaM2: 340,
    materials: ["Cross-laminated timber", "Cast glass", "Cork"],
    summary: "A circular public reading room in a former dockyard, built as a single ring of timber ribs with a glazed oculus at its centre.",
    story: [
      "The pavilion is a ring, 22 m across, with a 6 m opening at the top. On a grey day the light arrives as a soft cylinder; on a bright one it moves across the floor like a slow clock. The timber ribs were cut from a single spruce felled in the city forest and assembled in eleven days without a crane large enough to need a permit.",
      "Seating follows the wall in a long, unbroken bench. There is no obvious place to sit alone, and that was deliberate: the librarians wanted a room where reading in public felt companionable rather than exposed."
    ],
    highlights: [
      "38 timber ribs, each a different length, cut from one tree",
      "Acoustics tuned with a cork ceiling that absorbs the middle register",
      "Disassembles into 6 lorry loads \u2014 the lease is only 20 years"
    ],
    awards: ["Dutch Timber Award, 2022 \u2014 commendation"],
    client: "Dockyard Reading Rooms Foundation",
    planSeed: 4021
  },
  {
    slug: "teahouse-of-nine-arcs",
    title: "Teahouse of Nine Arcs",
    subtitle: "Nine openings, one room, four seasons",
    year: 2019,
    location: "Kyoto, Japan",
    typology: "Cultural",
    status: "Completed",
    areaM2: 62,
    materials: ["Hinoki cypress", "Washi", "River stone"],
    summary: "A tea room whose walls are nine shallow arcs, each framing a different part of the garden and each closing with a paper screen.",
    story: [
      "Nine arcs, nine views. The room is small enough that the arcs read as a single scalloped enclosure rather than as nine separate windows, but each one is set at a different depth, so the garden arrives in nine slightly different shades of green.",
      "The floor is a single slab of river stone, worn where people step. We spent a season deciding the height of the sill \u2014 42 cm in the end \u2014 because it is the height at which a seated guest sees the moss but not the fence."
    ],
    highlights: [
      "Nine arcs at nine depths, from 12 cm to 40 cm",
      "Paper screens close the room without sealing it",
      "Built by three carpenters over one winter"
    ],
    awards: ["Kansai Craft in Architecture Prize, 2020"],
    client: "Private tea school",
    planSeed: 7733
  },
  {
    slug: "cupula-library",
    title: "C\xFApula Library",
    subtitle: "A civic room with a dome you can hear",
    year: 2022,
    location: "Lisbon, Portugal",
    typology: "Civic",
    status: "Completed",
    areaM2: 1850,
    materials: ["Limecrete", "Azulejo", "Oak"],
    summary: "A neighbourhood library organised around a shallow dome, with reading terraces spiralling up its inner surface.",
    story: [
      "The dome is 31 m across and only 4 m deep \u2014 shallow enough that it reads as a lifted ceiling rather than a monument. Its underside carries a limecrete acoustic lining pressed with a pattern taken from the tiles of the building next door, which is 200 years older and considerably more famous.",
      "Terraces climb the inside of the dome in a single spiral. You can hear a page turn three terraces above you, which the librarians warned us about and then, after a month, asked us not to change."
    ],
    highlights: [
      "31 m limecrete dome, 4 m deep, cast in place on a temporary earth former",
      "Reading terraces spiral 3.5 turns to the lantern",
      "Passive cooling: the dome draws air through ground pipes"
    ],
    awards: ["Iberian Civic Architecture Prize, 2023"],
    client: "C\xE2mara Municipal de Lisboa",
    planSeed: 2560
  },
  {
    slug: "the-clay-ring",
    title: "The Clay Ring",
    subtitle: "Twelve rooms around a water court",
    year: 2024,
    location: "Marrakech, Morocco",
    typology: "Hospitality",
    status: "Completed",
    areaM2: 920,
    materials: ["Pis\xE9", "Tadelakt", "Zellige"],
    summary: "A small guesthouse built as a ring of twelve curved rooms around a shallow water court, cooled by evaporation and shade.",
    story: [
      "Twelve rooms, no corridors, no doors facing each other. Each room is a segment of a ring and each is a slightly different shape, because a ring divided into twelve equal parts still produces twelve unequal rooms \u2014 a fact we chose to enjoy rather than correct.",
      "The court holds 20 cm of water. Between April and October it drops the temperature of the surrounding rooms by four degrees without a single mechanical part. In winter it is drained and becomes the quietest place in the building."
    ],
    highlights: [
      "Twelve rooms, twelve different plans, one ring",
      "Evaporative court cools the ring by ~4 \xB0C in summer",
      "Pis\xE9 walls, 60 cm thick, made from the site soil"
    ],
    awards: ["North Africa Hospitality Design Award, 2025"],
    client: "Riad N\u016Br (private operator)",
    planSeed: 9184
  },
  {
    slug: "rotunda-bathhouse",
    title: "Rotunda Bathhouse",
    subtitle: "A public bath built from three circles",
    year: 2018,
    location: "Budapest, Hungary",
    typology: "Civic",
    status: "Completed",
    areaM2: 1240,
    materials: ["Brick", "Terrazzo", "Cast iron"],
    summary: "Three interlocking rotundas \u2014 hot, warm, cold \u2014 restoring a public bathing tradition on a site that had held a bath since 1889.",
    story: [
      "Three circles of different sizes, tangent to one another, each with its own temperature and its own acoustic character. The hot room is small and loud with water; the cold room is large and quiet; the warm room in between is where people talk.",
      "The brick was salvaged from the demolished wing of the original bath, cleaned by hand, and laid in the same bond. Roughly a third of the building is, materially, the building that stood there before."
    ],
    highlights: [
      "Three tangent rotundas of 9 m, 14 m and 21 m",
      "31 % of the brickwork is reclaimed from the 1889 building",
      "All pools are step-free and reachable by wheelchair"
    ],
    awards: ["European Heritage Intervention Award, 2019"],
    client: "City of Budapest",
    planSeed: 6312
  },
  {
    slug: "silo-sonata",
    title: "Silo Sonata",
    subtitle: "Eight grain silos, one concert hall",
    year: 2020,
    location: "Antwerp, Belgium",
    typology: "Adaptive reuse",
    status: "Completed",
    areaM2: 2600,
    materials: ["Reinforced concrete", "Weathering steel", "Ash"],
    summary: "A disused grain terminal hollowed into a 900-seat concert hall, keeping the eight silo drums as the room itself.",
    story: [
      "The eight drums were emptied rather than demolished. Their walls became the walls of the hall; the gaps between them became foyers, bars and stairwells. Only two new structural elements were added, both circular.",
      "The acoustic brief asked for a shoebox. We gave them eight cylinders and a great deal of persuasion, and after the first rehearsal the orchestra asked whether the drums could be left unpainted. They were."
    ],
    highlights: [
      "8 silo drums retained; 0 demolished",
      "New structure limited to two circular cores",
      "Reverberation time 2.1 s, measured, unamplified"
    ],
    awards: ["Flemish Adaptive Reuse Prize, 2021", "Concert Hall Acoustics Award, 2021"],
    client: "Port of Antwerp Cultural Trust",
    planSeed: 3477
  },
  {
    slug: "sunroom-for-two",
    title: "Sunroom for Two",
    subtitle: "A 34 m\xB2 room that follows the sun",
    year: 2025,
    location: "Copenhagen, Denmark",
    typology: "Residential",
    status: "In construction",
    areaM2: 34,
    materials: ["Glulam", "Flax insulation", "Clay render"],
    summary: "A garden studio for a pair of illustrators: one round room, one curved desk, and a window that tracks the afternoon.",
    story: [
      "A single round room in a back garden, 6.6 m across, with a curved desk that follows the wall for 4 m. The roof is a shallow cone of glulam that lifts 30 cm at its centre, which is enough to pull warm air up and out through a ring of small openings.",
      "Construction began in March and is due to finish before the winter. The clients have asked, reasonably, for the desk to be finished first."
    ],
    highlights: [
      "One room, 6.6 m across, no corners",
      "4 m curved desk in a single glue-laminated piece",
      "Clay-rendered flax walls, breathable and repairable"
    ],
    awards: [],
    client: "Private",
    planSeed: 8815
  }
];
function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
function neighbours(slug) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const n = PROJECTS.length;
  return {
    prev: PROJECTS[(i - 1 + n) % n],
    next: PROJECTS[(i + 1) % n]
  };
}
var JOURNAL = [
  {
    slug: "against-the-right-angle",
    title: "Against the right angle",
    date: "2025-11-04",
    readingMinutes: 5,
    body: [
      "A right angle is not neutral. It is a decision about how a person will move, where they will stop, and what they will be able to see without turning their head. We build millions of them and then wonder why buildings feel like paperwork.",
      "Curves are not automatically kinder. A curve that has no reason is just a right angle with better manners. The test I use is simple: does the curve tell you something about the site, the light, or the way someone will walk? If not, straighten it.",
      "What I am against, in the end, is not the angle but the assumption. The angle should have to argue for itself, the way a curve does."
    ]
  },
  {
    slug: "nine-arcs-nine-depths",
    title: "Nine arcs, nine depths",
    date: "2025-08-19",
    readingMinutes: 4,
    body: [
      "The teahouse taught me that a repeated shape is only interesting if it is repeated imperfectly. Nine identical arcs would have been a diagram. Nine arcs at nine depths became a room.",
      "We built three full-size mock-ups in the workshop and sat in each one for an afternoon. The differences between them were between 8 and 30 cm. Everyone could tell them apart immediately, and nobody could say why. That is the scale at which buildings are actually experienced."
    ]
  },
  {
    slug: "what-the-silo-kept",
    title: "What the silo kept",
    date: "2025-05-02",
    readingMinutes: 6,
    body: [
      "Adaptive reuse is usually described as a saving. It is also a negotiation with a building that has opinions. The silos had walls 400 mm thick and no windows, and every one of our early schemes tried to soften them.",
      "The orchestra settled it. They stood in the empty drums, sang a chord, and asked us to leave the concrete alone. The final hall is 71 % original fabric by volume, and the parts we added are the quietest things in the room."
    ]
  },
  {
    slug: "notes-on-a-round-house",
    title: "Notes on a round house",
    date: "2024-02-27",
    readingMinutes: 7,
    body: [
      "Everyone warns you about furniture. Yes, a round room is awkward for a sideboard. But a round room is generous with a table, a bed, a chair and a person reading, which is most of what a house is for.",
      "The real difficulty is the door. In a curve, a door frame has to be persuaded to be straight, or the whole wall has to thicken to receive it. At Casa Curva we thickened the wall and made the reveals into seats."
    ]
  }
];

// src/lib/query.ts
var SORT_KEYS = ["year-desc", "year-asc", "area-desc", "area-asc", "title-asc"];
var SORT_LABELS = {
  "year-desc": "Newest first",
  "year-asc": "Oldest first",
  "area-desc": "Largest first",
  "area-asc": "Smallest first",
  "title-asc": "A\u2013Z"
};
var DEFAULT_FILTERS = { q: "", typology: "all", sort: "year-desc" };
function parseFilters(params) {
  const rawQ = (params.get("q") ?? "").trim().slice(0, 80);
  const rawType = params.get("type") ?? "all";
  const rawSort = params.get("sort") ?? "year-desc";
  const typology = TYPOLOGIES.includes(rawType) ? rawType : "all";
  const sort = SORT_KEYS.includes(rawSort) ? rawSort : "year-desc";
  return { q: rawQ, typology, sort };
}
function haystack(p) {
  return [p.title, p.subtitle, p.location, p.summary, p.typology, ...p.materials].join(" ").toLowerCase();
}
function filterProjects(projects = PROJECTS, filters = DEFAULT_FILTERS) {
  const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  const matched = projects.filter((p) => {
    if (filters.typology !== "all" && p.typology !== filters.typology) return false;
    if (terms.length === 0) return true;
    const hay = haystack(p);
    return terms.every((t) => hay.includes(t));
  });
  const sorted = [...matched];
  switch (filters.sort) {
    case "year-asc":
      sorted.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
      break;
    case "area-desc":
      sorted.sort((a, b) => b.areaM2 - a.areaM2);
      break;
    case "area-asc":
      sorted.sort((a, b) => a.areaM2 - b.areaM2);
      break;
    case "title-asc":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "year-desc":
    default:
      sorted.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
      break;
  }
  return sorted;
}
function isFiltered(filters) {
  return filters.q !== "" || filters.typology !== "all";
}
function queryString(filters) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.typology && filters.typology !== "all") params.set("type", filters.typology);
  if (filters.sort && filters.sort !== "year-desc") params.set("sort", filters.sort);
  const s = params.toString();
  return s ? `?${s}` : "";
}

// src/lib/store.ts
var import_promises = require("node:fs/promises");
var import_node_path = require("node:path");
var import_node_os = require("node:os");
var import_node_crypto = require("node:crypto");
var IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
var DATA_DIR = process.env.DATA_DIR ?? (IS_SERVERLESS ? (0, import_node_path.join)((0, import_node_os.tmpdir)(), "atelier-ronde") : (0, import_node_path.join)(process.cwd(), "data"));
var ENQUIRY_FILE = (0, import_node_path.join)(DATA_DIR, "enquiries.jsonl");
function makeReference(now = /* @__PURE__ */ new Date()) {
  const stamp = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0")
  ].join("");
  return `RND-${stamp}-${(0, import_node_crypto.randomBytes)(2).toString("hex").toUpperCase()}`;
}
async function saveEnquiry(input, meta) {
  const record = {
    ...input,
    reference: makeReference(meta.now ?? /* @__PURE__ */ new Date()),
    receivedAt: (meta.now ?? /* @__PURE__ */ new Date()).toISOString(),
    userAgent: meta.userAgent.slice(0, 300),
    ipHash: meta.ipHash
  };
  console.log(`[enquiry-json] ${JSON.stringify(record)}`);
  try {
    await (0, import_promises.mkdir)((0, import_node_path.dirname)(ENQUIRY_FILE), { recursive: true });
    await (0, import_promises.appendFile)(ENQUIRY_FILE, `${JSON.stringify(record)}
`, "utf8");
  } catch (error) {
    console.error("[enquiry] could not persist to disk; record only in logs", error);
  }
  return record;
}
var RateLimiter = class {
  hits = /* @__PURE__ */ new Map();
  limit;
  windowMs;
  constructor(limit, windowMs) {
    this.limit = limit;
    this.windowMs = windowMs;
  }
  check(key, now = Date.now()) {
    const cutoff = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((t) => t > cutoff);
    if (recent.length >= this.limit) {
      const oldest = recent[0];
      this.hits.set(key, recent);
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1e3))
      };
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 5e3) this.prune(cutoff);
    return { allowed: true, retryAfterSeconds: 0 };
  }
  prune(cutoff) {
    for (const [key, times] of this.hits) {
      if (times.every((t) => t <= cutoff)) this.hits.delete(key);
    }
  }
};

// src/lib/tokens.ts
var import_node_crypto2 = require("node:crypto");
var SECRET = process.env.FORM_SECRET ?? (0, import_node_crypto2.randomBytes)(32).toString("hex");
var TOKEN_MAX_AGE_MS = 2 * 60 * 60 * 1e3;
function sign(payload) {
  return (0, import_node_crypto2.createHmac)("sha256", SECRET).update(payload).digest("base64url");
}
function issueToken(now = Date.now()) {
  const payload = now.toString(36);
  return `${payload}.${sign(payload)}`;
}
function verifyToken(token, options = {}) {
  if (typeof token !== "string" || token.length > 200) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !(0, import_node_crypto2.timingSafeEqual)(a, b)) return false;
  const issued = Number.parseInt(payload, 36);
  if (!Number.isFinite(issued)) return false;
  const now = options.now ?? Date.now();
  const maxAge = options.maxAgeMs ?? TOKEN_MAX_AGE_MS;
  if (issued > now + 6e4) return false;
  return now - issued <= maxAge;
}

// node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER = INVALID;

// src/lib/validation.ts
var PROJECT_TYPES = [
  "New house",
  "Renovation",
  "Adaptive reuse",
  "Civic or cultural",
  "Hospitality",
  "Competition or research"
];
var BUDGETS = [
  "Under \u20AC100k",
  "\u20AC100k \u2013 \u20AC250k",
  "\u20AC250k \u2013 \u20AC750k",
  "\u20AC750k and above",
  "Not yet defined"
];
var HONEYPOT_FIELD = "website";
var enquirySchema = external_exports.object({
  name: external_exports.string({ required_error: "Please tell us your name." }).trim().min(2, "Please give your name \u2014 at least 2 characters.").max(80, "That name is longer than 80 characters."),
  email: external_exports.string({ required_error: "Please give an email address." }).trim().max(160, "That email address is longer than 160 characters.").email("That email address does not look right."),
  organisation: external_exports.string().trim().max(120, "Please keep the organisation name under 120 characters.").optional().default(""),
  projectType: external_exports.enum(PROJECT_TYPES, {
    errorMap: () => ({ message: "Please choose the kind of project." })
  }),
  budget: external_exports.enum(BUDGETS).optional(),
  message: external_exports.string({ required_error: "Please tell us about the project." }).trim().min(20, "A few more words, please \u2014 at least 20 characters.").max(2e3, "Please keep the message under 2000 characters."),
  consent: external_exports.literal("on", {
    errorMap: () => ({ message: "Please confirm we may reply to you." })
  })
});
function toFieldMap(body) {
  const out = {};
  for (const key of Object.keys(body)) {
    const value = body[key];
    if (typeof value === "string") out[key] = value;
    else if (Array.isArray(value)) out[key] = value.filter((v) => typeof v === "string").join(", ");
    else if (value === void 0 || value === null) out[key] = "";
    else out[key] = String(value);
  }
  return out;
}
function validateEnquiry(fields) {
  const parsed = enquirySchema.safeParse({
    name: fields.name ?? "",
    email: fields.email ?? "",
    organisation: fields.organisation ?? "",
    projectType: fields.projectType ?? "",
    budget: fields.budget ? fields.budget : void 0,
    message: fields.message ?? "",
    consent: fields.consent ?? ""
  });
  if (parsed.success) {
    return { ok: true, values: fields, errors: {}, data: parsed.data };
  }
  const errors = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return { ok: false, values: fields, errors };
}
function safeEcho(fields) {
  const allowed = ["name", "email", "organisation", "projectType", "budget", "message"];
  const out = {};
  for (const key of allowed) out[key] = fields[key] ?? "";
  return out;
}

// src/lib/html.ts
var SAFE = /* @__PURE__ */ Symbol("safe-html");
var SafeHtml = class {
  [SAFE] = true;
  value;
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
};
var ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "`": "&#96;"
};
function escapeHtml(value) {
  return String(value).replace(/[&<>"'`]/g, (c) => ESCAPES[c]);
}
function raw(value) {
  return new SafeHtml(value);
}
function renderValue(value) {
  if (value === null || value === void 0 || value === false) return "";
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(renderValue).join("");
  if (typeof value === "object" && SAFE in value) {
    return String(value.value);
  }
  return escapeHtml(value);
}
function html(strings, ...values) {
  let out = strings[0] ?? "";
  for (let i = 0; i < values.length; i += 1) {
    out += renderValue(values[i]);
    out += strings[i + 1] ?? "";
  }
  return new SafeHtml(out);
}
function each(items, fn) {
  return raw(items.map((item, i) => fn(item, i).value).join(""));
}

// src/views/layout.ts
var SITE = "Atelier Ronde";
var NAV = [
  { href: "/projects", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" }
];
function isCurrent(path, href) {
  if (href === "/projects") return path === "/projects" || path.startsWith("/projects/");
  return path === href;
}
var iconSun = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.9 1.9M16.7 16.7l1.9 1.9M18.6 5.4l-1.9 1.9M7.3 16.7l-1.9 1.9"/></svg>`;
var iconMoon = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4Z"/></svg>`;
function layout({ meta, nonce, body }) {
  const title = meta.path === "/" ? `${SITE} \u2014 architecture in round and harmonious form` : `${meta.title} \u2014 ${SITE}`;
  return html`<!doctype html>
<html lang="en" data-theme="auto">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${title}</title>
<meta name="description" content="${meta.description}" />
<link rel="canonical" href="${meta.path}" />
<meta name="color-scheme" content="light dark" />
<meta name="theme-color" content="#f7f1e8" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#141210" media="(prefers-color-scheme: dark)" />
${meta.noindex ? raw('<meta name="robots" content="noindex" />') : ""}
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${SITE}" />
<meta property="og:title" content="${meta.title}" />
<meta property="og:description" content="${meta.description}" />
<meta property="og:image" content="/assets/og.svg" />
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="/assets/styles.css" />
<script nonce="${nonce}">
(function () {
  try {
    var stored = localStorage.getItem('ronde-theme');
    var system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var theme = stored === 'light' || stored === 'dark' ? stored : system;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themeChoice = stored || 'auto';
  } catch (e) {}
})();
</script>
${meta.head ?? ""}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="/" aria-label="Atelier Ronde — home">
      <span class="brand-mark" aria-hidden="true"><span></span></span>
      <span class="brand-text">
        <span class="brand-name">Atelier Ronde</span>
        <span class="brand-sub">Mirea Solano · architect</span>
      </span>
    </a>
    <div class="header-tools">
      <nav class="nav" id="site-nav" aria-label="Main">
        <ul class="nav-list">
          ${NAV.map(
    (item) => html`<li><a class="nav-link" href="${item.href}"${isCurrent(meta.path, item.href) ? raw(' aria-current="page"') : ""}>${item.label}</a></li>`
  )}
        </ul>
      </nav>
      <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false">
        <span class="theme-icon theme-icon-sun" aria-hidden="true">${raw(iconSun)}</span>
        <span class="theme-icon theme-icon-moon" aria-hidden="true">${raw(iconMoon)}</span>
        <span class="visually-hidden" data-theme-label>Switch to dark theme</span>
      </button>
    </div>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="shell footer-inner">
    <div class="footer-brand">
      <p class="footer-word">Atelier Ronde</p>
      <p class="footer-note">A small studio for buildings that curve. Founded 2011 in Lisbon, working across Europe, North Africa and Japan.</p>
    </div>
    <div class="footer-cols">
      <div>
        <h2 class="footer-heading">Studio</h2>
        <ul class="footer-list">
          <li><a href="/projects">Work</a></li>
          <li><a href="/studio">About the studio</a></li>
          <li><a href="/journal">Journal</a></li>
          <li><a href="/contact">Enquiries</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-heading">Contact</h2>
        <ul class="footer-list">
          <li><a href="mailto:studio@atelier-ronde.example">studio@atelier-ronde.example</a></li>
          <li><a href="tel:+351210000000">+351 21 000 0000</a></li>
          <li>Rua da Curva 14, 1200-109 Lisboa</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="shell footer-legal">
    <p>© ${(/* @__PURE__ */ new Date()).getFullYear()} Atelier Ronde. Demonstration site — projects, clients and awards are fictional.</p>
    <p><a href="#main">Back to top</a></p>
  </div>
</footer>
<script src="/assets/app.js" defer></script>
</body>
</html>`;
}
function sectionHeading(opts) {
  return html`<div class="section-head">
  ${opts.eyebrow ? html`<p class="eyebrow">${opts.eyebrow}</p>` : ""}
  <h2 class="section-title"${opts.id ? raw(` id="${opts.id}"`) : ""}>${opts.title}</h2>
  ${opts.lede ? html`<p class="section-lede">${opts.lede}</p>` : ""}
</div>`;
}

// src/lib/plan.ts
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function smoothClosedPath(points) {
  const n = points.length;
  if (n < 3) return "";
  const f = (v) => Math.round(v * 100) / 100;
  let d = `M ${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 0; i < n; i += 1) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2.x)} ${f(p2.y)}`;
  }
  return `${d} Z`;
}
function planSvg(seed, options) {
  const rand = mulberry32(seed);
  const size = 480;
  const cx = size / 2;
  const cy = size / 2;
  const segments = 12 + Math.floor(rand() * 4);
  const baseR = 128 + rand() * 34;
  const points = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = i / segments * Math.PI * 2 - Math.PI / 2;
    const wobble = 0.84 + rand() * 0.18;
    points.push({
      x: cx + Math.cos(angle) * baseR * wobble,
      y: cy + Math.sin(angle) * baseR * wobble
    });
  }
  const wall = smoothClosedPath(points);
  const courtR = 38 + rand() * 22;
  const courtX = cx + (rand() - 0.5) * 34;
  const courtY = cy + (rand() - 0.5) * 34;
  const partitions = [];
  const partitionCount = 4 + Math.floor(rand() * 3);
  for (let i = 0; i < partitionCount; i += 1) {
    const angle = i / partitionCount * Math.PI * 2 + rand() * 0.5;
    const x1 = courtX + Math.cos(angle) * courtR;
    const y1 = courtY + Math.sin(angle) * courtR;
    const x2 = cx + Math.cos(angle) * baseR * 1.06;
    const y2 = cy + Math.sin(angle) * baseR * 1.06;
    const mx = (x1 + x2) / 2 + (rand() - 0.5) * 46;
    const my = (y1 + y2) / 2 + (rand() - 0.5) * 46;
    partitions.push(
      `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
    );
  }
  const seats = [];
  const seatCount = 5 + Math.floor(rand() * 4);
  for (let i = 0; i < seatCount; i += 1) {
    const angle = rand() * Math.PI * 2;
    const dist = courtR + 24 + rand() * (baseR * 0.55);
    const x = courtX + Math.cos(angle) * dist;
    const y = courtY + Math.sin(angle) * dist;
    const r = 5 + rand() * 7;
    seats.push(
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="plan-seat" />`
    );
  }
  const entryAngle = Math.PI / 2 + (rand() - 0.5) * 0.5;
  const ex = cx + Math.cos(entryAngle) * baseR * 1.02;
  const ey = cy + Math.sin(entryAngle) * baseR * 1.02;
  return `<svg class="plan" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeAttr(
    options.label
  )}" xmlns="http://www.w3.org/2000/svg" focusable="false">
  <defs>
    <clipPath id="plan-clip-${seed}">
      <path d="${wall}" />
    </clipPath>
  </defs>
  <path d="${wall}" class="plan-floor" />
  <g clip-path="url(#plan-clip-${seed})">
    <circle cx="${courtX.toFixed(1)}" cy="${courtY.toFixed(1)}" r="${courtR.toFixed(
    1
  )}" class="plan-water" />
    <circle cx="${courtX.toFixed(1)}" cy="${courtY.toFixed(1)}" r="${(courtR * 0.55).toFixed(1)}" class="plan-water-inner" />
    ${seats.join("\n    ")}
  </g>
  <path d="${wall}" class="plan-wall" />
  <g class="plan-partitions">
    ${partitions.map((d) => `<path d="${d}" />`).join("\n    ")}
  </g>
  <circle cx="${courtX.toFixed(1)}" cy="${courtY.toFixed(1)}" r="${courtR.toFixed(
    1
  )}" class="plan-wall" />
  <g class="plan-entry">
    <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="9" />
    <path d="M ${(ex - 14).toFixed(1)} ${(ey - 22).toFixed(
    1
  )} L ${ex.toFixed(1)} ${(ey - 6).toFixed(1)} L ${(ex + 14).toFixed(1)} ${(ey - 22).toFixed(1)}" />
  </g>
  ${options.annotations === false ? "" : `<g class="plan-north" aria-hidden="true">
    <path d="M 428 46 L 436 74 L 428 68 L 420 74 Z" />
    <text x="428" y="90" text-anchor="middle">N</text>
  </g>
  <g class="plan-scale" aria-hidden="true">
    <line x1="34" y1="436" x2="124" y2="436" />
    <line x1="34" y1="430" x2="34" y2="442" />
    <line x1="124" y1="430" x2="124" y2="442" />
    <text x="79" y="424" text-anchor="middle">10 m</text>
  </g>`}
</svg>`;
}
function escapeAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// src/views/projects.ts
function projectCard(project) {
  return html`<article class="card">
  <a class="card-link" href="/projects/${project.slug}">
    <span class="card-art">
      ${raw(planSvg(project.planSeed, { label: `Plan of ${project.title}`, annotations: false }))}
    </span>
    <span class="card-body">
      <span class="card-kicker">${project.typology} · ${project.year}</span>
      <span class="card-title">${project.title}</span>
      <span class="card-summary">${project.summary}</span>
      <span class="card-foot">${project.location} · ${project.areaM2.toLocaleString("en-GB")} m²</span>
    </span>
  </a>
</article>`;
}
function projectsPage(filters, results) {
  const count = results.length;
  const total = PROJECTS.length;
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Work</p>
    <h1 class="page-title">Every building, and the shape it argued for</h1>
    <p class="page-lede">
      ${total} projects from 2018 to now. Filter by kind of building, or search for a place,
      a material or a word you are curious about.
    </p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell">
    <form class="filters" method="get" action="/projects" role="search" aria-label="Filter projects">
      <div class="filter-search">
        <label class="field-label" for="project-search">Search projects</label>
        <div class="search-row">
          <input class="input" type="search" id="project-search" name="q" value="${filters.q}"
                 placeholder="Oaxaca, timber, courtyard…" autocomplete="off" />
          <button class="btn btn-primary" type="submit">Search</button>
        </div>
      </div>

      <div class="filter-sort">
        <label class="field-label" for="project-sort">Sort by</label>
        <select class="input select" id="project-sort" name="sort" data-autosubmit>
          ${each(SORT_KEYS, (key) => html`<option value="${key}"${raw(
    key === filters.sort ? " selected" : ""
  )}>${SORT_LABELS[key]}</option>`)}
        </select>
        <noscript><button class="btn btn-ghost" type="submit">Apply</button></noscript>
      </div>

      ${filters.typology !== "all" ? html`<input type="hidden" name="type" value="${filters.typology}" />` : ""}
    </form>

    <div class="chips" role="group" aria-label="Filter by building type">
      <a class="chip${filters.typology === "all" ? " is-active" : ""}" href="/projects${queryString({ ...filters, typology: "all" })}"${raw(
    filters.typology === "all" ? ' aria-current="true"' : ""
  )}>All types</a>
      ${each(TYPOLOGIES, (type) => html`<a class="chip${filters.typology === type ? " is-active" : ""}" href="/projects${queryString(
    { ...filters, typology: type }
  )}"${raw(filters.typology === type ? ' aria-current="true"' : "")}>${type}</a>`)}
    </div>

    <p class="results-line" role="status" aria-live="polite">
      ${count === 0 ? html`No projects match ${filters.q ? html`“${filters.q}”` : "these filters"}.` : html`Showing <strong>${count}</strong> of ${total} projects${filters.q ? html` for “${filters.q}”` : ""}${filters.typology !== "all" ? html` in ${filters.typology}` : ""}.`}
    </p>

    ${count === 0 ? html`<div class="empty-state">
          <p class="empty-title">Nothing curved quite like that — yet.</p>
          <p class="empty-body">Try a broader search, or clear the filters and browse everything.</p>
          <a class="btn btn-primary" href="/projects">Clear filters</a>
        </div>` : html`<ul class="project-grid">
          ${each(results, (project) => html`<li>${projectCard(project)}</li>`)}
        </ul>`}

    ${isFiltered(filters) && count > 0 ? html`<p class="section-more"><a class="link-arrow" href="/projects">Clear filters<span aria-hidden="true">→</span></a></p>` : ""}
  </div>
</section>
`;
}
function projectPage(project) {
  const { prev, next } = neighbours(project.slug);
  const related = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.typology === project.typology
  ).slice(0, 2);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    dateCreated: String(project.year),
    locationCreated: project.location,
    creator: { "@type": "Organization", name: "Atelier Ronde" }
  }).replace(/</g, "\\u003c");
  return html`
<article class="project">
  <header class="page-head">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="/projects">Work</a></li>
          <li aria-current="page">${project.title}</li>
        </ol>
      </nav>
      <p class="eyebrow">${project.typology} · ${project.year}</p>
      <h1 class="page-title">${project.title}</h1>
      <p class="page-lede">${project.subtitle}</p>
      <p class="project-place">${project.location} · ${project.status}</p>
    </div>
  </header>

  <div class="shell project-hero">
    <div class="project-plan">
      ${raw(planSvg(project.planSeed, { label: `Plan drawing of ${project.title}` }))}
      <p class="plan-caption">Generated plan drawing — ${project.title}, ${project.year}. Not to scale.</p>
    </div>
    <dl class="facts">
      <div><dt>Client</dt><dd>${project.client}</dd></div>
      <div><dt>Location</dt><dd>${project.location}</dd></div>
      <div><dt>Year</dt><dd>${project.year}</dd></div>
      <div><dt>Status</dt><dd>${project.status}</dd></div>
      <div><dt>Area</dt><dd>${project.areaM2.toLocaleString("en-GB")} m²</dd></div>
      <div><dt>Materials</dt><dd>${project.materials.join(", ")}</dd></div>
      ${project.awards.length ? html`<div><dt>Recognition</dt><dd>${project.awards.join("; ")}</dd></div>` : ""}
    </dl>
  </div>

  <div class="shell project-body">
    <div class="prose">
      ${each(project.story, (paragraph) => html`<p>${paragraph}</p>`)}
    </div>
    <aside class="project-aside">
      <h2 class="aside-title">What the drawings had to solve</h2>
      <ul class="ticks">
        ${each(project.highlights, (item) => html`<li>${item}</li>`)}
      </ul>
    </aside>
  </div>

  <nav class="shell project-nav" aria-label="More projects">
    <a class="project-nav-link" href="/projects/${prev.slug}">
      <span class="project-nav-dir">Previous</span>
      <span class="project-nav-title">${prev.title}</span>
    </a>
    <a class="project-nav-link project-nav-next" href="/projects/${next.slug}">
      <span class="project-nav-dir">Next</span>
      <span class="project-nav-title">${next.title}</span>
    </a>
  </nav>

  ${related.length ? html`<section class="section" aria-labelledby="related">
        <div class="shell">
          ${sectionHeading({ eyebrow: "More in this vein", title: `Other ${project.typology.toLowerCase()} work`, id: "related" })}
          <ul class="project-grid">
            ${each(related, (item) => html`<li>${projectCard(item)}</li>`)}
          </ul>
        </div>
      </section>` : ""}
</article>
`;
}

// src/views/home.ts
function homePage() {
  const featured = [...PROJECTS].sort((a, b) => b.year - a.year).slice(0, 3);
  const hero = getProject("casa-curva") ?? PROJECTS[0];
  const built = PROJECTS.filter((p) => p.status === "Completed");
  const totalArea = PROJECTS.reduce((sum, p) => sum + p.areaM2, 0);
  const countries = new Set(PROJECTS.map((p) => p.location.split(",").pop().trim()));
  const notes = JOURNAL.slice(0, 2);
  return html`
<section class="hero">
  <div class="shell hero-inner">
    <div class="hero-copy">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span>Lisbon · practising since 2011</p>
      <h1 class="hero-title">Buildings that <em>curve</em> toward the people in them.</h1>
      <p class="hero-lede">
        Atelier Ronde is the studio of architect Mirea Solano. We draw rooms as circles, arcs and
        continuous walls — not because corners are wrong, but because a curve can hold a courtyard,
        a tree, or a conversation in a way a square rarely does.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/projects">See the work<span class="btn-arrow" aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="/contact">Start a conversation</a>
      </div>
      <dl class="hero-stats">
        <div><dt>Built</dt><dd>${built.length} projects</dd></div>
        <div><dt>On the boards</dt><dd>${PROJECTS.length - built.length} in progress</dd></div>
        <div><dt>Countries</dt><dd>${countries.size}</dd></div>
        <div><dt>Drawn</dt><dd>${totalArea.toLocaleString("en-GB")} m²</dd></div>
      </dl>
    </div>

    <div class="hero-art">
      <div class="orb">
        <div class="orb-ring orb-ring-1" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-2" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-3" aria-hidden="true"></div>
        <div class="orb-core">
          ${raw(planSvg(hero.planSeed, { label: `Generated plan drawing of ${hero.title}` }))}
        </div>
        <p class="orb-caption">${hero.title} · ${hero.location.split(",")[0]}</p>
      </div>
    </div>
  </div>
  <div class="wave" aria-hidden="true">
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 60C180 10 360 88 540 60S900 4 1080 34s270 40 360 16v40H0Z"/></svg>
  </div>
</section>

<section class="section" aria-labelledby="selected-work">
  <div class="shell">
    ${sectionHeading({
    eyebrow: "Selected work",
    title: "Three rooms worth the walk",
    lede: "Each project below is drawn from the same starting question: what shape does this site, this light, and these people actually want?",
    id: "selected-work"
  })}
    <ul class="project-grid">
      ${each(featured, (project) => html`<li>${projectCard(project)}</li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="/projects">All ${PROJECTS.length} projects<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="approach">
  <div class="shell">
    ${sectionHeading({
    eyebrow: "Approach",
    title: "Three habits of the studio",
    id: "approach"
  })}
    <ol class="principles">
      <li>
        <span class="principle-num" aria-hidden="true">01</span>
        <h3>The site draws first</h3>
        <p>We begin with the tree, the slope, the prevailing wind, the neighbour's window. The plan is a response, not a template — which is why no two of our buildings share an outline.</p>
      </li>
      <li>
        <span class="principle-num" aria-hidden="true">02</span>
        <h3>Curves must earn themselves</h3>
        <p>A curve that explains nothing is a square with better manners. Every arc in our work can be traced to light, movement, acoustics or structure — and we will happily draw a straight wall when it is the honest answer.</p>
      </li>
      <li>
        <span class="principle-num" aria-hidden="true">03</span>
        <h3>Build with what is already there</h3>
        <p>Rammed earth from the excavation, brick from the demolished wing, eight silos left standing. Reuse is not a constraint we tolerate; it is usually the best idea in the building.</p>
      </li>
    </ol>
  </div>
</section>

<section class="section quote-section">
  <div class="shell quote-inner">
    <blockquote class="pull-quote">
      <p>“A round room is generous with a table, a bed, a chair and a person reading — which is most of what a house is for.”</p>
      <footer>Mirea Solano, from the journal</footer>
    </blockquote>
  </div>
</section>

<section class="section" aria-labelledby="journal-teaser">
  <div class="shell">
    ${sectionHeading({ eyebrow: "Journal", title: "Notes from the drawing board", id: "journal-teaser" })}
    <ul class="journal-list">
      ${each(notes, (note) => html`<li class="journal-item">
        <a class="journal-link" href="/journal#${note.slug}">
          <time class="journal-date" datetime="${note.date}">${formatDate(note.date)}</time>
          <span class="journal-title">${note.title}</span>
          <span class="journal-meta">${note.readingMinutes} min read</span>
        </a>
      </li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="/journal">Read the journal<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section cta-section">
  <div class="shell cta-inner">
    <div>
      <h2 class="cta-title">Have a site with an awkward corner?</h2>
      <p class="cta-lede">That is usually where the best room is. Tell us about it — we reply to every enquiry within a week.</p>
    </div>
    <a class="btn btn-primary btn-lg" href="/contact">Write to the studio<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}
function formatDate(iso) {
  const date = /* @__PURE__ */ new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
}

// src/views/about.ts
var TIMELINE = [
  { year: "2011", text: "Studio founded in a two-room office above a bakery in Alfama, Lisbon." },
  { year: "2015", text: "First civic commission: a reading room for a parish library, drawn as a single curve." },
  { year: "2018", text: "Rotunda Bathhouse opens in Budapest; the studio grows to six people." },
  { year: "2021", text: "Paviljoen Rond is assembled in eleven days without a tower crane." },
  { year: "2023", text: "Casa Curva completes; the studio stops accepting more than four projects a year." },
  { year: "2025", text: "Sunroom for Two enters construction \u2014 the smallest building we have drawn." }
];
var PEOPLE = [
  { name: "Mirea Solano", role: "Founder, architect \xB7 Lisbon" },
  { name: "Tom\xE1s Beir\xE3o", role: "Associate, structures \xB7 Lisbon" },
  { name: "Ilse Vandenberg", role: "Associate, adaptive reuse \xB7 Lisbon" },
  { name: "Noor Haddad", role: "Studio lead, drawings and models \xB7 Lisbon" },
  { name: "Rui Palma", role: "Studio manager \xB7 Lisbon" },
  { name: "Kenji Aoki", role: "Craft and detailing \xB7 Kyoto" }
];
function studioPage() {
  const portrait = planSvg(2025, { label: "Abstract circular drawing used as the studio portrait", annotations: false });
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Studio</p>
    <h1 class="page-title">A small studio, drawn in circles</h1>
    <p class="page-lede">
      Six people — five in Lisbon, one in Kyoto — and a rule we have kept since 2011:
      never take on more projects than we can draw by hand first.
    </p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell studio-grid">
    <div class="studio-portrait">
      ${raw(portrait)}
      <p class="plan-caption">Mirea Solano · founder</p>
    </div>
    <div class="prose studio-prose">
      <h2 class="studio-h2">Mirea Solano</h2>
      <p>
        I trained as an architect in Barcelona and as a cabinetmaker in Girona, in that order, which
        is probably why I think about buildings at the scale of a hand. For eleven years I worked on
        rectangular buildings for rectangular briefs and was quietly unhappy about it.
      </p>
      <p>
        Atelier Ronde began with a small commission nobody else wanted: a garden room wrapped around
        a lemon tree. The tree refused to move, so the room curved. Everything since has started
        from a similar refusal — a slope, a silo, nine views, twelve rooms that cannot be equal.
      </p>
      <p>
        I am interested in buildings that are generous rather than impressive: rooms where people
        linger, where the acoustics forgive a loud conversation, where the material can be repaired
        by hand in fifty years. Most of our work is decided in section and in the joinery drawings,
        not in the render.
      </p>
      <p class="studio-signoff">— Mirea, Lisbon, 2025</p>
    </div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="timeline">
  <div class="shell">
    ${sectionHeading({ eyebrow: "History", title: "Fourteen years, briefly", id: "timeline" })}
    <ol class="timeline">
      ${each(TIMELINE, (item) => html`<li class="timeline-item">
        <span class="timeline-year">${item.year}</span>
        <span class="timeline-text">${item.text}</span>
      </li>`)}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="people">
  <div class="shell">
    ${sectionHeading({ eyebrow: "People", title: "Who draws what", id: "people" })}
    <ul class="people">
      ${each(PEOPLE, (person) => html`<li class="person">
        <span class="person-avatar" aria-hidden="true">${initials(person.name)}</span>
        <span class="person-name">${person.name}</span>
        <span class="person-role">${person.role}</span>
      </li>`)}
    </ul>
    <p class="section-more">
      <a class="link-arrow" href="/contact">Work with the studio<span aria-hidden="true">→</span></a>
    </p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="numbers">
  <div class="shell">
    ${sectionHeading({ eyebrow: "The studio in numbers", title: "What we can actually claim", id: "numbers" })}
    <dl class="stat-grid">
      <div><dt>Projects in this portfolio</dt><dd>${PROJECTS.length}</dd></div>
      <div><dt>Completed and in use</dt><dd>${PROJECTS.filter((p) => p.status === "Completed").length}</dd></div>
      <div><dt>People in the studio</dt><dd>${PEOPLE.length}</dd></div>
      <div><dt>Projects taken per year</dt><dd>4</dd></div>
    </dl>
    <p class="fineprint">Figures count the work published on this site only; nothing is estimated.</p>
  </div>
</section>
`;
}
function initials(name) {
  return name.split(" ").map((part) => part[0] ?? "").join("").slice(0, 2).toUpperCase();
}
function journalPage() {
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Journal</p>
    <h1 class="page-title">Notes from the drawing board</h1>
    <p class="page-lede">Short essays on curves, craft and the arguments a building makes for itself.</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell journal-page">
    ${each(JOURNAL, (entry) => html`<article class="journal-entry" id="${entry.slug}">
      <header class="journal-entry-head">
        <p class="eyebrow"><time datetime="${entry.date}">${formatDate(entry.date)}</time> · ${entry.readingMinutes} min read</p>
        <h2 class="journal-entry-title">${entry.title}</h2>
      </header>
      <div class="prose">
        ${each(entry.body, (paragraph) => html`<p>${paragraph}</p>`)}
      </div>
    </article>`)}
  </div>
</section>

<section class="section cta-section">
  <div class="shell cta-inner">
    <div>
      <h2 class="cta-title">Prefer to talk it through?</h2>
      <p class="cta-lede">We answer letters, and we answer them properly.</p>
    </div>
    <a class="btn btn-primary btn-lg" href="/contact">Write to the studio<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}

// src/views/contact.ts
var FIELD_ORDER = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "organisation", label: "Organisation" },
  { key: "projectType", label: "Kind of project" },
  { key: "budget", label: "Budget" },
  { key: "message", label: "About the project" },
  { key: "consent", label: "Permission to reply" }
];
function fieldError(errors, key) {
  const message = errors[key];
  if (!message) return html``;
  return html`<p class="field-error" id="error-${key}"><span class="field-error-mark" aria-hidden="true">!</span>${message}</p>`;
}
function describedBy(errors, key, extra) {
  const ids = [errors[key] ? `error-${key}` : "", extra ?? ""].filter(Boolean);
  return ids.length ? ` aria-describedby="${ids.join(" ")}"` : "";
}
function invalid(errors, key) {
  return errors[key] ? ' aria-invalid="true"' : "";
}
function contactPage(state) {
  const { values, errors, token } = state;
  const errorList = FIELD_ORDER.filter((f) => errors[f.key]);
  const formError = errors.form;
  const hasErrors = errorList.length > 0 || Boolean(formError);
  const v = (key) => values[key] ?? "";
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">Enquiries</p>
    <h1 class="page-title">Tell us about the site</h1>
    <p class="page-lede">
      The more specific you are — a slope, a tree, a room that has never worked — the better we can
      answer. We reply to every enquiry within a week, including the ones we cannot take on.
    </p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell contact-grid">
    <form class="form" method="post" action="/contact" novalidate data-contact-form>
      <input type="hidden" name="token" value="${token}" />

      ${hasErrors ? html`<div class="error-summary" role="alert" tabindex="-1" data-error-summary>
            <h2 class="error-summary-title">${formError ? "Your enquiry was not sent" : html`Please check ${errorList.length} ${errorList.length === 1 ? "field" : "fields"}`}</h2>
            ${formError ? html`<p class="error-summary-form">${formError}</p>` : ""}
            ${errorList.length ? html`<ul>
              ${each(errorList, (field) => html`<li><a href="#field-${field.key}">${field.label}: ${errors[field.key]}</a></li>`)}
            </ul>` : ""}
          </div>` : ""}

      <div class="field">
        <label class="field-label" for="field-name">Name <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-name" name="name" type="text" value="${v("name")}"
               autocomplete="name" required maxlength="80"${raw(invalid(errors, "name") + describedBy(errors, "name"))} />
        ${fieldError(errors, "name")}
      </div>

      <div class="field">
        <label class="field-label" for="field-email">Email <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-email" name="email" type="email" value="${v("email")}"
               autocomplete="email" required maxlength="160"${raw(invalid(errors, "email") + describedBy(errors, "email"))} />
        ${fieldError(errors, "email")}
      </div>

      <div class="field">
        <label class="field-label" for="field-organisation">Organisation <span class="opt">(optional)</span></label>
        <input class="input" id="field-organisation" name="organisation" type="text" value="${v("organisation")}"
               autocomplete="organization" maxlength="120"${raw(invalid(errors, "organisation") + describedBy(errors, "organisation"))} />
        ${fieldError(errors, "organisation")}
      </div>

      <div class="field">
        <label class="field-label" for="field-projectType">Kind of project <span class="req" aria-hidden="true">*</span></label>
        <select class="input select" id="field-projectType" name="projectType" required${raw(
    invalid(errors, "projectType") + describedBy(errors, "projectType")
  )}>
          <option value="">Choose one…</option>
          ${each(PROJECT_TYPES, (type) => html`<option value="${type}"${raw(v("projectType") === type ? " selected" : "")}>${type}</option>`)}
        </select>
        ${fieldError(errors, "projectType")}
      </div>

      <div class="field">
        <label class="field-label" for="field-budget">Budget <span class="opt">(optional)</span></label>
        <select class="input select" id="field-budget" name="budget"${raw(
    invalid(errors, "budget") + describedBy(errors, "budget")
  )}>
          <option value="">Rather not say yet</option>
          ${each(BUDGETS, (budget) => html`<option value="${budget}"${raw(v("budget") === budget ? " selected" : "")}>${budget}</option>`)}
        </select>
        ${fieldError(errors, "budget")}
      </div>

      <div class="field">
        <label class="field-label" for="field-message">About the project <span class="req" aria-hidden="true">*</span></label>
        <textarea class="input textarea" id="field-message" name="message" rows="7" required maxlength="2000"${raw(
    invalid(errors, "message") + describedBy(errors, "message", "message-count")
  )}>${v("message")}</textarea>
        <p class="field-hint" id="message-count" data-message-count>${v("message").length} / 2000 characters</p>
        ${fieldError(errors, "message")}
      </div>

      <div class="field field-check">
        <input class="checkbox" id="field-consent" name="consent" type="checkbox" value="on"${raw(
    v("consent") === "on" ? " checked" : ""
  )}${raw(invalid(errors, "consent") + describedBy(errors, "consent"))} required />
        <label class="field-label checkbox-label" for="field-consent">
          I agree that Atelier Ronde may reply to me by email about this enquiry.
          <span class="req" aria-hidden="true">*</span>
        </label>
        ${fieldError(errors, "consent")}
      </div>

      <div class="hp" aria-hidden="true">
        <label for="field-website">Leave this field empty</label>
        <input id="field-website" name="${HONEYPOT_FIELD}" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <div class="form-actions">
        <button class="btn btn-primary btn-lg" type="submit">Send enquiry<span class="btn-arrow" aria-hidden="true">→</span></button>
        <p class="fineprint">We store your enquiry to answer it, and nothing else. No newsletter, no tracking.</p>
      </div>
    </form>

    <aside class="contact-aside">
      <h2 class="aside-title">Or write directly</h2>
      <p><a class="link-arrow" href="mailto:studio@atelier-ronde.example">studio@atelier-ronde.example</a></p>
      <p class="contact-line">+351 21 000 0000</p>
      <p class="contact-line">Rua da Curva 14<br />1200-109 Lisboa<br />Portugal</p>
      <h2 class="aside-title">Studio hours</h2>
      <p class="contact-line">Monday to Thursday, 09:00 – 18:00 WET.<br />Visits by appointment; the model shelf is worth it.</p>
      <h2 class="aside-title">What happens next</h2>
      <ol class="steps">
        <li>We read it and reply within a week.</li>
        <li>If it fits, a call and a site visit — no fee.</li>
        <li>If it does not, we say so and suggest someone better placed.</li>
      </ol>
    </aside>
  </div>
</section>
`;
}
function thankYouPage(reference) {
  return html`
<section class="section thankyou">
  <div class="shell thankyou-inner">
    <div class="thankyou-mark" aria-hidden="true">
      <span></span>
    </div>
    <h1 class="page-title">Thank you — your enquiry is with us</h1>
    <p class="page-lede">
      Reference <strong>${reference}</strong>. We reply to every enquiry within a week, usually
      sooner. If you need to add anything, reply to the confirmation email or quote the reference above.
    </p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="/projects">Look at the work meanwhile<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="/">Back to the studio</a>
    </div>
  </div>
</section>
`;
}

// src/views/errors.ts
function notFoundPage() {
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1 class="page-title">This page has no floor plan</h1>
    <p class="page-lede">
      The address you asked for is not part of the building. It may have been renamed, or the
      drawing may never have existed.
    </p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="/projects">Browse the projects<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="/">Back to the studio</a>
    </div>
  </div>
</section>
`;
}
function serverErrorPage() {
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">500</p>
    <h1 class="page-title">Something went wrong at our end</h1>
    <p class="page-lede">
      The page could not be drawn just now. Nothing you sent has been lost if you were submitting
      the enquiry form — please try again, or write to
      <a href="mailto:studio@atelier-ronde.example">studio@atelier-ronde.example</a>.
    </p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="/">Back to the studio</a>
      <a class="btn btn-ghost" href="/contact">Write to us instead</a>
    </div>
  </div>
</section>
`;
}

// src/server.ts
var import_meta = {};
var cachedAssetsDir;
function assetsDir() {
  if (cachedAssetsDir !== void 0) return cachedAssetsDir;
  const candidates = [];
  try {
    const here = (0, import_node_url.fileURLToPath)(import_meta.url);
    candidates.push((0, import_node_path2.resolve)(here, "..", "..", "public", "assets"));
  } catch {
  }
  candidates.push((0, import_node_path2.resolve)(process.cwd(), "public", "assets"));
  for (const dir of candidates) {
    try {
      if ((0, import_node_fs.existsSync)(dir)) {
        cachedAssetsDir = dir;
        return dir;
      }
    } catch {
    }
  }
  cachedAssetsDir = null;
  return null;
}
var PORT = Number(process.env.PORT ?? 4321);
var HOST = process.env.HOST ?? "127.0.0.1";
var MAX_BODY_BYTES = 32 * 1024;
var IP_PEPPER = process.env.IP_PEPPER ?? (0, import_node_crypto3.randomBytes)(16).toString("hex");
var attemptLimiter = new RateLimiter(30, 10 * 60 * 1e3);
var submitLimiter = new RateLimiter(3, 60 * 60 * 1e3);
var MIME = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon"
};
function securityHeaders(nonce) {
  return {
    "Content-Security-Policy": [
      "default-src 'self'",
      "img-src 'self' data:",
      "style-src 'self'",
      `script-src 'self' 'nonce-${nonce}'`,
      "connect-src 'self'",
      "form-action 'self'",
      "base-uri 'none'",
      "frame-ancestors 'none'",
      "object-src 'none'"
    ].join("; "),
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    "Cross-Origin-Opener-Policy": "same-origin"
  };
}
function renderPage(res, rendered, meta) {
  const nonce = res.getHeader("x-nonce");
  const page = layout({ meta, nonce, body: rendered.body });
  res.writeHead(rendered.status, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": rendered.status === 200 ? "no-cache" : "no-store",
    ...rendered.headers
  });
  res.end(page.value);
}
function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const raw2 = typeof forwarded === "string" && forwarded.length > 0 ? forwarded.split(",")[0].trim() : req.socket.remoteAddress ?? "unknown";
  return raw2;
}
function hashIp(ip) {
  return (0, import_node_crypto3.createHash)("sha256").update(`${IP_PEPPER}:${ip}`).digest("hex").slice(0, 32);
}
async function readBody(req) {
  const type = (req.headers["content-type"] ?? "").split(";")[0].trim().toLowerCase();
  const preParsed = req.body;
  if (preParsed !== void 0 && preParsed !== null && type !== "") {
    if (typeof preParsed === "object" && !Buffer.isBuffer(preParsed)) {
      return preParsed;
    }
    if (typeof preParsed === "string" || Buffer.isBuffer(preParsed)) {
      return parseRawBody(preParsed.toString(), type);
    }
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > MAX_BODY_BYTES) throw new Error("BODY_TOO_LARGE");
    chunks.push(chunk);
  }
  return parseRawBody(Buffer.concat(chunks).toString("utf8"), type);
}
function parseRawBody(raw2, type) {
  if (type === "application/json") {
    try {
      const parsed = JSON.parse(raw2 || "{}");
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
      return {};
    } catch {
      throw new Error("BAD_JSON");
    }
  }
  const params = new URLSearchParams(raw2);
  const out = {};
  for (const [key, value] of params) {
    const existing = out[key];
    if (existing === void 0) out[key] = value;
    else if (Array.isArray(existing)) existing.push(value);
    else out[key] = [existing, value];
  }
  return out;
}
async function serveStatic(pathname, res) {
  const base = assetsDir();
  if (!base) return false;
  const relative = decodeURIComponent(pathname.slice("/assets/".length));
  const target = (0, import_node_path2.resolve)(base, relative);
  if (!target.startsWith(base + import_node_path2.sep)) return false;
  try {
    const data = await (0, import_promises2.readFile)(target);
    const ext = (0, import_node_path2.extname)(target).toLowerCase();
    const etag = `"${(0, import_node_crypto3.createHash)("sha1").update(data).digest("base64url").slice(0, 20)}"`;
    res.writeHead(200, {
      "Content-Type": MIME[ext] ?? "application/octet-stream",
      "Content-Length": data.byteLength,
      "Cache-Control": "public, max-age=3600, must-revalidate",
      ETag: etag
    });
    res.end(data);
    return true;
  } catch {
    return false;
  }
}
function sitemap() {
  const paths = [
    "/",
    "/projects",
    "/studio",
    "/journal",
    "/contact",
    ...PROJECTS.map((p) => `/projects/${p.slug}`)
  ];
  const urls = paths.map((p) => `  <url><loc>https://atelier-ronde.example${p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
async function handle(req, res) {
  const nonce = (0, import_node_crypto3.randomBytes)(16).toString("base64");
  res.setHeader("x-nonce", nonce);
  for (const [key, value] of Object.entries(securityHeaders(nonce))) res.setHeader(key, value);
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
  const pathname = url.pathname.replace(/\/{2,}/g, "/");
  if (pathname.startsWith("/assets/")) {
    if (await serveStatic(pathname, res)) return;
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  if (pathname === "/robots.txt") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`User-agent: *
Allow: /
Sitemap: https://atelier-ronde.example/sitemap.xml
`);
    return;
  }
  if (pathname === "/sitemap.xml") {
    res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
    res.end(sitemap());
    return;
  }
  if (pathname === "/healthz") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ ok: true, projects: PROJECTS.length }));
    return;
  }
  if (pathname === "/" && req.method === "GET") {
    renderPage(res, { status: 200, body: homePage() }, {
      title: "Atelier Ronde",
      description: "Atelier Ronde is the Lisbon studio of architect Mirea Solano \u2014 buildings drawn as circles, arcs and continuous walls.",
      path: "/"
    });
    return;
  }
  if (pathname === "/projects" && req.method === "GET") {
    const filters = parseFilters(url.searchParams);
    const results = filterProjects(PROJECTS, filters);
    const search = filters.q ? ` matching \u201C${filters.q}\u201D` : "";
    renderPage(res, { status: 200, body: projectsPage(filters, results) }, {
      title: "Work",
      description: `Selected projects by Atelier Ronde${search}.`,
      path: "/projects"
    });
    return;
  }
  const projectMatch = /^\/projects\/([a-z0-9-]+)$/.exec(pathname);
  if (projectMatch && req.method === "GET") {
    const project = getProject(projectMatch[1]);
    if (project) {
      renderPage(res, { status: 200, body: projectPage(project) }, {
        title: project.title,
        description: project.summary,
        path: `/projects/${project.slug}`
      });
      return;
    }
  }
  if (pathname === "/studio" && req.method === "GET") {
    renderPage(res, { status: 200, body: studioPage() }, {
      title: "Studio",
      description: "Mirea Solano and five colleagues in Lisbon: a small studio for buildings that curve.",
      path: "/studio"
    });
    return;
  }
  if (pathname === "/journal" && req.method === "GET") {
    renderPage(res, { status: 200, body: journalPage() }, {
      title: "Journal",
      description: "Short essays on curves, craft and the arguments a building makes for itself.",
      path: "/journal"
    });
    return;
  }
  if (pathname === "/contact" && req.method === "GET") {
    renderPage(
      res,
      {
        status: 200,
        body: contactPage({ values: {}, errors: {}, token: issueToken() })
      },
      {
        title: "Enquiries",
        description: "Write to Atelier Ronde about a site, a brief or a room that has never worked.",
        path: "/contact"
      }
    );
    return;
  }
  if (pathname === "/contact/thank-you" && req.method === "GET") {
    const reference = (url.searchParams.get("ref") ?? "").slice(0, 40);
    if (!/^RND-\d{8}-[0-9A-F]{4}$/.test(reference)) {
      renderPage(res, { status: 400, body: notFoundPage() }, {
        title: "Enquiry not found",
        description: "That reference is not valid.",
        path: "/contact/thank-you",
        noindex: true
      });
      return;
    }
    renderPage(res, { status: 200, body: thankYouPage(reference) }, {
      title: "Thank you",
      description: "Your enquiry is with the studio.",
      path: "/contact/thank-you",
      noindex: true
    });
    return;
  }
  if (pathname === "/contact" && req.method === "POST") {
    const ip = clientIp(req);
    const limit = attemptLimiter.check(ip);
    if (!limit.allowed) {
      renderPage(
        res,
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
          body: contactPage({
            values: {},
            errors: {
              form: `Too many enquiries from this connection. Please try again in ${Math.ceil(
                limit.retryAfterSeconds / 60
              )} minutes.`
            },
            token: issueToken()
          })
        },
        { title: "Too many enquiries", description: "Please wait before trying again.", path: "/contact", noindex: true }
      );
      return;
    }
    let fields;
    try {
      fields = toFieldMap(await readBody(req));
    } catch (error) {
      const message = error.message === "BODY_TOO_LARGE" ? "That message was too long to send. Please keep it under 2000 characters." : "The form could not be read. Please try again.";
      renderPage(
        res,
        {
          status: 400,
          body: contactPage({ values: {}, errors: { form: message }, token: issueToken() })
        },
        { title: "Enquiry not sent", description: "Please check the form.", path: "/contact", noindex: true }
      );
      return;
    }
    if ((fields.website ?? "").trim() !== "") {
      res.writeHead(303, { Location: `/contact/thank-you?ref=${makeFakeReference()}` });
      res.end();
      return;
    }
    if (!verifyToken(fields.token)) {
      renderPage(
        res,
        {
          status: 400,
          body: contactPage({
            values: safeEcho(fields),
            errors: {
              form: "This form has expired. Please send your enquiry again \u2014 the text below is kept."
            },
            token: issueToken()
          })
        },
        { title: "Form expired", description: "Please resend your enquiry.", path: "/contact", noindex: true }
      );
      return;
    }
    const result = validateEnquiry(fields);
    if (!result.ok || !result.data) {
      renderPage(
        res,
        {
          status: 400,
          body: contactPage({
            values: safeEcho(fields),
            errors: result.errors,
            token: issueToken()
          })
        },
        { title: "Please check the form", description: "Some details need attention.", path: "/contact", noindex: true }
      );
      return;
    }
    const submitLimit = submitLimiter.check(ip);
    if (!submitLimit.allowed) {
      renderPage(
        res,
        {
          status: 429,
          headers: { "Retry-After": String(submitLimit.retryAfterSeconds) },
          body: contactPage({
            values: safeEcho(fields),
            errors: {
              form: `The studio has received several enquiries from this connection. Please try again in ${Math.ceil(
                submitLimit.retryAfterSeconds / 60
              )} minutes, or email studio@atelier-ronde.example directly.`
            },
            token: issueToken()
          })
        },
        { title: "Enquiry not sent", description: "Please wait before sending again.", path: "/contact", noindex: true }
      );
      return;
    }
    const stored = await saveEnquiry(result.data, {
      userAgent: String(req.headers["user-agent"] ?? ""),
      ipHash: hashIp(ip)
    });
    console.log(`[enquiry] ${stored.reference} received (${result.data.projectType})`);
    res.writeHead(303, {
      Location: `/contact/thank-you?ref=${encodeURIComponent(stored.reference)}`,
      "Cache-Control": "no-store"
    });
    res.end();
    return;
  }
  renderPage(res, { status: 404, body: notFoundPage() }, {
    title: "Page not found",
    description: "That page does not exist.",
    path: pathname.slice(0, 120),
    noindex: true
  });
}
function makeFakeReference() {
  const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "");
  return `RND-${stamp}-${(0, import_node_crypto3.randomBytes)(2).toString("hex").toUpperCase()}`;
}
function createApp() {
  return (0, import_node_http.createServer)((req, res) => {
    handle(req, res).catch((error) => {
      console.error("[error]", error);
      try {
        const nonce = res.getHeader("x-nonce");
        const page = layout({
          meta: { title: "Server error", description: "Something went wrong.", path: "/", noindex: true },
          nonce,
          body: serverErrorPage()
        });
        res.writeHead(500, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(page.value);
      } catch {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Internal server error");
      }
    });
  });
}
function isEntryPoint() {
  if (!process.argv[1]) return false;
  try {
    return import_meta.url === (0, import_node_url.pathToFileURL)(process.argv[1]).href;
  } catch {
    return false;
  }
}
if (isEntryPoint()) {
  const server = createApp();
  server.listen(PORT, HOST, () => {
    console.log(`Atelier Ronde running at http://${HOST}:${PORT}`);
  });
  const shutdown = () => {
    console.log("\nClosing\u2026");
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 3e3).unref();
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

// src/vercel.ts
function originalUrl(req) {
  const raw2 = req.url ?? "/";
  const parsed = new URL(raw2, "http://localhost");
  if (!parsed.pathname.startsWith("/api")) return raw2;
  const query = req.query ?? {};
  const captured = query.path;
  const segments = Array.isArray(captured) ? captured : captured ? [captured] : [];
  const pathname = segments.length ? `/${segments.join("/")}` : "/";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (key === "path") continue;
    if (Array.isArray(value)) value.forEach((item) => params.append(key, item));
    else if (value !== void 0) params.append(key, String(value));
  }
  const search = params.toString() || parsed.search.replace(/^\?/, "");
  return search ? `${pathname}?${search}` : pathname;
}
async function vercelHandler(req, res) {
  const target = originalUrl(req);
  if (target !== req.url) req.url = target;
  try {
    await handle(req, res);
  } catch (error) {
    console.error("[vercel-handler] unhandled", error);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    }
    res.end("Internal server error");
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  originalUrl
});
module.exports = module.exports.default ?? module.exports;
