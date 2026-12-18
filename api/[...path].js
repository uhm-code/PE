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
var PROJECT_BASE = [
  { slug: "casa-curva", year: 1979, typology: "residential", status: "completed", areaM2: 210, planSeed: 1187 },
  { slug: "paviljoen-rond", year: 1986, typology: "cultural", status: "completed", areaM2: 340, planSeed: 4021 },
  { slug: "teahouse-of-nine-arcs", year: 1993, typology: "cultural", status: "completed", areaM2: 62, planSeed: 7733 },
  { slug: "cupula-library", year: 2001, typology: "civic", status: "completed", areaM2: 1850, planSeed: 2560 },
  { slug: "the-clay-ring", year: 2009, typology: "hospitality", status: "completed", areaM2: 920, planSeed: 9184 },
  { slug: "rotunda-bathhouse", year: 2016, typology: "civic", status: "completed", areaM2: 1240, planSeed: 6312 },
  { slug: "silo-sonata", year: 2021, typology: "reuse", status: "completed", areaM2: 2600, planSeed: 3477 },
  { slug: "sunroom-for-two", year: 2024, typology: "residential", status: "inProgress", areaM2: 34, planSeed: 8815 }
];
var JOURNAL_BASE = [
  { slug: "against-the-right-angle", date: "2025-11-04", readingMinutes: 5 },
  { slug: "nine-arcs-nine-depths", date: "2025-08-19", readingMinutes: 4 },
  { slug: "what-the-silo-kept", date: "2025-05-02", readingMinutes: 6 },
  { slug: "notes-on-a-round-house", date: "2024-02-27", readingMinutes: 7 }
];
var TYPOLOGY_KEYS = [
  "residential",
  "cultural",
  "civic",
  "hospitality",
  "reuse"
];
function projectsFor(content) {
  return PROJECT_BASE.map((base) => {
    const text = content.projects[base.slug];
    if (!text) throw new Error(`missing project text for ${base.slug}`);
    return { ...base, ...text };
  });
}
function journalFor(content) {
  return JOURNAL_BASE.map((base) => {
    const text = content.journal.find((entry) => entry.slug === base.slug);
    if (!text) throw new Error(`missing journal text for ${base.slug}`);
    return { ...base, ...text };
  });
}
function getProject(projects, slug) {
  return projects.find((project) => project.slug === slug);
}
function neighbours(projects, slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  const count = projects.length;
  return {
    prev: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count]
  };
}

// src/lib/query.ts
var SORT_KEYS = ["year-desc", "year-asc", "area-desc", "area-asc", "title-asc"];
var DEFAULT_FILTERS = { q: "", typology: "all", sort: "year-desc" };
function parseFilters(params, typologies) {
  const rawQ = (params.get("q") ?? "").trim().slice(0, 80);
  const rawType = params.get("type") ?? "all";
  const rawSort = params.get("sort") ?? "year-desc";
  const typology = typologies.includes(rawType) ? rawType : "all";
  const sort = SORT_KEYS.includes(rawSort) ? rawSort : "year-desc";
  return { q: rawQ, typology, sort };
}
function haystack(p) {
  return [p.title, p.subtitle, p.location, p.summary, p.client, ...p.materials, ...p.highlights].join(" ").toLowerCase();
}
function filterProjects(projects, filters = DEFAULT_FILTERS) {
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
var DATA_DIR = process.env.DATA_DIR ?? (IS_SERVERLESS ? (0, import_node_path.join)((0, import_node_os.tmpdir)(), "atmarati-architects") : (0, import_node_path.join)(process.cwd(), "data"));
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
    ipHash: meta.ipHash,
    locale: meta.locale ?? "fr"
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
  objectUtil2.mergeShapes = (first2, second) => {
    return {
      ...first2,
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
  static create(first2, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first2,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first2,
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
var PROJECT_TYPE_KEYS = [
  "house",
  "renovation",
  "reuse",
  "civic",
  "hospitality",
  "competition"
];
var BUDGET_KEYS = [
  "under100",
  "100to250",
  "250to750",
  "over750",
  "undefined"
];
var HONEYPOT_FIELD = "website";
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
function schemaFor(messages) {
  return external_exports.object({
    name: external_exports.string({ required_error: messages.name }).trim().min(2, messages.name).max(80, messages.nameLong),
    email: external_exports.string({ required_error: messages.emailMissing }).trim().max(160, messages.email).email(messages.email),
    organisation: external_exports.string().trim().max(120, messages.organisation).optional().default(""),
    projectType: external_exports.enum(PROJECT_TYPE_KEYS, {
      errorMap: () => ({ message: messages.projectType })
    }),
    budget: external_exports.enum(BUDGET_KEYS).optional(),
    message: external_exports.string({ required_error: messages.message }).trim().min(20, messages.message).max(2e3, messages.messageLong),
    consent: external_exports.literal("on", {
      errorMap: () => ({ message: messages.consent })
    })
  });
}
function validateEnquiry(fields, messages) {
  const parsed = schemaFor(messages).safeParse({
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

// src/i18n/locales.ts
var LOCALES = ["fr", "en", "es", "it"];
var DEFAULT_LOCALE = "fr";
var LOCALE_LABEL = {
  fr: "Fran\xE7ais",
  en: "English",
  es: "Espa\xF1ol",
  it: "Italiano"
};
var LOCALE_TAG = { fr: "fr", en: "en", es: "es", it: "it" };
var DATE_LOCALE = {
  fr: "fr-FR",
  en: "en-GB",
  es: "es-ES",
  it: "it-IT"
};
var ROUTES = {
  fr: {
    home: "/",
    projects: "/projets",
    projectBase: "/projets/",
    studio: "/agence",
    journal: "/journal",
    contact: "/contact",
    thankYou: "/contact/merci"
  },
  en: {
    home: "/en",
    projects: "/en/projects",
    projectBase: "/en/projects/",
    studio: "/en/studio",
    journal: "/en/journal",
    contact: "/en/contact",
    thankYou: "/en/contact/thank-you"
  },
  es: {
    home: "/es",
    projects: "/es/proyectos",
    projectBase: "/es/proyectos/",
    studio: "/es/estudio",
    journal: "/es/diario",
    contact: "/es/contacto",
    thankYou: "/es/contacto/gracias"
  },
  it: {
    home: "/it",
    projects: "/it/progetti",
    projectBase: "/it/progetti/",
    studio: "/it/studio",
    journal: "/it/diario",
    contact: "/it/contatti",
    thankYou: "/it/contatti/grazie"
  }
};
var SLUG = /^[a-z0-9-]{1,60}$/;
function matchRoute(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  for (const locale of LOCALES) {
    const routes = ROUTES[locale];
    if (path === routes.home) return { locale, page: "home", path };
    if (path === routes.projects) return { locale, page: "projects", path };
    if (path === routes.studio) return { locale, page: "studio", path };
    if (path === routes.journal) return { locale, page: "journal", path };
    if (path === routes.contact) return { locale, page: "contact", path };
    if (path === routes.thankYou) return { locale, page: "thankYou", path };
    if (path.startsWith(routes.projectBase)) {
      const slug = path.slice(routes.projectBase.length);
      if (SLUG.test(slug)) return { locale, page: "project", slug, path };
    }
  }
  return null;
}
function pathFor(locale, page, slug) {
  const routes = ROUTES[locale];
  if (page === "project") return `${routes.projectBase}${slug ?? ""}`;
  return routes[page];
}
function alternatePaths(match) {
  const out = {};
  for (const locale of LOCALES) {
    out[locale] = pathFor(locale, match.page, match.slug);
  }
  return out;
}
var LEGACY_REDIRECTS = {
  "/projects": "/projets",
  "/studio": "/agence",
  "/contact/thank-you": "/contact/merci",
  "/en/projects/": "/en/projects"
};

// src/i18n/fr.ts
var fr = {
  site: {
    name: "Atmarati Architects",
    tagline: "Pierre Elouard \xB7 architecte",
    email: "contact@atmarati.example",
    phone: "+91 413 000 0000",
    phoneHref: "+914130000000"
  },
  a11y: {
    skip: "Aller au contenu",
    mainNav: "Navigation principale",
    langNav: "Langue",
    brandHome: "Atmarati Architects \u2014 accueil",
    themeToDark: "Passer au th\xE8me sombre",
    themeToLight: "Passer au th\xE8me clair",
    breadcrumb: "Fil d\u2019Ariane",
    moreProjects: "Autres projets",
    filterGroup: "Filtrer par type de b\xE2timent",
    filterForm: "Filtrer les projets",
    currentLanguage: "Langue actuelle"
  },
  nav: { work: "Projets", studio: "Agence", journal: "Journal", contact: "Contact" },
  footer: {
    note: "L\u2019agence de Pierre Elouard, \xE0 Auroville depuis 1972 : des b\xE2timents de terre, de chaux et de bois, dessin\xE9s en courbes pour le climat du Tamil Nadu.",
    studioHeading: "Atelier",
    workLink: "Projets",
    aboutLink: "L\u2019agence",
    journalLink: "Journal",
    enquiries: "Demandes",
    contactHeading: "Contact",
    address: "Atmarati Architects, Auroville 605101, Tamil Nadu, Inde",
    legal: (year) => `\xA9 ${year} Atmarati Architects. Site de d\xE9monstration \u2014 les projets, clients et distinctions pr\xE9sent\xE9s sont fictifs.`,
    backToTop: "Retour en haut"
  },
  home: {
    eyebrow: "Auroville, Inde \xB7 depuis 1972",
    titleBefore: "Cinquante ans de b\xE2timents qui ",
    titleEm: "s\u2019incurvent",
    titleAfter: " sous le soleil du Tamil Nadu.",
    lede: "Pierre Elouard est arriv\xE9 \xE0 Auroville en 1972 et n\u2019en est pas reparti. Il dessine depuis des pi\xE8ces en cercles, en arcs et en murs continus \u2014 non que l\u2019angle droit soit fautif, mais parce qu\u2019une courbe tient mieux l\u2019ombre, la mousson et la conversation qu\u2019un carr\xE9.",
    ctaWork: "Voir les projets",
    ctaContact: "Engager la conversation",
    stats: {
      built: "Livr\xE9s",
      builtValue: (n) => `${n} projets`,
      boards: "Sur la table \xE0 dessin",
      boardsValue: (n) => `${n} en cours`,
      sites: "Lieux",
      drawn: "Dessin\xE9s",
      drawnValue: (total) => `${total} m\xB2`
    },
    selected: {
      eyebrow: "S\xE9lection",
      title: "Trois pi\xE8ces qui valent le d\xE9tour",
      lede: "Chaque projet ci-dessous part de la m\xEAme question : quelle forme ce terrain, cette lumi\xE8re et ces gens r\xE9clament-ils vraiment ?",
      all: (n) => `Les ${n} projets`
    },
    approach: {
      eyebrow: "D\xE9marche",
      title: "Trois habitudes de l\u2019atelier",
      principles: [
        {
          title: "Le terrain dessine d\u2019abord",
          body: "Nous commen\xE7ons par le banian, la pente, le vent de mousson, la fen\xEAtre du voisin. Le plan est une r\xE9ponse, pas un gabarit \u2014 c\u2019est pourquoi deux de nos b\xE2timents ne partagent jamais la m\xEAme silhouette."
        },
        {
          title: "Une courbe doit gagner sa place",
          body: "Une courbe qui n\u2019explique rien est un carr\xE9 mieux \xE9lev\xE9. Chaque arc de notre travail se rattache \xE0 l\u2019ombre, au mouvement de l\u2019air, \xE0 l\u2019acoustique ou \xE0 la structure \u2014 et nous dessinons volontiers un mur droit quand c\u2019est la r\xE9ponse honn\xEAte."
        },
        {
          title: "B\xE2tir avec ce qui est d\xE9j\xE0 l\xE0",
          body: "La terre rouge du terrassement, la chaux du Tamil Nadu, la brique de l\u2019aile d\xE9molie, les madriers d\u2019un hangar qu\u2019on ne d\xE9monte pas. R\xE9employer n\u2019est pas une contrainte que l\u2019on tol\xE8re ; c\u2019est presque toujours la meilleure id\xE9e du b\xE2timent."
        }
      ]
    },
    quote: "Une pi\xE8ce ronde est g\xE9n\xE9reuse avec un lit, une natte, une chaise et quelqu\u2019un qui lit \xE0 l\u2019ombre \u2014 c\u2019est-\xE0-dire l\u2019essentiel de ce \xE0 quoi sert une maison sous ce climat.",
    quoteFooter: "Pierre Elouard, extrait du journal",
    journal: {
      eyebrow: "Journal",
      title: "Notes depuis la table \xE0 dessin",
      readMinutes: (n) => `${n} min de lecture`,
      readAll: "Lire le journal"
    },
    cta: {
      title: "Un terrain avec un angle ingrat ?",
      lede: "C\u2019est souvent l\xE0 que se trouve la meilleure pi\xE8ce. Parlez-nous-en \u2014 nous r\xE9pondons \xE0 chaque demande sous huit jours.",
      button: "\xC9crire \xE0 l\u2019atelier"
    },
    planLabel: (title) => `Plan g\xE9n\xE9r\xE9 de ${title}`
  },
  projects: {
    eyebrow: "Projets",
    title: "Chaque b\xE2timent, et la forme qu\u2019il a d\xE9fendue",
    lede: (total) => `${total} projets, de 1979 \xE0 aujourd\u2019hui, tous dans le Tamil Nadu et \xE0 Auroville. Filtrez par type de b\xE2timent, ou cherchez un lieu, un mat\xE9riau, un mot qui vous intrigue.`,
    searchLabel: "Rechercher un projet",
    searchPlaceholder: "Auroville, terre, cour\u2026",
    searchButton: "Rechercher",
    sortLabel: "Trier par",
    apply: "Appliquer",
    allTypes: "Tous les types",
    showingPrefix: "Affichage de ",
    showingMiddle: (total) => ` sur ${total} projets`,
    showingFor: (q) => ` pour \xAB ${q} \xBB`,
    showingIn: (type) => ` en ${type}`,
    noneFor: (q) => `Aucun projet ne correspond \xE0 \xAB ${q} \xBB.`,
    noneFilters: "Aucun projet ne correspond \xE0 ces filtres.",
    emptyTitle: "Rien ne s\u2019est encore courb\xE9 ainsi.",
    emptyBody: "\xC9largissez la recherche, ou effacez les filtres pour tout parcourir.",
    clearFilters: "Effacer les filtres",
    cardLabel: (title) => `Plan de ${title}`,
    disclaimer: "Les projets pr\xE9sent\xE9s sur ce site sont des contenus de d\xE9monstration. L\u2019\u0153uvre r\xE9elle de Pierre Elouard comprend notamment Recueillement, Courage, l\u2019auditorium de l\u2019Alliance fran\xE7aise et des b\xE2timents scolaires."
  },
  project: {
    facts: {
      client: "Ma\xEEtre d\u2019ouvrage",
      location: "Lieu",
      year: "Ann\xE9e",
      status: "Statut",
      area: "Surface",
      materials: "Mat\xE9riaux",
      awards: "Distinctions"
    },
    asideTitle: "Ce que les plans devaient r\xE9soudre",
    previous: "Pr\xE9c\xE9dent",
    next: "Suivant",
    moreEyebrow: "Dans la m\xEAme veine",
    moreTitle: (type) => `Autres projets \u2014 ${type.toLowerCase()}`,
    caption: (title, year) => `Plan g\xE9n\xE9r\xE9 \u2014 ${title}, ${year}. Hors \xE9chelle.`,
    planLabel: (title) => `Plan de ${title}`,
    disclaimer: "Contenu de d\xE9monstration : ce projet est fictif. L\u2019\u0153uvre r\xE9elle de Pierre Elouard comprend notamment Recueillement, Courage, l\u2019auditorium de l\u2019Alliance fran\xE7aise et des b\xE2timents scolaires."
  },
  studio: {
    eyebrow: "Agence",
    title: "Pierre Elouard",
    lede: "Architecte et b\xE2tisseur autodidacte \xB7 Auroville, Inde",
    portraitCaption: "Pierre Elouard \xB7 Auroville",
    bioHeading: "Pierre Elouard",
    bio: [
      "Depuis plus de cinquante ans, Pierre Elouard contribue \xE0 donner forme \xE0 Auroville, la cit\xE9 internationale exp\xE9rimentale du Tamil Nadu consacr\xE9e \xE0 l\u2019unit\xE9 humaine.",
      "Venu de France dans les premi\xE8res ann\xE9es d\u2019Auroville, il d\xE9couvre un plateau aride et \xE9rod\xE9. Sans formation d\u2019architecte, il apprend comme Auroville elle-m\xEAme se construit : en faisant. Dans les ann\xE9es 1970, sur les premiers chantiers, il b\xE2tit les premi\xE8res maisons d\u2019Auromod\xE8le sous la direction de Roger Anger, l\u2019architecte en chef d\u2019Auroville. Avec Cristo et d\u2019autres, il fonde l\u2019un des premiers services de construction de la communaut\xE9, qui r\xE9alise des maisons, des \xE9coles et des ateliers. Chaque projet lui apprend quelque chose de nouveau. \xC0 la fin des ann\xE9es 1980, il est devenu le principal constructeur d\u2019Auroville : il dirige une \xE9quipe de 250 artisans et a r\xE9alis\xE9 presque tous les grands b\xE2timents de la cit\xE9. Il passe ensuite de la construction \xE0 la conception.",
      "Ayant appris de ses mains, Pierre a toujours pens\xE9 qu\u2019un bon b\xE2timent commence par une relation consciente avec la mati\xE8re. Il a pass\xE9 des d\xE9cennies \xE0 transmettre ce savoir. Il a form\xE9 des ma\xE7ons, des charpentiers et des \xE9lectriciens de la r\xE9gion, et il a plaid\xE9 pour la cr\xE9ation d\u2019une \xE9cole technique \xE0 Auroville. Beaucoup de jeunes architectes ont appris leur m\xE9tier sur ses chantiers, comme lui avait appris le sien.",
      "Son \u0153uvre couvre Auroville et Pondich\xE9ry. On y trouve des maisons particuli\xE8res comme Recueillement, des logements communautaires comme Courage, l\u2019auditorium de l\u2019Alliance fran\xE7aise dans le parc de la Maison Bellocq et des b\xE2timents scolaires pour les enfants de la r\xE9gion. Avec son agence, Atmarati Architects, il continue de concevoir des b\xE2timents adapt\xE9s au climat de l\u2019Inde du Sud, qui mettent en valeur le savoir-faire local et l\u2019esprit des lieux.",
      "Apr\xE8s un demi-si\xE8cle, la vie de Pierre se confond avec l\u2019histoire b\xE2tie d\u2019Auroville. Peu de gens ont autant fait pour transformer une vision sur papier en une ville o\xF9 l\u2019on vit vraiment."
    ],
    signoff: "Atmarati Architects \xB7 Auroville",
    historyEyebrow: "Parcours",
    historyTitle: "Cinquante ans de chantiers",
    timeline: [
      { year: "ann\xE9es 1970", text: "Premi\xE8res maisons d\u2019Auromod\xE8le, sous la direction de Roger Anger, architecte en chef d\u2019Auroville." },
      { year: "ann\xE9es 1970", text: "Fonde avec Cristo et d\u2019autres l\u2019un des premiers services de construction de la communaut\xE9 : maisons, \xE9coles, ateliers." },
      { year: "fin des ann\xE9es 1980", text: "Principal constructeur d\u2019Auroville : 250 artisans, et presque tous les grands b\xE2timents de la cit\xE9." },
      { year: "ann\xE9es 1990", text: "Passe de la construction \xE0 la conception ; forme ma\xE7ons, charpentiers et \xE9lectriciens de la r\xE9gion." },
      { year: "aujourd\u2019hui", text: "Avec Atmarati Architects, con\xE7oit des b\xE2timents adapt\xE9s au climat de l\u2019Inde du Sud, attentifs au savoir-faire local." }
    ],
    transmissionEyebrow: "Transmission",
    transmissionTitle: "Ce qui se transmet",
    transmission: [
      "Il a form\xE9 des ma\xE7ons, des charpentiers et des \xE9lectriciens de la r\xE9gion.",
      "Il a plaid\xE9 pour la cr\xE9ation d\u2019une \xE9cole technique \xE0 Auroville.",
      "Beaucoup de jeunes architectes ont appris leur m\xE9tier sur ses chantiers."
    ],
    workWith: "Travailler avec l\u2019agence",
    statsEyebrow: "L\u2019agence en chiffres",
    statsTitle: "Ce que l\u2019on peut affirmer",
    stats: [
      { label: "Ann\xE9es \xE0 Auroville", value: "53" },
      { label: "Artisans au plus fort", value: "250" },
      { label: "Villes", value: "Auroville et Pondich\xE9ry" },
      { label: "Agence", value: "Atmarati Architects" }
    ],
    fineprint: "Chiffres issus du parcours de Pierre Elouard \xE0 Auroville ; aucune estimation.",
    portraitLabel: "Dessin circulaire abstrait utilis\xE9 comme portrait de l\u2019agence"
  },
  journal: {
    eyebrow: "Journal",
    title: "Notes depuis la table \xE0 dessin",
    lede: "Courts essais sur les courbes, la mousson et les arguments qu\u2019un b\xE2timent avance pour lui-m\xEAme.",
    readMinutes: (n) => `${n} min de lecture`,
    ctaTitle: "Vous pr\xE9f\xE9rez en parler ?",
    ctaLede: "Nous r\xE9pondons aux lettres, et nous y r\xE9pondons s\xE9rieusement.",
    ctaButton: "\xC9crire \xE0 l\u2019atelier"
  },
  contact: {
    eyebrow: "Demandes",
    title: "Parlez-nous du terrain",
    lede: "Plus vous \xEAtes pr\xE9cis \u2014 une pente, un arbre, une pi\xE8ce qui n\u2019a jamais fonctionn\xE9 \u2014 mieux nous pourrons r\xE9pondre. Nous r\xE9pondons \xE0 chaque demande sous huit jours, y compris celles que nous ne pouvons pas prendre.",
    fields: {
      name: "Nom",
      email: "Courriel",
      organisation: "Organisation",
      projectType: "Type de projet",
      budget: "Budget",
      message: "\xC0 propos du projet",
      consent: "Autorisation de r\xE9ponse"
    },
    optional: "(facultatif)",
    chooseOne: "Choisir\u2026",
    budgetUndefined: "Je pr\xE9f\xE8re ne pas le dire pour l\u2019instant",
    consentLabel: "J\u2019accepte qu\u2019Atmarati Architects me r\xE9ponde par courriel au sujet de cette demande.",
    messageCount: (n) => `${n} / 2000 caract\xE8res`,
    submit: "Envoyer la demande",
    fineprint: "Nous conservons votre demande pour y r\xE9pondre, rien d\u2019autre. Pas de lettre d\u2019information, pas de pistage.",
    asideDirect: "Ou \xE9crire directement",
    asideHours: "Horaires de l\u2019atelier",
    asideHoursText: "Du lundi au jeudi, 9 h \u2013 18 h (IST). Visites sur rendez-vous ; l\u2019\xE9tag\xE8re \xE0 maquettes vaut le d\xE9placement.",
    asideNext: "La suite",
    steps: [
      "Nous lisons et r\xE9pondons sous huit jours.",
      "Si cela nous convient : un appel et une visite du terrain, sans honoraires.",
      "Sinon, nous le disons et indiquons quelqu\u2019un de mieux plac\xE9."
    ],
    errorSummaryForm: "Votre demande n\u2019a pas \xE9t\xE9 envoy\xE9e",
    errorSummaryFields: (n) => `Veuillez v\xE9rifier ${n} champ${n > 1 ? "s" : ""}`,
    thankYouTitle: "Merci \u2014 votre demande nous est parvenue",
    thankYouLede: (reference) => `R\xE9f\xE9rence ${reference}. Nous r\xE9pondons \xE0 chaque demande sous huit jours, souvent moins. Pour ajouter une pr\xE9cision, r\xE9pondez au courriel de confirmation ou citez la r\xE9f\xE9rence ci-dessus.`,
    thankYouCta: "Voir les projets en attendant",
    thankYouBack: "Retour \xE0 l\u2019atelier",
    projectTypes: {
      house: "Maison individuelle",
      renovation: "R\xE9novation",
      reuse: "R\xE9affectation",
      civic: "\xC9quipement public ou culturel",
      hospitality: "H\xF4tellerie",
      competition: "Concours ou recherche"
    },
    budgets: {
      under100: "Moins de 100 k\u20AC",
      "100to250": "100 k\u20AC \u2013 250 k\u20AC",
      "250to750": "250 k\u20AC \u2013 750 k\u20AC",
      over750: "750 k\u20AC et plus",
      undefined: "Pas encore d\xE9fini"
    },
    honeypotLabel: "Laissez ce champ vide"
  },
  form: {
    errors: {
      name: "Indiquez votre nom \u2014 au moins 2 caract\xE8res.",
      nameLong: "Ce nom d\xE9passe 80 caract\xE8res.",
      email: "Cette adresse ne semble pas valide.",
      emailMissing: "Indiquez une adresse de courriel.",
      organisation: "Gardez le nom de l\u2019organisation sous 120 caract\xE8res.",
      projectType: "Choisissez le type de projet.",
      message: "Encore quelques mots, s\u2019il vous pla\xEEt \u2014 au moins 20 caract\xE8res.",
      messageLong: "Gardez le message sous 2000 caract\xE8res.",
      consent: "Merci de confirmer que nous pouvons vous r\xE9pondre.",
      expired: "Ce formulaire a expir\xE9. Renvoyez votre demande \u2014 le texte ci-dessous est conserv\xE9.",
      tooMany: (minutes) => `Trop de demandes depuis cette connexion. R\xE9essayez dans ${minutes} minutes.`,
      rateLimited: (minutes) => `L\u2019atelier a re\xE7u plusieurs demandes depuis cette connexion. R\xE9essayez dans ${minutes} minutes, ou \xE9crivez \xE0 contact@atmarati.example.`,
      bodyTooLarge: "Ce message \xE9tait trop long. Restez sous 2000 caract\xE8res.",
      badBody: "Le formulaire n\u2019a pas pu \xEAtre lu. Merci de r\xE9essayer."
    }
  },
  errors: {
    notFoundTitle: "Cette page n\u2019a pas de plan",
    notFoundLede: "L\u2019adresse demand\xE9e ne fait pas partie du b\xE2timent. Elle a peut-\xEAtre \xE9t\xE9 renomm\xE9e, ou le dessin n\u2019a jamais exist\xE9.",
    notFoundCta: "Parcourir les projets",
    serverTitle: "Quelque chose a \xE9chou\xE9 de notre c\xF4t\xE9",
    serverLede: "La page n\u2019a pas pu \xEAtre dessin\xE9e \xE0 l\u2019instant. Rien n\u2019est perdu si vous envoyiez une demande \u2014 r\xE9essayez, ou \xE9crivez \xE0 contact@atmarati.example.",
    serverCta: "Retour \xE0 l\u2019atelier",
    serverSecondary: "Nous \xE9crire plut\xF4t",
    backHome: "Retour \xE0 l\u2019atelier"
  },
  typologies: {
    residential: "R\xE9sidentiel",
    cultural: "Culturel",
    civic: "\xC9quipement public",
    hospitality: "H\xF4tellerie",
    reuse: "R\xE9affectation"
  },
  statuses: {
    completed: "Livr\xE9",
    inProgress: "En chantier"
  },
  sorts: {
    "year-desc": "Plus r\xE9cents",
    "year-asc": "Plus anciens",
    "area-desc": "Plus grands",
    "area-asc": "Plus petits",
    "title-asc": "A \u2192 Z"
  },
  meta: {
    home: {
      title: "Atmarati Architects",
      description: "Pierre Elouard, architecte \xE0 Auroville depuis 1972 : des b\xE2timents de terre et de chaux, dessin\xE9s en cercles, en arcs et en murs continus."
    },
    projects: {
      title: "Projets",
      description: "Une s\xE9lection de projets d\u2019Atmarati Architects, \xE0 Auroville et dans le Tamil Nadu."
    },
    project: (title, summary) => ({ title, description: summary }),
    studio: {
      title: "Agence",
      description: "Pierre Elouard, architecte et b\xE2tisseur autodidacte \xE0 Auroville depuis plus de cinquante ans."
    },
    journal: {
      title: "Journal",
      description: "Courts essais sur les courbes, la mousson et les arguments qu\u2019un b\xE2timent avance pour lui-m\xEAme."
    },
    contact: {
      title: "Demandes",
      description: "\xC9crire \xE0 Atmarati Architects \xE0 propos d\u2019un terrain, d\u2019un programme ou d\u2019une pi\xE8ce qui n\u2019a jamais fonctionn\xE9."
    },
    thankYou: { title: "Merci", description: "Votre demande est arriv\xE9e \xE0 l\u2019atelier." },
    notFound: { title: "Page introuvable", description: "Cette page n\u2019existe pas." },
    serverError: { title: "Erreur serveur", description: "Quelque chose a \xE9chou\xE9." },
    expired: { title: "Formulaire expir\xE9", description: "Merci de renvoyer votre demande." },
    invalid: {
      title: "V\xE9rifiez le formulaire",
      description: "Quelques d\xE9tails demandent votre attention."
    },
    notSent: { title: "Demande non envoy\xE9e", description: "V\xE9rifiez le formulaire." },
    tooMany: {
      title: "Trop de demandes",
      description: "Merci de patienter avant de r\xE9essayer."
    }
  }
};

// src/i18n/fr-content.ts
var frContent = {
  projects: {
    "casa-curva": {
      title: "Casa Curva",
      subtitle: "Une maison qui tient son jardin comme une main en creux",
      location: "Auroville, Tamil Nadu",
      client: "Priv\xE9",
      materials: ["Terre crue", "Enduit de chaux", "Teck r\xE9cup\xE9r\xE9"],
      summary: "Une maison de plain-pied dessin\xE9e d\u2019un seul trait courbe autour d\u2019un banian, pour que chaque pi\xE8ce s\u2019ouvre deux fois : \xE0 l\u2019ombre et au soleil.",
      story: [
        "Le programme \xE9tait banal \u2014 une maison pour deux personnes et beaucoup de livres \u2014 mais le terrain demandait autre chose. Il descendait vers l\u2019ouest, avec un vieux banian au centre : un plan rectangulaire aurait signifi\xE9 abattre l\u2019arbre ou construire un couloir \xE0 c\xF4t\xE9. La maison est donc devenue un croissant, et l\u2019arbre le milieu du plan.",
        "Les murs sont en terre crue issue du terrassement, m\xEAl\xE9e d\u2019un peu de chaux et laiss\xE9e non scell\xE9e, si bien que les pi\xE8ces changent l\xE9g\xE8rement de couleur avec la mousson. Rien dans la maison ne se rencontre \xE0 angle droit, sauf les biblioth\xE8ques, que les clients ont exig\xE9es et qui, \xE0 l\u2019usage, opposent une belle obstination \xE0 toute cette courbure."
      ],
      highlights: [
        "Un seul mur continu de terre crue, 41 m, coul\xE9 en neuf lev\xE9es",
        "Chaque pi\xE8ce s\u2019ouvre sur la cour et sur un jardin ext\xE9rieur",
        "Aucun couloir : la circulation est la partie la plus large de la courbe"
      ],
      awards: ["Prix r\xE9gional de la construction en terre, 1981"]
    },
    "paviljoen-rond": {
      title: "Pavillon Rond",
      subtitle: "Une salle de lecture o\xF9 il n\u2019y a aucun angle o\xF9 s\u2019asseoir",
      location: "Auroville, zone internationale",
      client: "Biblioth\xE8que de quartier d\u2019Auroville",
      materials: ["Casuarina", "Verre coul\xE9", "Fibre de coco"],
      summary: "Une salle de lecture publique circulaire, construite comme un anneau de nervures de casuarina avec un \u0153il vitr\xE9 en son centre.",
      story: [
        "Le pavillon est un anneau de 22 m de diam\xE8tre, ouvert de 6 m au sommet. Par temps couvert, la lumi\xE8re arrive comme un cylindre doux ; en saison s\xE8che, elle traverse le sol comme une horloge lente. Les nervures ont \xE9t\xE9 taill\xE9es dans des casuarinas abattus dans la ceinture verte et assembl\xE9es en onze jours, sans grue.",
        "Les assises suivent le mur en un long banc continu. Il n\u2019y a pas d\u2019endroit \xE9vident pour s\u2019isoler, et c\u2019\xE9tait voulu : les biblioth\xE9caires voulaient une salle o\xF9 lire en public soit convivial plut\xF4t qu\u2019expos\xE9."
      ],
      highlights: [
        "38 nervures de bois, toutes de longueur diff\xE9rente, issues d\u2019arbres abattus sur place",
        "Acoustique r\xE9gl\xE9e par un plafond de fibre de coco qui absorbe le m\xE9dium",
        "Se d\xE9monte en six charrettes \u2014 la parcelle n\u2019est pr\xEAt\xE9e que vingt ans"
      ],
      awards: ["Prix indien du bois d\u2019\u0153uvre, 1988 \u2014 mention"]
    },
    "teahouse-of-nine-arcs": {
      title: "Pavillon de th\xE9 des neuf arcs",
      subtitle: "Neuf ouvertures, une pi\xE8ce, quatre saisons",
      location: "Kodaikanal, Tamil Nadu",
      client: "\xC9cole de th\xE9 priv\xE9e",
      materials: ["Bambou", "Papier fait main", "Galet de rivi\xE8re"],
      summary: "Une salle de th\xE9 dont les murs sont neuf arcs peu profonds, chacun cadrant une partie diff\xE9rente du jardin et se fermant d\u2019un panneau de papier.",
      story: [
        "Neuf arcs, neuf vues. La pi\xE8ce est assez petite pour que les arcs se lisent comme une seule enceinte festonn\xE9e plut\xF4t que comme neuf fen\xEAtres ; mais chacun est pos\xE9 \xE0 une profondeur diff\xE9rente, et le jardin arrive en neuf nuances de vert l\xE9g\xE8rement distinctes.",
        "Le sol est une dalle unique de pierre de rivi\xE8re, us\xE9e l\xE0 o\xF9 l\u2019on marche. Nous avons pass\xE9 une saison \xE0 d\xE9cider la hauteur de l\u2019appui \u2014 42 cm \u2014 parce que c\u2019est la hauteur \xE0 laquelle un invit\xE9 assis voit la mousse mais pas la cl\xF4ture."
      ],
      highlights: [
        "Neuf arcs \xE0 neuf profondeurs, de 12 \xE0 40 cm",
        "Les panneaux de papier ferment la pi\xE8ce sans l\u2019\xE9touffer",
        "Construite par trois charpentiers en un hiver de colline"
      ],
      awards: ["Prix du savoir-faire en architecture, Chennai, 1995"]
    },
    "cupula-library": {
      title: "Biblioth\xE8que C\xFApula",
      subtitle: "Une salle civique avec un d\xF4me qui s\u2019entend",
      location: "Puducherry",
      client: "Municipalit\xE9 de Puducherry",
      materials: ["B\xE9ton de chaux", "Terracotta", "Teck"],
      summary: "Une biblioth\xE8que de quartier organis\xE9e autour d\u2019un d\xF4me peu profond, avec des terrasses de lecture qui montent en spirale sur sa face int\xE9rieure.",
      story: [
        "Le d\xF4me fait 31 m de diam\xE8tre pour 4 m de profondeur seulement \u2014 assez plat pour se lire comme un plafond soulev\xE9 plut\xF4t qu\u2019un monument. Sa face int\xE9rieure porte un habillage acoustique en b\xE9ton de chaux, press\xE9 d\u2019un motif repris des tuiles du b\xE2timent voisin, plus vieux de deux si\xE8cles.",
        "Les terrasses montent \xE0 l\u2019int\xE9rieur du d\xF4me en une seule spirale. On entend tourner une page trois terrasses au-dessus de soi ; les biblioth\xE9caires nous avaient pr\xE9venus, puis, au bout d\u2019un mois, nous ont demand\xE9 de ne rien changer."
      ],
      highlights: [
        "D\xF4me de 31 m en b\xE9ton de chaux, coul\xE9 sur un cintre de terre",
        "Les terrasses montent en 3,5 tours jusqu\u2019au lanterneau",
        "Rafra\xEEchissement passif : le d\xF4me aspire l\u2019air par des conduits enterr\xE9s"
      ],
      awards: ["Prix d\u2019architecture civique de l\u2019Inde du Sud, 2003"]
    },
    "the-clay-ring": {
      title: "L\u2019Anneau de terre",
      subtitle: "Douze chambres autour d\u2019une cour d\u2019eau",
      location: "Auroville, ceinture verte",
      client: "Maison d\u2019h\xF4tes priv\xE9e",
      materials: ["Terre crue", "Chaux", "Pierre de taille"],
      summary: "Une petite maison d\u2019h\xF4tes construite en anneau : douze chambres courbes autour d\u2019une cour d\u2019eau peu profonde, rafra\xEEchie par l\u2019\xE9vaporation et l\u2019ombre.",
      story: [
        "Douze chambres, aucun couloir, aucune porte qui se fait face. Chaque chambre est un segment d\u2019anneau et chacune a une forme l\xE9g\xE8rement diff\xE9rente, car un anneau divis\xE9 en douze parties \xE9gales produit malgr\xE9 tout douze pi\xE8ces in\xE9gales \u2014 un fait que nous avons choisi de savourer plut\xF4t que de corriger.",
        "La cour retient vingt centim\xE8tres d\u2019eau. D\u2019avril \xE0 octobre, elle abaisse la temp\xE9rature des chambres de quatre degr\xE9s sans le moindre \xE9l\xE9ment m\xE9canique. En saison s\xE8che, elle est vid\xE9e et devient l\u2019endroit le plus silencieux du b\xE2timent."
      ],
      highlights: [
        "Douze chambres, douze plans diff\xE9rents, un seul anneau",
        "La cour \xE9vaporative rafra\xEEchit l\u2019anneau d\u2019environ 4 \xB0C en \xE9t\xE9",
        "Murs en terre crue de 60 cm, faits de la terre du terrain"
      ],
      awards: ["Prix indien du design h\xF4telier, 2011"]
    },
    "rotunda-bathhouse": {
      title: "Bains Rotonde",
      subtitle: "Des bains publics construits \xE0 partir de trois cercles",
      location: "Mahabalipuram, Tamil Nadu",
      client: "Ville de Mahabalipuram",
      materials: ["Brique", "Pierre", "Fonte"],
      summary: "Trois rotondes imbriqu\xE9es \u2014 chaude, ti\xE8de, froide \u2014 qui r\xE9tablissent une tradition de bain public \xE0 c\xF4t\xE9 des anciens bassins du temple.",
      story: [
        "Trois cercles de tailles diff\xE9rentes, tangents l\u2019un \xE0 l\u2019autre, chacun avec sa temp\xE9rature et son caract\xE8re acoustique. La salle chaude est petite et bruyante d\u2019eau ; la froide est vaste et silencieuse ; la ti\xE8de, entre les deux, est celle o\xF9 l\u2019on parle.",
        "La brique vient d\u2019une aile d\xE9molie du march\xE9 voisin, nettoy\xE9e \xE0 la main et pos\xE9e dans le m\xEAme appareil. Environ un tiers du b\xE2timent est, mat\xE9riellement, un autre b\xE2timent."
      ],
      highlights: [
        "Trois rotondes tangentes de 9, 14 et 21 m",
        "31 % de la brique provient d\u2019une d\xE9molition voisine",
        "Tous les bassins sont de plain-pied et accessibles en fauteuil"
      ],
      awards: ["Prix du patrimoine vivant, 2018"]
    },
    "silo-sonata": {
      title: "Sonate des silos",
      subtitle: "Huit silos \xE0 grain, une salle de concert",
      location: "Auroville, zone industrielle",
      client: "Fondation culturelle d\u2019Auroville",
      materials: ["B\xE9ton arm\xE9", "Acier", "Bois r\xE9cup\xE9r\xE9"],
      summary: "Huit silos \xE0 grain d\xE9saffect\xE9s creus\xE9s en salle de concert de 900 places, qui conservent les cylindres comme la salle elle-m\xEAme.",
      story: [
        "Les huit cylindres ont \xE9t\xE9 vid\xE9s plut\xF4t que d\xE9molis. Leurs parois sont devenues les murs de la salle ; les vides entre eux, des foyers, des buvettes et des escaliers. Seuls deux \xE9l\xE9ments structurels neufs ont \xE9t\xE9 ajout\xE9s, tous deux circulaires.",
        "Le programme acoustique demandait une bo\xEEte \xE0 chaussures. Nous avons livr\xE9 huit cylindres et beaucoup d\u2019argumentation ; apr\xE8s la premi\xE8re r\xE9p\xE9tition, les musiciens ont demand\xE9 qu\u2019on laisse le b\xE9ton non peint. Il l\u2019est rest\xE9."
      ],
      highlights: [
        "8 cylindres conserv\xE9s ; 0 d\xE9moli",
        "Structure neuve limit\xE9e \xE0 deux noyaux circulaires",
        "Temps de r\xE9verb\xE9ration de 2,1 s, mesur\xE9, sans amplification"
      ],
      awards: ["Prix de la r\xE9affectation, 2022", "Prix de l\u2019acoustique des salles de concert, 2023"]
    },
    "sunroom-for-two": {
      title: "La Chambre du soleil",
      subtitle: "Une pi\xE8ce de 34 m\xB2 qui suit le soleil",
      location: "Auroville, Tamil Nadu",
      client: "Priv\xE9",
      materials: ["Bois lamell\xE9-coll\xE9", "Fibre de coco", "Enduit d\u2019argile"],
      summary: "Un atelier de jardin pour deux illustrateurs : une pi\xE8ce ronde, un bureau courbe et une fen\xEAtre qui suit l\u2019apr\xE8s-midi.",
      story: [
        "Une seule pi\xE8ce ronde au fond d\u2019un jardin, 6,6 m de diam\xE8tre, avec un bureau courbe qui longe le mur sur quatre m\xE8tres. La toiture est un c\xF4ne de lamell\xE9-coll\xE9 qui se soul\xE8ve de 30 cm en son centre \u2014 assez pour tirer l\u2019air chaud vers une couronne de petites ouvertures.",
        "Le chantier a commenc\xE9 en janvier et doit s\u2019achever avant la mousson. Les clients ont demand\xE9, raisonnablement, que le bureau soit termin\xE9 en premier."
      ],
      highlights: [
        "Une pi\xE8ce de 6,6 m de diam\xE8tre, sans angle",
        "Bureau courbe de 4 m en une seule pi\xE8ce lamell\xE9e-coll\xE9e",
        "Murs en fibre de coco enduite d\u2019argile, respirants et r\xE9parables"
      ],
      awards: []
    }
  },
  journal: [
    {
      slug: "against-the-right-angle",
      title: "Contre l\u2019angle droit",
      body: [
        "Un angle droit n\u2019est pas neutre. C\u2019est une d\xE9cision sur la fa\xE7on dont quelqu\u2019un va se d\xE9placer, sur l\u2019endroit o\xF9 il s\u2019arr\xEAtera, sur ce qu\u2019il pourra voir sans tourner la t\xEAte. Nous en construisons des millions, puis nous nous demandons pourquoi les b\xE2timents ressemblent \xE0 de la paperasse.",
        "Ici, la terre rouge et la mousson d\xE9cident beaucoup. Un mur droit re\xE7oit le soleil de midi en plein fouet ; un mur courbe le fait glisser. Ce n\u2019est pas une pr\xE9f\xE9rence esth\xE9tique, c\u2019est une question de temp\xE9rature \xE0 quatre heures de l\u2019apr\xE8s-midi.",
        "Ce contre quoi je suis, au fond, ce n\u2019est pas l\u2019angle, c\u2019est l\u2019\xE9vidence. L\u2019angle devrait avoir \xE0 se d\xE9fendre, comme une courbe."
      ]
    },
    {
      slug: "nine-arcs-nine-depths",
      title: "Neuf arcs, neuf profondeurs",
      body: [
        "Le pavillon de th\xE9 m\u2019a appris qu\u2019une forme r\xE9p\xE9t\xE9e n\u2019est int\xE9ressante que r\xE9p\xE9t\xE9e imparfaitement. Neuf arcs identiques auraient \xE9t\xE9 un diagramme. Neuf arcs \xE0 neuf profondeurs sont devenus une pi\xE8ce.",
        "Nous avons construit trois maquettes grandeur r\xE9elle \xE0 l\u2019atelier et nous nous sommes assis dans chacune un apr\xE8s-midi. Les \xE9carts allaient de 8 \xE0 30 cm. Tout le monde les distinguait imm\xE9diatement, et personne ne savait dire pourquoi. C\u2019est \xE0 cette \xE9chelle qu\u2019on habite vraiment un b\xE2timent."
      ]
    },
    {
      slug: "what-the-silo-kept",
      title: "Ce que le silo a gard\xE9",
      body: [
        "La r\xE9affectation se raconte d\u2019ordinaire comme une \xE9conomie. C\u2019est aussi une n\xE9gociation avec un b\xE2timent qui a des opinions. Les silos avaient des parois de 400 mm et aucune fen\xEAtre, et toutes nos premi\xE8res esquisses cherchaient \xE0 les adoucir.",
        "Les musiciens ont tranch\xE9. Ils sont entr\xE9s dans les cylindres vides, ont chant\xE9 un accord, et nous ont demand\xE9 de laisser le b\xE9ton tranquille. La salle finale est \xE0 71 % de mati\xE8re d\u2019origine en volume, et les parties que nous avons ajout\xE9es sont les choses les plus discr\xE8tes de la pi\xE8ce."
      ]
    },
    {
      slug: "notes-on-a-round-house",
      title: "Notes sur une maison ronde",
      body: [
        "Tout le monde vous pr\xE9vient au sujet des meubles. Oui, une pi\xE8ce ronde est ingrate pour un buffet. Mais une pi\xE8ce ronde est g\xE9n\xE9reuse avec un lit, une natte, une chaise et quelqu\u2019un qui lit \xE0 l\u2019ombre, c\u2019est-\xE0-dire l\u2019essentiel de ce \xE0 quoi sert une maison ici.",
        "La vraie difficult\xE9, c\u2019est la porte. Dans une courbe, il faut convaincre un chambranle d\u2019\xEAtre droit, ou \xE9paissir tout le mur pour le recevoir. \xC0 Casa Curva, nous avons \xE9paissi le mur et transform\xE9 les tableaux en bancs."
      ]
    }
  ]
};

// src/i18n/en.ts
var en = {
  site: {
    name: "Atmarati Architects",
    tagline: "Pierre Elouard \xB7 architect",
    email: "contact@atmarati.example",
    phone: "+91 413 000 0000",
    phoneHref: "+914130000000"
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main",
    langNav: "Language",
    brandHome: "Atmarati Architects \u2014 home",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    breadcrumb: "Breadcrumb",
    moreProjects: "More projects",
    filterGroup: "Filter by building type",
    filterForm: "Filter projects",
    currentLanguage: "Current language"
  },
  nav: { work: "Work", studio: "Studio", journal: "Journal", contact: "Contact" },
  footer: {
    note: "The practice of Pierre Elouard, in Auroville since 1972: buildings of earth, lime and timber, drawn in curves for the Tamil Nadu climate.",
    studioHeading: "Studio",
    workLink: "Work",
    aboutLink: "About the studio",
    journalLink: "Journal",
    enquiries: "Enquiries",
    contactHeading: "Contact",
    address: "Atmarati Architects, Auroville 605101, Tamil Nadu, India",
    legal: (year) => `\xA9 ${year} Atmarati Architects. Demonstration site \u2014 the projects, clients and awards shown are fictional.`,
    backToTop: "Back to top"
  },
  home: {
    eyebrow: "Auroville, India \xB7 since 1972",
    titleBefore: "Fifty years of buildings that ",
    titleEm: "curve",
    titleAfter: " under the Tamil Nadu sun.",
    lede: "Pierre Elouard arrived in Auroville in 1972 and never left. Since then he has drawn rooms as circles, arcs and continuous walls \u2014 not because corners are wrong, but because a curve holds shade, monsoon and conversation better than a square.",
    ctaWork: "See the work",
    ctaContact: "Start a conversation",
    stats: {
      built: "Built",
      builtValue: (n) => `${n} projects`,
      boards: "On the boards",
      boardsValue: (n) => `${n} in progress`,
      sites: "Sites",
      drawn: "Drawn",
      drawnValue: (total) => `${total} m\xB2`
    },
    selected: {
      eyebrow: "Selected work",
      title: "Three rooms worth the walk",
      lede: "Each project below is drawn from the same starting question: what shape does this site, this light, and these people actually want?",
      all: (n) => `All ${n} projects`
    },
    approach: {
      eyebrow: "Approach",
      title: "Three habits of the studio",
      principles: [
        {
          title: "The site draws first",
          body: "We begin with the banyan, the slope, the monsoon wind, the neighbour\u2019s window. The plan is a response, not a template \u2014 which is why no two of our buildings share an outline."
        },
        {
          title: "Curves must earn themselves",
          body: "A curve that explains nothing is a square with better manners. Every arc in our work can be traced to shade, air movement, acoustics or structure \u2014 and we will happily draw a straight wall when it is the honest answer."
        },
        {
          title: "Build with what is already there",
          body: "Red earth from the excavation, Tamil Nadu lime, brick from the demolished wing, the beams of a shed nobody wants to take down. Reuse is not a constraint we tolerate; it is usually the best idea in the building."
        }
      ]
    },
    quote: "A round room is generous with a bed, a mat, a chair and a person reading in the shade \u2014 which is most of what a house is for in this climate.",
    quoteFooter: "Pierre Elouard, from the journal",
    journal: {
      eyebrow: "Journal",
      title: "Notes from the drawing board",
      readMinutes: (n) => `${n} min read`,
      readAll: "Read the journal"
    },
    cta: {
      title: "Have a site with an awkward corner?",
      lede: "That is usually where the best room is. Tell us about it \u2014 we reply to every enquiry within a week.",
      button: "Write to the studio"
    },
    planLabel: (title) => `Generated plan drawing of ${title}`
  },
  projects: {
    eyebrow: "Work",
    title: "Every building, and the shape it argued for",
    lede: (total) => `${total} projects, from 1979 to now, all in Tamil Nadu and Auroville. Filter by kind of building, or search for a place, a material or a word you are curious about.`,
    searchLabel: "Search projects",
    searchPlaceholder: "Auroville, earth, courtyard\u2026",
    searchButton: "Search",
    sortLabel: "Sort by",
    apply: "Apply",
    allTypes: "All types",
    showingPrefix: "Showing ",
    showingMiddle: (total) => ` of ${total} projects`,
    showingFor: (q) => ` for \u201C${q}\u201D`,
    showingIn: (type) => ` in ${type}`,
    noneFor: (q) => `No projects match \u201C${q}\u201D.`,
    noneFilters: "No projects match these filters.",
    emptyTitle: "Nothing curved quite like that \u2014 yet.",
    emptyBody: "Try a broader search, or clear the filters and browse everything.",
    clearFilters: "Clear filters",
    cardLabel: (title) => `Plan of ${title}`,
    disclaimer: "The projects shown on this site are demonstration content. Pierre Elouard\u2019s actual work includes Recueillement, Courage, the Alliance fran\xE7aise auditorium and school buildings."
  },
  project: {
    facts: {
      client: "Client",
      location: "Location",
      year: "Year",
      status: "Status",
      area: "Area",
      materials: "Materials",
      awards: "Recognition"
    },
    asideTitle: "What the drawings had to solve",
    previous: "Previous",
    next: "Next",
    moreEyebrow: "More in this vein",
    moreTitle: (type) => `Other ${type.toLowerCase()} work`,
    caption: (title, year) => `Generated plan drawing \u2014 ${title}, ${year}. Not to scale.`,
    planLabel: (title) => `Plan drawing of ${title}`,
    disclaimer: "Demonstration content: this project is fictional. Pierre Elouard\u2019s actual work includes Recueillement, Courage, the Alliance fran\xE7aise auditorium and school buildings."
  },
  studio: {
    eyebrow: "Studio",
    title: "Pierre Elouard",
    lede: "Self-taught architect and builder \xB7 Auroville, India",
    portraitCaption: "Pierre Elouard \xB7 Auroville",
    bioHeading: "Pierre Elouard",
    bio: [
      "For more than fifty years, Pierre Elouard has helped give shape to Auroville, the experimental international township in Tamil Nadu dedicated to human unity.",
      "He came from France in Auroville\u2019s first years and found an arid, eroded plateau. Without any architectural training, he learned the way Auroville itself is built: by doing. In the 1970s, on the first building sites, he built the earliest Auromod\xE8le houses under Roger Anger, Auroville\u2019s chief architect. With Cristo and others he founded one of the community\u2019s first construction services, which built houses, schools and workshops. Every project taught him something new. By the late 1980s he had become Auroville\u2019s principal builder: he led a team of 250 craftsmen and completed almost every large building in the township. He then moved from construction to design.",
      "Having learned with his hands, Pierre has always held that a good building begins with a conscious relationship with material. He spent decades passing that knowledge on. He trained masons, carpenters and electricians from the region, and he argued for the creation of a technical school in Auroville. Many young architects learned their trade on his sites, as he had learned his.",
      "His work covers Auroville and Puducherry: private houses such as Recueillement, community housing such as Courage, the Alliance fran\xE7aise auditorium in the Maison Bellocq park, and school buildings for the region\u2019s children. With his practice, Atmarati Architects, he continues to design buildings suited to the South Indian climate, making the most of local craft and of the spirit of each place.",
      "After half a century, Pierre\u2019s life has become inseparable from the built history of Auroville. Few people have done as much to turn a vision on paper into a town where people actually live."
    ],
    signoff: "Atmarati Architects \xB7 Auroville",
    historyEyebrow: "Trajectory",
    historyTitle: "Fifty years of building sites",
    timeline: [
      { year: "1970s", text: "The first Auromod\xE8le houses, under Roger Anger, Auroville\u2019s chief architect." },
      { year: "1970s", text: "With Cristo and others, founds one of the community\u2019s first construction services: houses, schools, workshops." },
      { year: "late 1980s", text: "Auroville\u2019s principal builder: 250 craftsmen, and almost every large building in the township." },
      { year: "1990s", text: "Moves from construction to design; trains masons, carpenters and electricians from the region." },
      { year: "today", text: "With Atmarati Architects, designs buildings suited to the South Indian climate and attentive to local craft." }
    ],
    transmissionEyebrow: "Transmission",
    transmissionTitle: "What gets handed on",
    transmission: [
      "He trained masons, carpenters and electricians from the region.",
      "He argued for the creation of a technical school in Auroville.",
      "Many young architects learned their trade on his building sites."
    ],
    workWith: "Work with the practice",
    statsEyebrow: "The practice in numbers",
    statsTitle: "What can be stated",
    stats: [
      { label: "Years in Auroville", value: "53" },
      { label: "Craftsmen at the peak", value: "250" },
      { label: "Towns", value: "Auroville and Puducherry" },
      { label: "Practice", value: "Atmarati Architects" }
    ],
    fineprint: "Figures taken from Pierre Elouard\u2019s trajectory in Auroville; nothing is estimated.",
    portraitLabel: "Abstract circular drawing used as the practice portrait"
  },
  journal: {
    eyebrow: "Journal",
    title: "Notes from the drawing board",
    lede: "Short essays on curves, the monsoon and the arguments a building makes for itself.",
    readMinutes: (n) => `${n} min read`,
    ctaTitle: "Prefer to talk it through?",
    ctaLede: "We answer letters, and we answer them properly.",
    ctaButton: "Write to the studio"
  },
  contact: {
    eyebrow: "Enquiries",
    title: "Tell us about the site",
    lede: "The more specific you are \u2014 a slope, a tree, a room that has never worked \u2014 the better we can answer. We reply to every enquiry within a week, including the ones we cannot take on.",
    fields: {
      name: "Name",
      email: "Email",
      organisation: "Organisation",
      projectType: "Kind of project",
      budget: "Budget",
      message: "About the project",
      consent: "Permission to reply"
    },
    optional: "(optional)",
    chooseOne: "Choose one\u2026",
    budgetUndefined: "Rather not say yet",
    consentLabel: "I agree that Atmarati Architects may reply to me by email about this enquiry.",
    messageCount: (n) => `${n} / 2000 characters`,
    submit: "Send enquiry",
    fineprint: "We store your enquiry to answer it, and nothing else. No newsletter, no tracking.",
    asideDirect: "Or write directly",
    asideHours: "Studio hours",
    asideHoursText: "Monday to Thursday, 09:00 \u2013 18:00 IST. Visits by appointment; the model shelf is worth the trip.",
    asideNext: "What happens next",
    steps: [
      "We read it and reply within a week.",
      "If it fits, a call and a site visit \u2014 no fee.",
      "If it does not, we say so and suggest someone better placed."
    ],
    errorSummaryForm: "Your enquiry was not sent",
    errorSummaryFields: (n) => `Please check ${n} ${n === 1 ? "field" : "fields"}`,
    thankYouTitle: "Thank you \u2014 your enquiry is with us",
    thankYouLede: (reference) => `Reference ${reference}. We reply to every enquiry within a week, usually sooner. If you need to add anything, reply to the confirmation email or quote the reference above.`,
    thankYouCta: "Look at the work meanwhile",
    thankYouBack: "Back to the studio",
    projectTypes: {
      house: "New house",
      renovation: "Renovation",
      reuse: "Adaptive reuse",
      civic: "Civic or cultural",
      hospitality: "Hospitality",
      competition: "Competition or research"
    },
    budgets: {
      under100: "Under \u20AC100k",
      "100to250": "\u20AC100k \u2013 \u20AC250k",
      "250to750": "\u20AC250k \u2013 \u20AC750k",
      over750: "\u20AC750k and above",
      undefined: "Not yet defined"
    },
    honeypotLabel: "Leave this field empty"
  },
  form: {
    errors: {
      name: "Please give your name \u2014 at least 2 characters.",
      nameLong: "That name is longer than 80 characters.",
      email: "That email address does not look right.",
      emailMissing: "Please give an email address.",
      organisation: "Please keep the organisation name under 120 characters.",
      projectType: "Please choose the kind of project.",
      message: "A few more words, please \u2014 at least 20 characters.",
      messageLong: "Please keep the message under 2000 characters.",
      consent: "Please confirm we may reply to you.",
      expired: "This form has expired. Please send your enquiry again \u2014 the text below is kept.",
      tooMany: (minutes) => `Too many enquiries from this connection. Please try again in ${minutes} minutes.`,
      rateLimited: (minutes) => `The studio has received several enquiries from this connection. Please try again in ${minutes} minutes, or email contact@atmarati.example directly.`,
      bodyTooLarge: "That message was too long to send. Please keep it under 2000 characters.",
      badBody: "The form could not be read. Please try again."
    }
  },
  errors: {
    notFoundTitle: "This page has no floor plan",
    notFoundLede: "The address you asked for is not part of the building. It may have been renamed, or the drawing may never have existed.",
    notFoundCta: "Browse the projects",
    serverTitle: "Something went wrong at our end",
    serverLede: "The page could not be drawn just now. Nothing you sent has been lost if you were submitting the enquiry form \u2014 please try again, or write to contact@atmarati.example.",
    serverCta: "Back to the studio",
    serverSecondary: "Write to us instead",
    backHome: "Back to the studio"
  },
  typologies: {
    residential: "Residential",
    cultural: "Cultural",
    civic: "Civic",
    hospitality: "Hospitality",
    reuse: "Adaptive reuse"
  },
  statuses: {
    completed: "Completed",
    inProgress: "In construction"
  },
  sorts: {
    "year-desc": "Newest first",
    "year-asc": "Oldest first",
    "area-desc": "Largest first",
    "area-asc": "Smallest first",
    "title-asc": "A\u2013Z"
  },
  meta: {
    home: {
      title: "Atmarati Architects",
      description: "Pierre Elouard, architect in Auroville since 1972: buildings of earth and lime, drawn as circles, arcs and continuous walls."
    },
    projects: {
      title: "Work",
      description: "Selected projects by Atmarati Architects, in Auroville and across Tamil Nadu."
    },
    project: (title, summary) => ({ title, description: summary }),
    studio: {
      title: "Studio",
      description: "Pierre Elouard, self-taught architect and builder, in Auroville for more than fifty years."
    },
    journal: {
      title: "Journal",
      description: "Short essays on curves, the monsoon and the arguments a building makes for itself."
    },
    contact: {
      title: "Enquiries",
      description: "Write to Atmarati Architects about a site, a brief or a room that has never worked."
    },
    thankYou: { title: "Thank you", description: "Your enquiry is with the studio." },
    notFound: { title: "Page not found", description: "That page does not exist." },
    serverError: { title: "Server error", description: "Something went wrong." },
    expired: { title: "Form expired", description: "Please resend your enquiry." },
    invalid: { title: "Please check the form", description: "Some details need attention." },
    notSent: { title: "Enquiry not sent", description: "Please check the form." },
    tooMany: { title: "Too many enquiries", description: "Please wait before trying again." }
  }
};

// src/i18n/en-content.ts
var enContent = {
  projects: {
    "casa-curva": {
      title: "Casa Curva",
      subtitle: "A house that holds its garden like a cupped hand",
      location: "Auroville, Tamil Nadu",
      client: "Private",
      materials: ["Rammed earth", "Lime plaster", "Reclaimed teak"],
      summary: "A single-storey house drawn as one continuous curve around a banyan, so that every room opens twice: to the shade and to the sun.",
      story: [
        "The brief was a familiar one \u2014 a house for two people and a great many books \u2014 but the site asked for something else. It fell away to the west with an old banyan at its centre, and a rectangular plan would have meant either cutting the tree down or building a corridor beside it. So the house became a crescent, and the tree became the middle of the plan.",
        "Walls are rammed earth lifted from the excavation, mixed with a little lime and left unsealed, so the rooms change colour slightly with the monsoon. Nothing in the house meets at a right angle except the bookshelves, which the clients insisted on and which, in the end, look pleasantly stubborn against all that curvature."
      ],
      highlights: [
        "One continuous wall of rammed earth, 41 m long, cast in nine lifts",
        "Every room opens onto the courtyard and to an outer garden",
        "No corridor: circulation is the widest part of the curve"
      ],
      awards: ["Regional Earth Building Prize, 1981"]
    },
    "paviljoen-rond": {
      title: "Round Pavilion",
      subtitle: "A reading room with no corners to sit in",
      location: "Auroville, International Zone",
      client: "Auroville Neighbourhood Library",
      materials: ["Casuarina", "Cast glass", "Coir board"],
      summary: "A circular public reading room built as a single ring of casuarina ribs with a glazed oculus at its centre.",
      story: [
        "The pavilion is a ring, 22 m across, with a 6 m opening at the top. On a grey day the light arrives as a soft cylinder; in the dry season it moves across the floor like a slow clock. The ribs were cut from casuarinas felled in the Green Belt and assembled in eleven days without a crane.",
        "Seating follows the wall in a long, unbroken bench. There is no obvious place to sit alone, and that was deliberate: the librarians wanted a room where reading in public felt companionable rather than exposed."
      ],
      highlights: [
        "38 timber ribs, each a different length, from trees felled on site",
        "Acoustics tuned with a coir ceiling that absorbs the middle register",
        "Disassembles onto six carts \u2014 the plot is only lent for twenty years"
      ],
      awards: ["Indian Timber Award, 1988 \u2014 commendation"]
    },
    "teahouse-of-nine-arcs": {
      title: "Tea Pavilion of Nine Arcs",
      subtitle: "Nine openings, one room, four seasons",
      location: "Kodaikanal, Tamil Nadu",
      client: "Private tea school",
      materials: ["Bamboo", "Handmade paper", "River stone"],
      summary: "A tea room whose walls are nine shallow arcs, each framing a different part of the garden and each closing with a paper screen.",
      story: [
        "Nine arcs, nine views. The room is small enough that the arcs read as a single scalloped enclosure rather than as nine separate windows, but each one is set at a different depth, so the garden arrives in nine slightly different shades of green.",
        "The floor is a single slab of river stone, worn where people step. We spent a season deciding the height of the sill \u2014 42 cm in the end \u2014 because it is the height at which a seated guest sees the moss but not the fence."
      ],
      highlights: [
        "Nine arcs at nine depths, from 12 cm to 40 cm",
        "Paper screens close the room without sealing it",
        "Built by three carpenters over one hill winter"
      ],
      awards: ["Craft in Architecture Prize, Chennai, 1995"]
    },
    "cupula-library": {
      title: "C\xFApula Library",
      subtitle: "A civic room with a dome you can hear",
      location: "Puducherry",
      client: "Municipality of Puducherry",
      materials: ["Limecrete", "Terracotta", "Teak"],
      summary: "A neighbourhood library organised around a shallow dome, with reading terraces spiralling up its inner surface.",
      story: [
        "The dome is 31 m across and only 4 m deep \u2014 shallow enough that it reads as a lifted ceiling rather than a monument. Its underside carries a limecrete acoustic lining pressed with a pattern taken from the tiles of the building next door, which is two centuries older.",
        "Terraces climb the inside of the dome in a single spiral. You can hear a page turn three terraces above you, which the librarians warned us about and then, after a month, asked us not to change."
      ],
      highlights: [
        "31 m limecrete dome, 4 m deep, cast in place on a temporary earth former",
        "Reading terraces spiral 3.5 turns to the lantern",
        "Passive cooling: the dome draws air through ground pipes"
      ],
      awards: ["South India Civic Architecture Prize, 2003"]
    },
    "the-clay-ring": {
      title: "The Clay Ring",
      subtitle: "Twelve rooms around a water court",
      location: "Auroville, Green Belt",
      client: "Private guesthouse",
      materials: ["Rammed earth", "Lime", "Cut stone"],
      summary: "A small guesthouse built as a ring of twelve curved rooms around a shallow water court, cooled by evaporation and shade.",
      story: [
        "Twelve rooms, no corridors, no doors facing each other. Each room is a segment of a ring and each is a slightly different shape, because a ring divided into twelve equal parts still produces twelve unequal rooms \u2014 a fact we chose to enjoy rather than correct.",
        "The court holds 20 cm of water. Between April and October it drops the temperature of the surrounding rooms by four degrees without a single mechanical part. In the dry season it is drained and becomes the quietest place in the building."
      ],
      highlights: [
        "Twelve rooms, twelve different plans, one ring",
        "Evaporative court cools the ring by ~4 \xB0C in summer",
        "Rammed earth walls, 60 cm thick, made from the site soil"
      ],
      awards: ["Indian Hospitality Design Award, 2011"]
    },
    "rotunda-bathhouse": {
      title: "Rotunda Bathhouse",
      subtitle: "A public bath built from three circles",
      location: "Mahabalipuram, Tamil Nadu",
      client: "Town of Mahabalipuram",
      materials: ["Brick", "Stone", "Cast iron"],
      summary: "Three interlocking rotundas \u2014 hot, warm, cold \u2014 restoring a public bathing tradition beside the old temple tanks.",
      story: [
        "Three circles of different sizes, tangent to one another, each with its own temperature and its own acoustic character. The hot room is small and loud with water; the cold room is large and quiet; the warm room in between is where people talk.",
        "The brick was salvaged from a demolished wing of the neighbouring market, cleaned by hand, and laid in the same bond. Roughly a third of the building is, materially, another building."
      ],
      highlights: [
        "Three tangent rotundas of 9 m, 14 m and 21 m",
        "31 % of the brickwork comes from a nearby demolition",
        "All pools are step-free and reachable by wheelchair"
      ],
      awards: ["Living Heritage Prize, 2018"]
    },
    "silo-sonata": {
      title: "Silo Sonata",
      subtitle: "Eight grain silos, one concert hall",
      location: "Auroville, Industrial Zone",
      client: "Auroville Cultural Foundation",
      materials: ["Reinforced concrete", "Steel", "Reclaimed timber"],
      summary: "Eight disused grain silos hollowed into a 900-seat concert hall, keeping the drums as the room itself.",
      story: [
        "The eight drums were emptied rather than demolished. Their walls became the walls of the hall; the gaps between them became foyers, tea counters and stairs. Only two new structural elements were added, both circular.",
        "The acoustic brief asked for a shoebox. We gave them eight cylinders and a great deal of persuasion, and after the first rehearsal the musicians asked whether the concrete could be left unpainted. It was."
      ],
      highlights: [
        "8 silo drums retained; 0 demolished",
        "New structure limited to two circular cores",
        "Reverberation time 2.1 s, measured, unamplified"
      ],
      awards: ["Adaptive Reuse Prize, 2022", "Concert Hall Acoustics Award, 2023"]
    },
    "sunroom-for-two": {
      title: "Sunroom for Two",
      subtitle: "A 34 m\xB2 room that follows the sun",
      location: "Auroville, Tamil Nadu",
      client: "Private",
      materials: ["Glulam", "Coir insulation", "Clay render"],
      summary: "A garden studio for a pair of illustrators: one round room, one curved desk, and a window that tracks the afternoon.",
      story: [
        "A single round room in a back garden, 6.6 m across, with a curved desk that follows the wall for 4 m. The roof is a shallow cone of glulam that lifts 30 cm at its centre, which is enough to pull warm air up and out through a ring of small openings.",
        "Construction began in January and is due to finish before the monsoon. The clients have asked, reasonably, for the desk to be finished first."
      ],
      highlights: [
        "One room, 6.6 m across, no corners",
        "4 m curved desk in a single glue-laminated piece",
        "Coir walls with clay render, breathable and repairable"
      ],
      awards: []
    }
  },
  journal: [
    {
      slug: "against-the-right-angle",
      title: "Against the right angle",
      body: [
        "A right angle is not neutral. It is a decision about how a person will move, where they will stop, and what they will be able to see without turning their head. We build millions of them and then wonder why buildings feel like paperwork.",
        "Here, red earth and the monsoon decide a great deal. A straight wall takes the noon sun full in the face; a curved wall lets it slide. This is not an aesthetic preference, it is a question of the temperature at four in the afternoon.",
        "What I am against, in the end, is not the angle but the assumption. The angle should have to argue for itself, the way a curve does."
      ]
    },
    {
      slug: "nine-arcs-nine-depths",
      title: "Nine arcs, nine depths",
      body: [
        "The tea pavilion taught me that a repeated shape is only interesting if it is repeated imperfectly. Nine identical arcs would have been a diagram. Nine arcs at nine depths became a room.",
        "We built three full-size mock-ups in the workshop and sat in each one for an afternoon. The differences between them were between 8 and 30 cm. Everyone could tell them apart immediately, and nobody could say why. That is the scale at which buildings are actually experienced."
      ]
    },
    {
      slug: "what-the-silo-kept",
      title: "What the silo kept",
      body: [
        "Adaptive reuse is usually described as a saving. It is also a negotiation with a building that has opinions. The silos had walls 400 mm thick and no windows, and every one of our early schemes tried to soften them.",
        "The musicians settled it. They stood in the empty drums, sang a chord, and asked us to leave the concrete alone. The final hall is 71 % original fabric by volume, and the parts we added are the quietest things in the room."
      ]
    },
    {
      slug: "notes-on-a-round-house",
      title: "Notes on a round house",
      body: [
        "Everyone warns you about furniture. Yes, a round room is awkward for a sideboard. But a round room is generous with a bed, a mat, a chair and a person reading in the shade, which is most of what a house is for here.",
        "The real difficulty is the door. In a curve, a door frame has to be persuaded to be straight, or the whole wall has to thicken to receive it. At Casa Curva we thickened the wall and made the reveals into seats."
      ]
    }
  ]
};

// src/i18n/es.ts
var es = {
  site: {
    name: "Atmarati Architects",
    tagline: "Pierre Elouard \xB7 arquitecto",
    email: "contact@atmarati.example",
    phone: "+91 413 000 0000",
    phoneHref: "+914****0000"
  },
  a11y: {
    skip: "Saltar al contenido",
    mainNav: "Principal",
    langNav: "Idioma",
    brandHome: "Atmarati Architects \u2014 inicio",
    themeToDark: "Cambiar al tema oscuro",
    themeToLight: "Cambiar al tema claro",
    breadcrumb: "Ruta de navegaci\xF3n",
    moreProjects: "M\xE1s proyectos",
    filterGroup: "Filtrar por tipo de edificio",
    filterForm: "Filtrar proyectos",
    currentLanguage: "Idioma actual"
  },
  nav: { work: "Obra", studio: "Estudio", journal: "Diario", contact: "Contacto" },
  footer: {
    note: "El estudio de Pierre Elouard, en Auroville desde 1972: edificios de tierra, cal y madera, dibujados en curvas para el clima de Tamil Nadu.",
    studioHeading: "Estudio",
    workLink: "Obra",
    aboutLink: "Sobre el estudio",
    journalLink: "Diario",
    enquiries: "Consultas",
    contactHeading: "Contacto",
    address: "Atmarati Architects, Auroville 605101, Tamil Nadu, India",
    legal: (year) => `\xA9 ${year} Atmarati Architects. Sitio de demostraci\xF3n \u2014 los proyectos, clientes y premios que se muestran son ficticios.`,
    backToTop: "Volver arriba"
  },
  home: {
    eyebrow: "Auroville, India \xB7 desde 1972",
    titleBefore: "Cincuenta a\xF1os de edificios que se ",
    titleEm: "curvan",
    titleAfter: " bajo el sol de Tamil Nadu.",
    lede: "Pierre Elouard lleg\xF3 a Auroville en 1972 y no se march\xF3. Desde entonces dibuja las estancias como c\xEDrculos, arcos y muros continuos \u2014 no porque el \xE1ngulo recto est\xE9 mal, sino porque una curva sostiene mejor la sombra, el monz\xF3n y la conversaci\xF3n que un cuadrado.",
    ctaWork: "Ver la obra",
    ctaContact: "Empezar una conversaci\xF3n",
    stats: {
      built: "Construidos",
      builtValue: (n) => `${n} proyectos`,
      boards: "En el tablero",
      boardsValue: (n) => `${n} en curso`,
      sites: "Lugares",
      drawn: "Dibujados",
      drawnValue: (total) => `${total} m\xB2`
    },
    selected: {
      eyebrow: "Obra seleccionada",
      title: "Tres estancias que merecen el paseo",
      lede: "Cada proyecto de abajo parte de la misma pregunta inicial: \xBFqu\xE9 forma piden de verdad este terreno, esta luz y esta gente?",
      all: (n) => `Los ${n} proyectos`
    },
    approach: {
      eyebrow: "M\xE9todo",
      title: "Tres costumbres del estudio",
      principles: [
        {
          title: "El lugar dibuja primero",
          body: "Empezamos por el baniano, la pendiente, el viento del monz\xF3n, la ventana del vecino. El plano es una respuesta, no una plantilla \u2014 por eso dos de nuestros edificios nunca comparten silueta."
        },
        {
          title: "Una curva tiene que ganarse su sitio",
          body: "Una curva que no explica nada es un cuadrado con mejores modales. Cada arco de nuestro trabajo se puede remontar a la sombra, al movimiento del aire, a la ac\xFAstica o a la estructura \u2014 y dibujamos con gusto un muro recto cuando es la respuesta honesta."
        },
        {
          title: "Construir con lo que ya est\xE1 ah\xED",
          body: "Tierra roja de la excavaci\xF3n, cal de Tamil Nadu, ladrillo del ala demolida, las vigas de una nave que nadie quiere derribar. Reutilizar no es una limitaci\xF3n que toleramos; casi siempre es la mejor idea del edificio."
        }
      ]
    },
    quote: "Una estancia redonda es generosa con una cama, una estera, una silla y alguien leyendo a la sombra \u2014 que es casi todo para lo que sirve una casa en este clima.",
    quoteFooter: "Pierre Elouard, del diario",
    journal: {
      eyebrow: "Diario",
      title: "Notas desde la mesa de dibujo",
      readMinutes: (n) => `${n} min de lectura`,
      readAll: "Leer el diario"
    },
    cta: {
      title: "\xBFTiene un terreno con una esquina inc\xF3moda?",
      lede: "Ah\xED suele estar la mejor estancia. Cu\xE9ntenoslo \u2014 respondemos a cada consulta en el plazo de una semana.",
      button: "Escribir al estudio"
    },
    planLabel: (title) => `Plano generado de ${title}`
  },
  projects: {
    eyebrow: "Obra",
    title: "Cada edificio, y la forma que defendi\xF3",
    lede: (total) => `${total} proyectos, de 1979 a hoy, todos en Tamil Nadu y Auroville. Filtre por tipo de edificio, o busque un lugar, un material o una palabra que le intrigue.`,
    searchLabel: "Buscar proyectos",
    searchPlaceholder: "Auroville, tierra, patio\u2026",
    searchButton: "Buscar",
    sortLabel: "Ordenar por",
    apply: "Aplicar",
    allTypes: "Todos los tipos",
    showingPrefix: "Mostrando ",
    showingMiddle: (total) => ` de ${total} proyectos`,
    showingFor: (q) => ` para \xAB${q}\xBB`,
    showingIn: (type) => ` en ${type}`,
    noneFor: (q) => `Ning\xFAn proyecto coincide con \xAB${q}\xBB.`,
    noneFilters: "Ning\xFAn proyecto coincide con estos filtros.",
    emptyTitle: "Todav\xEDa nada se ha curvado as\xED.",
    emptyBody: "Pruebe una b\xFAsqueda m\xE1s amplia, o borre los filtros y v\xE9alo todo.",
    clearFilters: "Borrar filtros",
    cardLabel: (title) => `Plano de ${title}`,
    disclaimer: "Los proyectos que se muestran en este sitio son contenido de demostraci\xF3n. La obra real de Pierre Elouard incluye Recueillement, Courage, el auditorio de la Alliance fran\xE7aise y edificios escolares."
  },
  project: {
    facts: {
      client: "Cliente",
      location: "Lugar",
      year: "A\xF1o",
      status: "Estado",
      area: "Superficie",
      materials: "Materiales",
      awards: "Reconocimientos"
    },
    asideTitle: "Lo que los planos ten\xEDan que resolver",
    previous: "Anterior",
    next: "Siguiente",
    moreEyebrow: "En la misma l\xEDnea",
    moreTitle: (type) => `Otras obras de tipo ${type.toLowerCase()}`,
    caption: (title, year) => `Plano generado \u2014 ${title}, ${year}. Sin escala.`,
    planLabel: (title) => `Plano de ${title}`,
    disclaimer: "Contenido de demostraci\xF3n: este proyecto es ficticio. La obra real de Pierre Elouard incluye Recueillement, Courage, el auditorio de la Alliance fran\xE7aise y edificios escolares."
  },
  studio: {
    eyebrow: "Estudio",
    title: "Pierre Elouard",
    lede: "Arquitecto y constructor autodidacta \xB7 Auroville, India",
    portraitCaption: "Pierre Elouard \xB7 Auroville",
    bioHeading: "Pierre Elouard",
    bio: [
      "Desde hace m\xE1s de cincuenta a\xF1os, Pierre Elouard contribuye a dar forma a Auroville, la ciudad internacional experimental de Tamil Nadu dedicada a la unidad humana.",
      "Lleg\xF3 de Francia en los primeros a\xF1os de Auroville y encontr\xF3 una meseta \xE1rida y erosionada. Sin ninguna formaci\xF3n en arquitectura, aprendi\xF3 del modo en que se construye la propia Auroville: haciendo. En los a\xF1os setenta, en las primeras obras, construy\xF3 las primeras casas Auromod\xE8le bajo la direcci\xF3n de Roger Anger, arquitecto jefe de Auroville. Con Cristo y otros fund\xF3 uno de los primeros servicios de construcci\xF3n de la comunidad, que levant\xF3 casas, escuelas y talleres. Cada proyecto le ense\xF1\xF3 algo nuevo. A finales de los a\xF1os ochenta se hab\xEDa convertido en el constructor principal de Auroville: dirigi\xF3 un equipo de 250 artesanos y complet\xF3 casi todos los edificios grandes de la ciudad. M\xE1s tarde pas\xF3 de la construcci\xF3n al dise\xF1o.",
      "Habiendo aprendido con las manos, Pierre siempre ha sostenido que un buen edificio empieza por una relaci\xF3n consciente con el material. Pas\xF3 d\xE9cadas transmitiendo ese conocimiento. Form\xF3 a alba\xF1iles, carpinteros y electricistas de la regi\xF3n, y defendi\xF3 la creaci\xF3n de una escuela t\xE9cnica en Auroville. Muchos arquitectos j\xF3venes aprendieron el oficio en sus obras, como \xE9l hab\xEDa aprendido el suyo.",
      "Su obra abarca Auroville y Puducherry: casas privadas como Recueillement, vivienda comunitaria como Courage, el auditorio de la Alliance fran\xE7aise en el parque de la Maison Bellocq, y edificios escolares para los ni\xF1os de la regi\xF3n. Con su estudio, Atmarati Architects, sigue dise\xF1ando edificios adaptados al clima del sur de la India, aprovechando al m\xE1ximo el oficio local y el esp\xEDritu de cada lugar.",
      "Despu\xE9s de medio siglo, la vida de Pierre se ha vuelto inseparable de la historia construida de Auroville. Pocas personas han hecho tanto por convertir una visi\xF3n sobre el papel en una ciudad donde la gente vive de verdad."
    ],
    signoff: "Atmarati Architects \xB7 Auroville",
    historyEyebrow: "Trayectoria",
    historyTitle: "Cincuenta a\xF1os de obras",
    timeline: [
      { year: "a\xF1os setenta", text: "Las primeras casas Auromod\xE8le, bajo la direcci\xF3n de Roger Anger, arquitecto jefe de Auroville." },
      { year: "a\xF1os setenta", text: "Con Cristo y otros, funda uno de los primeros servicios de construcci\xF3n de la comunidad: casas, escuelas, talleres." },
      { year: "finales de los ochenta", text: "Constructor principal de Auroville: 250 artesanos y casi todos los edificios grandes de la ciudad." },
      { year: "a\xF1os noventa", text: "Pasa de la construcci\xF3n al dise\xF1o; forma a alba\xF1iles, carpinteros y electricistas de la regi\xF3n." },
      { year: "hoy", text: "Con Atmarati Architects, dise\xF1a edificios adaptados al clima del sur de la India y atentos al oficio local." }
    ],
    transmissionEyebrow: "Transmisi\xF3n",
    transmissionTitle: "Lo que se transmite",
    transmission: [
      "Form\xF3 a alba\xF1iles, carpinteros y electricistas de la regi\xF3n.",
      "Defendi\xF3 la creaci\xF3n de una escuela t\xE9cnica en Auroville.",
      "Muchos arquitectos j\xF3venes aprendieron el oficio en sus obras."
    ],
    workWith: "Trabajar con el estudio",
    statsEyebrow: "El estudio en cifras",
    statsTitle: "Lo que se puede afirmar",
    stats: [
      { label: "A\xF1os en Auroville", value: "53" },
      { label: "Artesanos en el momento \xE1lgido", value: "250" },
      { label: "Ciudades", value: "Auroville y Puducherry" },
      { label: "Estudio", value: "Atmarati Architects" }
    ],
    fineprint: "Cifras tomadas de la trayectoria de Pierre Elouard en Auroville; nada es una estimaci\xF3n.",
    portraitLabel: "Dibujo circular abstracto usado como retrato del estudio"
  },
  journal: {
    eyebrow: "Diario",
    title: "Notas desde la mesa de dibujo",
    lede: "Ensayos breves sobre las curvas, el monz\xF3n y los argumentos que un edificio presenta a su favor.",
    readMinutes: (n) => `${n} min de lectura`,
    ctaTitle: "\xBFPrefiere hablarlo?",
    ctaLede: "Contestamos las cartas, y las contestamos en serio.",
    ctaButton: "Escribir al estudio"
  },
  contact: {
    eyebrow: "Consultas",
    title: "H\xE1blenos del terreno",
    lede: "Cuanto m\xE1s concreto sea \u2014 una pendiente, un \xE1rbol, una estancia que nunca ha funcionado \u2014 mejor podremos responder. Respondemos a cada consulta en el plazo de una semana, incluidas las que no podemos aceptar.",
    fields: {
      name: "Nombre",
      email: "Correo electr\xF3nico",
      organisation: "Organizaci\xF3n",
      projectType: "Tipo de proyecto",
      budget: "Presupuesto",
      message: "Sobre el proyecto",
      consent: "Permiso para responder"
    },
    optional: "(opcional)",
    chooseOne: "Elija una opci\xF3n\u2026",
    budgetUndefined: "Prefiero no decirlo todav\xEDa",
    consentLabel: "Acepto que Atmarati Architects me responda por correo electr\xF3nico sobre esta consulta.",
    messageCount: (n) => `${n} / 2000 caracteres`,
    submit: "Enviar consulta",
    fineprint: "Guardamos su consulta para responderla, y nada m\xE1s. Sin bolet\xEDn, sin seguimiento.",
    asideDirect: "O escriba directamente",
    asideHours: "Horario del estudio",
    asideHoursText: "De lunes a jueves, 09:00 \u2013 18:00 IST. Visitas con cita previa; la estanter\xEDa de maquetas merece el viaje.",
    asideNext: "Qu\xE9 pasa despu\xE9s",
    steps: [
      "La leemos y respondemos en el plazo de una semana.",
      "Si encaja, una llamada y una visita al terreno \u2014 sin honorarios.",
      "Si no encaja, se lo decimos y le sugerimos a alguien mejor situado."
    ],
    errorSummaryForm: "Su consulta no se ha enviado",
    errorSummaryFields: (n) => `Revise ${n} ${n === 1 ? "campo" : "campos"}`,
    thankYouTitle: "Gracias \u2014 su consulta ya est\xE1 con nosotros",
    thankYouLede: (reference) => `Referencia ${reference}. Respondemos a cada consulta en el plazo de una semana, normalmente antes. Si necesita a\xF1adir algo, responda al correo de confirmaci\xF3n o cite la referencia de arriba.`,
    thankYouCta: "Mientras tanto, vea la obra",
    thankYouBack: "Volver al estudio",
    projectTypes: {
      house: "Casa nueva",
      renovation: "Reforma",
      reuse: "Reutilizaci\xF3n adaptativa",
      civic: "Equipamiento p\xFAblico o cultural",
      hospitality: "Hosteler\xEDa",
      competition: "Concurso o investigaci\xF3n"
    },
    budgets: {
      under100: "Menos de 100 k\u20AC",
      "100to250": "100 k\u20AC \u2013 250 k\u20AC",
      "250to750": "250 k\u20AC \u2013 750 k\u20AC",
      over750: "750 k\u20AC o m\xE1s",
      undefined: "Todav\xEDa no definido"
    },
    honeypotLabel: "Deje este campo vac\xEDo"
  },
  form: {
    errors: {
      name: "Indique su nombre \u2014 al menos 2 caracteres.",
      nameLong: "Ese nombre supera los 80 caracteres.",
      email: "Esa direcci\xF3n de correo electr\xF3nico no parece correcta.",
      emailMissing: "Indique una direcci\xF3n de correo electr\xF3nico.",
      organisation: "Mantenga el nombre de la organizaci\xF3n por debajo de 120 caracteres.",
      projectType: "Elija el tipo de proyecto.",
      message: "Unas palabras m\xE1s, por favor \u2014 al menos 20 caracteres.",
      messageLong: "Mantenga el mensaje por debajo de 2000 caracteres.",
      consent: "Confirme que podemos responderle.",
      expired: "Este formulario ha caducado. Vuelva a enviar su consulta \u2014 el texto de abajo se conserva.",
      tooMany: (minutes) => `Demasiadas consultas desde esta conexi\xF3n. Int\xE9ntelo de nuevo en ${minutes} minutos.`,
      rateLimited: (minutes) => `El estudio ha recibido varias consultas desde esta conexi\xF3n. Int\xE9ntelo de nuevo en ${minutes} minutos, o escriba directamente a contact@atmarati.example.`,
      bodyTooLarge: "Ese mensaje era demasiado largo para enviarlo. Mant\xE9ngalo por debajo de 2000 caracteres.",
      badBody: "No se ha podido leer el formulario. Int\xE9ntelo de nuevo."
    }
  },
  errors: {
    notFoundTitle: "Esta p\xE1gina no tiene planta",
    notFoundLede: "La direcci\xF3n que ha pedido no forma parte del edificio. Puede que haya cambiado de nombre, o que el dibujo no haya existido nunca.",
    notFoundCta: "Ver los proyectos",
    serverTitle: "Algo ha fallado de nuestro lado",
    serverLede: "La p\xE1gina no se ha podido dibujar en este momento. Si estaba enviando el formulario de consulta, no se ha perdido nada: int\xE9ntelo de nuevo o escriba a contact@atmarati.example.",
    serverCta: "Volver al estudio",
    serverSecondary: "Escr\xEDbanos mejor",
    backHome: "Volver al estudio"
  },
  typologies: {
    residential: "Residencial",
    cultural: "Cultural",
    civic: "Equipamiento p\xFAblico",
    hospitality: "Hosteler\xEDa",
    reuse: "Reutilizaci\xF3n adaptativa"
  },
  statuses: {
    completed: "Terminado",
    inProgress: "En obra"
  },
  sorts: {
    "year-desc": "M\xE1s recientes",
    "year-asc": "M\xE1s antiguos",
    "area-desc": "M\xE1s grandes",
    "area-asc": "M\xE1s peque\xF1os",
    "title-asc": "A\u2013Z"
  },
  meta: {
    home: {
      title: "Atmarati Architects",
      description: "Pierre Elouard, arquitecto en Auroville desde 1972: edificios de tierra y cal, dibujados como c\xEDrculos, arcos y muros continuos."
    },
    projects: {
      title: "Obra",
      description: "Una selecci\xF3n de proyectos de Atmarati Architects, en Auroville y por todo Tamil Nadu."
    },
    project: (title, summary) => ({ title, description: summary }),
    studio: {
      title: "Estudio",
      description: "Pierre Elouard, arquitecto y constructor autodidacta, en Auroville desde hace m\xE1s de cincuenta a\xF1os."
    },
    journal: {
      title: "Diario",
      description: "Ensayos breves sobre las curvas, el monz\xF3n y los argumentos que un edificio presenta a su favor."
    },
    contact: {
      title: "Consultas",
      description: "Escriba a Atmarati Architects sobre un terreno, un encargo o una estancia que nunca ha funcionado."
    },
    thankYou: { title: "Gracias", description: "Su consulta est\xE1 en el estudio." },
    notFound: { title: "P\xE1gina no encontrada", description: "Esa p\xE1gina no existe." },
    serverError: { title: "Error del servidor", description: "Algo ha fallado." },
    expired: { title: "Formulario caducado", description: "Vuelva a enviar su consulta." },
    invalid: {
      title: "Revise el formulario",
      description: "Algunos datos necesitan atenci\xF3n."
    },
    notSent: { title: "Consulta no enviada", description: "Revise el formulario." },
    tooMany: {
      title: "Demasiadas consultas",
      description: "Espere antes de intentarlo de nuevo."
    }
  }
};

// src/i18n/es-content.ts
var esContent = {
  projects: {
    "casa-curva": {
      title: "Casa Curva",
      subtitle: "Una casa que sostiene su jard\xEDn como una mano ahuecada",
      location: "Auroville, Tamil Nadu",
      client: "Privado",
      materials: ["Tierra apisonada", "Revoco de cal", "Teca recuperada"],
      summary: "Una casa de una sola planta dibujada como una curva continua alrededor de un baniano, de modo que cada estancia se abre dos veces: a la sombra y al sol.",
      story: [
        "El encargo era conocido \u2014 una casa para dos personas y much\xEDsimos libros \u2014, pero el terreno ped\xEDa otra cosa. Ca\xEDa hacia el oeste con un baniano viejo en el centro, y un plano rectangular habr\xEDa significado talar el \xE1rbol o construir un pasillo a su lado. As\xED que la casa se volvi\xF3 media luna y el \xE1rbol pas\xF3 a ser el centro del plano.",
        "Los muros son de tierra apisonada sacada de la excavaci\xF3n, mezclada con un poco de cal y dejada sin sellar, as\xED que las estancias cambian ligeramente de color con el monz\xF3n. Nada en la casa se encuentra en \xE1ngulo recto salvo las estanter\xEDas, que los clientes exigieron y que, al final, quedan agradablemente tozudas frente a tanta curva."
      ],
      highlights: [
        "Un muro continuo de tierra apisonada, de 41 m, ejecutado en nueve tongadas",
        "Todas las estancias se abren al patio y a un jard\xEDn exterior",
        "Sin pasillo: la circulaci\xF3n es la parte m\xE1s ancha de la curva"
      ],
      awards: ["Premio Regional de Construcci\xF3n en Tierra, 1981"]
    },
    "paviljoen-rond": {
      title: "Pabell\xF3n Redondo",
      subtitle: "Una sala de lectura sin esquinas donde sentarse",
      location: "Auroville, Zona Internacional",
      client: "Biblioteca de barrio de Auroville",
      materials: ["Casuarina", "Vidrio colado", "Tablero de fibra de coco"],
      summary: "Una sala p\xFAblica de lectura circular construida como un solo anillo de costillas de casuarina con un \xF3culo acristalado en el centro.",
      story: [
        "El pabell\xF3n es un anillo de 22 m de di\xE1metro, con una abertura de 6 m en la parte superior. En un d\xEDa gris la luz llega como un cilindro suave; en la estaci\xF3n seca se desplaza por el suelo como un reloj lento. Las costillas se cortaron de casuarinas taladas en el Cintur\xF3n Verde y se montaron en once d\xEDas sin gr\xFAa.",
        "Los asientos siguen el muro en un banco largo y continuo. No hay un sitio evidente para sentarse solo, y eso fue deliberado: los bibliotecarios quer\xEDan una sala donde leer en p\xFAblico resultara compa\xF1ero y no una exposici\xF3n."
      ],
      highlights: [
        "38 costillas de madera, cada una de distinta longitud, de \xE1rboles talados en el lugar",
        "Ac\xFAstica ajustada con un techo de fibra de coco que absorbe el registro medio",
        "Se desmonta sobre seis carros: la parcela solo est\xE1 cedida veinte a\xF1os"
      ],
      awards: ["Premio Indio de la Madera, 1988 \u2014 menci\xF3n"]
    },
    "teahouse-of-nine-arcs": {
      title: "Pabell\xF3n de t\xE9 de los nueve arcos",
      subtitle: "Nueve aberturas, una sala, cuatro estaciones",
      location: "Kodaikanal, Tamil Nadu",
      client: "Escuela de t\xE9 privada",
      materials: ["Bamb\xFA", "Papel hecho a mano", "Piedra de r\xEDo"],
      summary: "Una sala de t\xE9 cuyos muros son nueve arcos poco profundos, cada uno enmarcando una parte distinta del jard\xEDn y cerrado con una pantalla de papel.",
      story: [
        "Nueve arcos, nueve vistas. La sala es lo bastante peque\xF1a para que los arcos se lean como un \xFAnico recinto festoneado y no como nueve ventanas separadas, pero cada uno est\xE1 a una profundidad distinta, as\xED que el jard\xEDn llega en nueve tonos de verde ligeramente diferentes.",
        "El suelo es una sola losa de piedra de r\xEDo, gastada donde la gente pisa. Pasamos una estaci\xF3n entera decidiendo la altura del antepecho \u2014 42 cm al final \u2014 porque es la altura a la que un invitado sentado ve el musgo pero no la valla."
      ],
      highlights: [
        "Nueve arcos a nueve profundidades, de 12 cm a 40 cm",
        "Las pantallas de papel cierran la sala sin sellarla",
        "Construido por tres carpinteros a lo largo de un invierno de monta\xF1a"
      ],
      awards: ["Premio de Artesan\xEDa en Arquitectura, Chennai, 1995"]
    },
    "cupula-library": {
      title: "Biblioteca C\xFApula",
      subtitle: "Una sala p\xFAblica con una c\xFApula que se puede o\xEDr",
      location: "Puducherry",
      client: "Municipio de Puducherry",
      materials: ["Limecrete", "Terracota", "Teca"],
      summary: "Una biblioteca de barrio organizada en torno a una c\xFApula poco profunda, con terrazas de lectura que suben en espiral por su cara interior.",
      story: [
        "La c\xFApula mide 31 m de di\xE1metro y solo 4 m de flecha \u2014 lo bastante plana para leerse como un techo elevado y no como un monumento. Su cara inferior lleva un revestimiento ac\xFAstico de limecrete prensado con un dibujo tomado de los azulejos del edificio vecino, dos siglos m\xE1s antiguo.",
        "Las terrazas suben por el interior de la c\xFApula en una sola espiral. Se oye pasar una p\xE1gina tres terrazas m\xE1s arriba, algo que los bibliotecarios nos advirtieron y que, un mes despu\xE9s, nos pidieron que no cambi\xE1ramos."
      ],
      highlights: [
        "C\xFApula de limecrete de 31 m, 4 m de flecha, hormigonada in situ sobre un encofrado de tierra perdido",
        "Las terrazas de lectura giran 3,5 vueltas hasta el lucernario",
        "Refrigeraci\xF3n pasiva: la c\xFApula aspira aire por tubos enterrados"
      ],
      awards: ["Premio de Arquitectura P\xFAblica del Sur de la India, 2003"]
    },
    "the-clay-ring": {
      title: "El anillo de barro",
      subtitle: "Doce habitaciones alrededor de un patio de agua",
      location: "Auroville, Cintur\xF3n Verde",
      client: "Casa de hu\xE9spedes privada",
      materials: ["Tierra apisonada", "Cal", "Piedra labrada"],
      summary: "Una peque\xF1a casa de hu\xE9spedes construida como un anillo de doce habitaciones curvas en torno a un patio de agua poco profundo, refrescado por la evaporaci\xF3n y la sombra.",
      story: [
        "Doce habitaciones, sin pasillos, sin puertas que se miren unas a otras. Cada habitaci\xF3n es un segmento del anillo y cada una tiene una forma ligeramente distinta, porque un anillo dividido en doce partes iguales sigue produciendo doce habitaciones desiguales \u2014 un hecho que decidimos disfrutar en lugar de corregir.",
        "El patio contiene 20 cm de agua. Entre abril y octubre baja cuatro grados la temperatura de las habitaciones que lo rodean sin una sola pieza mec\xE1nica. En la estaci\xF3n seca se vac\xEDa y se convierte en el lugar m\xE1s silencioso del edificio."
      ],
      highlights: [
        "Doce habitaciones, doce plantas distintas, un solo anillo",
        "El patio evaporativo refresca el anillo unos 4 \xB0C en verano",
        "Muros de tierra apisonada de 60 cm, hechos con la tierra del lugar"
      ],
      awards: ["Premio Indio de Dise\xF1o Hotelero, 2011"]
    },
    "rotunda-bathhouse": {
      title: "Ba\xF1os Rotonda",
      subtitle: "Un ba\xF1o p\xFAblico construido a partir de tres c\xEDrculos",
      location: "Mahabalipuram, Tamil Nadu",
      client: "Ayuntamiento de Mahabalipuram",
      materials: ["Ladrillo", "Piedra", "Fundici\xF3n"],
      summary: "Tres rotondas entrelazadas \u2014 caliente, templada, fr\xEDa \u2014 que recuperan una tradici\xF3n de ba\xF1o p\xFAblico junto a los antiguos estanques de los templos.",
      story: [
        "Tres c\xEDrculos de tama\xF1os distintos, tangentes entre s\xED, cada uno con su temperatura y su car\xE1cter ac\xFAstico. La sala caliente es peque\xF1a y ruidosa de agua; la fr\xEDa es grande y silenciosa; la templada, entre ambas, es donde la gente habla.",
        "El ladrillo se recuper\xF3 de un ala demolida del mercado vecino, se limpi\xF3 a mano y se coloc\xF3 con la misma trabaz\xF3n. Cerca de un tercio del edificio es, materialmente, otro edificio."
      ],
      highlights: [
        "Tres rotondas tangentes de 9 m, 14 m y 21 m",
        "El 31 % del ladrillo procede de una demolici\xF3n cercana",
        "Todas las piscinas son sin escalones y accesibles en silla de ruedas"
      ],
      awards: ["Premio del Patrimonio Vivo, 2018"]
    },
    "silo-sonata": {
      title: "Sonata de silos",
      subtitle: "Ocho silos de grano, una sala de conciertos",
      location: "Auroville, Zona Industrial",
      client: "Fundaci\xF3n Cultural de Auroville",
      materials: ["Hormig\xF3n armado", "Acero", "Madera recuperada"],
      summary: "Ocho silos de grano en desuso vaciados para convertirse en una sala de conciertos de 900 plazas, conservando los cilindros como sala.",
      story: [
        "Los ocho cilindros se vaciaron en lugar de demolerse. Sus muros pasaron a ser los muros de la sala; los huecos entre ellos, vest\xEDbulos, barras de t\xE9 y escaleras. Solo se a\xF1adieron dos elementos estructurales nuevos, ambos circulares.",
        "El programa ac\xFAstico ped\xEDa una caja de zapatos. Les dimos ocho cilindros y mucha persuasi\xF3n, y tras el primer ensayo los m\xFAsicos preguntaron si se pod\xEDa dejar el hormig\xF3n sin pintar. Se dej\xF3."
      ],
      highlights: [
        "8 cilindros de silo conservados; 0 demolidos",
        "La estructura nueva se limita a dos n\xFAcleos circulares",
        "Tiempo de reverberaci\xF3n de 2,1 s, medido, sin amplificaci\xF3n"
      ],
      awards: ["Premio de Reutilizaci\xF3n Adaptativa, 2022", "Premio de Ac\xFAstica de Salas de Concierto, 2023"]
    },
    "sunroom-for-two": {
      title: "La habitaci\xF3n del sol",
      subtitle: "Una estancia de 34 m\xB2 que sigue al sol",
      location: "Auroville, Tamil Nadu",
      client: "Privado",
      materials: ["Madera laminada encolada", "Aislamiento de fibra de coco", "Revoco de arcilla"],
      summary: "Un estudio de jard\xEDn para dos ilustradoras: una estancia redonda, un escritorio curvo y una ventana que sigue la tarde.",
      story: [
        "Una sola estancia redonda en un jard\xEDn trasero, de 6,6 m de di\xE1metro, con un escritorio curvo que sigue el muro a lo largo de 4 m. La cubierta es un cono poco profundo de madera laminada que se eleva 30 cm en el centro, lo justo para arrastrar el aire caliente hacia arriba y sacarlo por un anillo de peque\xF1as aberturas.",
        "La obra empez\xF3 en enero y debe terminar antes del monz\xF3n. Los clientes han pedido, con raz\xF3n, que se termine primero el escritorio."
      ],
      highlights: [
        "Una estancia de 6,6 m de di\xE1metro, sin esquinas",
        "Escritorio curvo de 4 m en una sola pieza de madera laminada",
        "Muros de fibra de coco con revoco de arcilla, transpirables y reparables"
      ],
      awards: []
    }
  },
  journal: [
    {
      slug: "against-the-right-angle",
      title: "Contra el \xE1ngulo recto",
      body: [
        "Un \xE1ngulo recto no es neutro. Es una decisi\xF3n sobre c\xF3mo se mover\xE1 una persona, d\xF3nde se detendr\xE1 y qu\xE9 podr\xE1 ver sin girar la cabeza. Construimos millones de ellos y luego nos preguntamos por qu\xE9 los edificios parecen papeleo.",
        "Aqu\xED la tierra roja y el monz\xF3n deciden mucho. Un muro recto recibe el sol del mediod\xEDa de lleno; un muro curvo lo deja resbalar. No es una preferencia est\xE9tica, es una cuesti\xF3n de temperatura a las cuatro de la tarde.",
        "Contra lo que estoy, al final, no es contra el \xE1ngulo sino contra la suposici\xF3n. El \xE1ngulo deber\xEDa tener que defenderse, como lo hace una curva."
      ]
    },
    {
      slug: "nine-arcs-nine-depths",
      title: "Nueve arcos, nueve profundidades",
      body: [
        "El pabell\xF3n de t\xE9 me ense\xF1\xF3 que una forma repetida solo es interesante si se repite de manera imperfecta. Nueve arcos id\xE9nticos habr\xEDan sido un diagrama. Nueve arcos a nueve profundidades se convirtieron en una sala.",
        "Construimos tres maquetas a tama\xF1o real en el taller y nos sentamos en cada una una tarde entera. Las diferencias entre ellas iban de 8 a 30 cm. Todo el mundo las distingu\xEDa de inmediato y nadie sab\xEDa decir por qu\xE9. Esa es la escala a la que de verdad se viven los edificios."
      ]
    },
    {
      slug: "what-the-silo-kept",
      title: "Lo que el silo conserv\xF3",
      body: [
        "La reutilizaci\xF3n adaptativa se describe normalmente como un ahorro. Tambi\xE9n es una negociaci\xF3n con un edificio que tiene opiniones. Los silos ten\xEDan muros de 400 mm y ninguna ventana, y todos nuestros primeros esquemas intentaban suavizarlos.",
        "Los m\xFAsicos lo zanjaron. Se metieron en los cilindros vac\xEDos, cantaron un acorde y nos pidieron que dej\xE1ramos el hormig\xF3n en paz. La sala final conserva un 71 % del material original en volumen, y las partes que a\xF1adimos son lo m\xE1s silencioso de la sala."
      ]
    },
    {
      slug: "notes-on-a-round-house",
      title: "Notas sobre una casa redonda",
      body: [
        "Todo el mundo te advierte por los muebles. S\xED, una estancia redonda es inc\xF3moda para un aparador. Pero una estancia redonda es generosa con una cama, una estera, una silla y alguien leyendo a la sombra, que es casi todo para lo que sirve una casa aqu\xED.",
        "La dificultad real es la puerta. En una curva, hay que convencer al marco de que sea recto, o engrosar todo el muro para recibirlo. En Casa Curva engrosamos el muro e hicimos de las jambas asientos."
      ]
    }
  ]
};

// src/i18n/it.ts
var it = {
  site: {
    name: "Atmarati Architects",
    tagline: "Pierre Elouard \xB7 architetto",
    email: "contact@atmarati.example",
    phone: "+91 413 000 0000",
    phoneHref: "+914****0000"
  },
  a11y: {
    skip: "Vai al contenuto",
    mainNav: "Principale",
    langNav: "Lingua",
    brandHome: "Atmarati Architects \u2014 pagina iniziale",
    themeToDark: "Passa al tema scuro",
    themeToLight: "Passa al tema chiaro",
    breadcrumb: "Percorso di navigazione",
    moreProjects: "Altri progetti",
    filterGroup: "Filtra per tipo di edificio",
    filterForm: "Filtra i progetti",
    currentLanguage: "Lingua attuale"
  },
  nav: { work: "Opere", studio: "Studio", journal: "Diario", contact: "Contatti" },
  footer: {
    note: "Lo studio di Pierre Elouard, ad Auroville dal 1972: edifici in terra, calce e legno, disegnati in curve per il clima del Tamil Nadu.",
    studioHeading: "Studio",
    workLink: "Opere",
    aboutLink: "Lo studio",
    journalLink: "Diario",
    enquiries: "Richieste",
    contactHeading: "Contatti",
    address: "Atmarati Architects, Auroville 605101, Tamil Nadu, India",
    legal: (year) => `\xA9 ${year} Atmarati Architects. Sito dimostrativo \u2014 i progetti, i committenti e i premi mostrati sono di fantasia.`,
    backToTop: "Torna in alto"
  },
  home: {
    eyebrow: "Auroville, India \xB7 dal 1972",
    titleBefore: "Cinquant\u2019anni di edifici che ",
    titleEm: "si curvano",
    titleAfter: " sotto il sole del Tamil Nadu.",
    lede: "Pierre Elouard \xE8 arrivato ad Auroville nel 1972 e non se n\u2019\xE8 pi\xF9 andato. Da allora disegna stanze come cerchi, archi e muri continui \u2014 non perch\xE9 gli angoli siano sbagliati, ma perch\xE9 una curva custodisce l\u2019ombra, il monsone e la conversazione meglio di un quadrato.",
    ctaWork: "Guardate le opere",
    ctaContact: "Iniziamo a parlarne",
    stats: {
      built: "Costruiti",
      builtValue: (n) => `${n} progetti`,
      boards: "Sul tavolo",
      boardsValue: (n) => `${n} in corso`,
      sites: "Luoghi",
      drawn: "Disegnati",
      drawnValue: (total) => `${total} m\xB2`
    },
    selected: {
      eyebrow: "Opere scelte",
      title: "Tre stanze per cui vale la camminata",
      lede: "Ogni progetto qui sotto nasce dalla stessa domanda iniziale: quale forma vogliono davvero questo terreno, questa luce e queste persone?",
      all: (n) => `Tutti i ${n} progetti`
    },
    approach: {
      eyebrow: "Metodo",
      title: "Tre abitudini dello studio",
      principles: [
        {
          title: "Disegna prima il terreno",
          body: "Partiamo dal baniano, dalla pendenza, dal vento del monsone, dalla finestra del vicino. La pianta \xE8 una risposta, non un modello \u2014 per questo nessuno dei nostri edifici condivide il profilo di un altro."
        },
        {
          title: "Una curva deve guadagnarsi il suo posto",
          body: "Una curva che non spiega nulla \xE8 un quadrato con le buone maniere. Ogni arco del nostro lavoro risale all\u2019ombra, al movimento dell\u2019aria, all\u2019acustica o alla struttura \u2014 e disegniamo volentieri un muro dritto quando \xE8 la risposta onesta."
        },
        {
          title: "Costruire con ci\xF2 che c\u2019\xE8 gi\xE0",
          body: "Terra rossa dallo scavo, calce del Tamil Nadu, mattoni dall\u2019ala demolita, le travi di un capannone che nessuno vuole buttare gi\xF9. Il riuso non \xE8 un vincolo che sopportiamo: di solito \xE8 l\u2019idea migliore dell\u2019edificio."
        }
      ]
    },
    quote: "Una stanza rotonda \xE8 generosa con un letto, una stuoia, una sedia e una persona che legge all\u2019ombra \u2014 cio\xE8 con quasi tutto ci\xF2 per cui serve una casa in questo clima.",
    quoteFooter: "Pierre Elouard, dal diario",
    journal: {
      eyebrow: "Diario",
      title: "Appunti dal tavolo da disegno",
      readMinutes: (n) => `${n} min di lettura`,
      readAll: "Leggete il diario"
    },
    cta: {
      title: "Avete un terreno con un angolo scomodo?",
      lede: "Di solito \xE8 l\xEC che sta la stanza migliore. Raccontatecelo \u2014 rispondiamo a ogni richiesta entro una settimana.",
      button: "Scrivete allo studio"
    },
    planLabel: (title) => `Pianta generata di ${title}`
  },
  projects: {
    eyebrow: "Opere",
    title: "Ogni edificio, e la forma che ha reclamato",
    lede: (total) => `${total} progetti, dal 1979 a oggi, tutti in Tamil Nadu e ad Auroville. Filtrate per tipo di edificio, oppure cercate un luogo, un materiale o una parola che vi incuriosisce.`,
    searchLabel: "Cerca nei progetti",
    searchPlaceholder: "Auroville, terra, cortile\u2026",
    searchButton: "Cerca",
    sortLabel: "Ordina per",
    apply: "Applica",
    allTypes: "Tutti i tipi",
    showingPrefix: "Mostrati ",
    showingMiddle: (total) => ` di ${total} progetti`,
    showingFor: (q) => ` per \xAB${q}\xBB`,
    showingIn: (type) => ` in ${type}`,
    noneFor: (q) => `Nessun progetto corrisponde a \xAB${q}\xBB.`,
    noneFilters: "Nessun progetto corrisponde a questi filtri.",
    emptyTitle: "Niente si curva ancora cos\xEC.",
    emptyBody: "Provate una ricerca pi\xF9 ampia, oppure cancellate i filtri e guardate tutto.",
    clearFilters: "Cancella i filtri",
    cardLabel: (title) => `Pianta di ${title}`,
    disclaimer: "I progetti mostrati su questo sito sono contenuti dimostrativi. Le opere reali di Pierre Elouard comprendono Recueillement, Courage, l\u2019auditorium dell\u2019Alliance fran\xE7aise e edifici scolastici."
  },
  project: {
    facts: {
      client: "Committente",
      location: "Luogo",
      year: "Anno",
      status: "Stato",
      area: "Superficie",
      materials: "Materiali",
      awards: "Riconoscimenti"
    },
    asideTitle: "Ci\xF2 che i disegni dovevano risolvere",
    previous: "Precedente",
    next: "Successivo",
    moreEyebrow: "Altro nello stesso spirito",
    moreTitle: (type) => `Altre opere di tipo ${type.toLowerCase()}`,
    caption: (title, year) => `Pianta generata \u2014 ${title}, ${year}. Non in scala.`,
    planLabel: (title) => `Pianta di ${title}`,
    disclaimer: "Contenuto dimostrativo: questo progetto \xE8 di fantasia. Le opere reali di Pierre Elouard comprendono Recueillement, Courage, l\u2019auditorium dell\u2019Alliance fran\xE7aise e edifici scolastici."
  },
  studio: {
    eyebrow: "Studio",
    title: "Pierre Elouard",
    lede: "Architetto e costruttore autodidatta \xB7 Auroville, India",
    portraitCaption: "Pierre Elouard \xB7 Auroville",
    bioHeading: "Pierre Elouard",
    bio: [
      "Da pi\xF9 di cinquant\u2019anni Pierre Elouard contribuisce a dare forma ad Auroville, la citt\xE0 internazionale sperimentale del Tamil Nadu dedicata all\u2019unit\xE0 umana.",
      "Arrivato dalla Francia nei primi anni di Auroville, trov\xF2 un altopiano arido ed eroso. Senza alcuna formazione da architetto, impar\xF2 come si costruisce Auroville stessa: facendo. Negli anni Settanta, nei primi cantieri, costru\xEC le prime case di Auromod\xE8le sotto la direzione di Roger Anger, architetto capo di Auroville. Con Cristo e altri fond\xF2 uno dei primi servizi di costruzione della comunit\xE0, che realizz\xF2 case, scuole e laboratori. Ogni progetto gli insegnava qualcosa di nuovo. Alla fine degli anni Ottanta era diventato il principale costruttore di Auroville: guidava una squadra di 250 artigiani e aveva realizzato quasi tutti i grandi edifici della citt\xE0. Pass\xF2 poi dalla costruzione alla progettazione.",
      "Avendo imparato con le mani, Pierre ha sempre pensato che un buon edificio cominci da un rapporto consapevole con la materia. Ha passato decenni a trasmettere quel sapere. Ha formato muratori, falegnami ed elettricisti della regione, e si \xE8 battuto per la creazione di una scuola tecnica ad Auroville. Molti giovani architetti hanno imparato il mestiere nei suoi cantieri, come lui aveva imparato il suo.",
      "La sua opera comprende Auroville e Puducherry: case private come Recueillement, abitazioni comunitarie come Courage, l\u2019auditorium dell\u2019Alliance fran\xE7aise nel parco di Maison Bellocq e edifici scolastici per i bambini della regione. Con il suo studio, Atmarati Architects, continua a progettare edifici adatti al clima dell\u2019India del Sud, che valorizzano il saper fare locale e lo spirito dei luoghi.",
      "Dopo mezzo secolo, la vita di Pierre si confonde con la storia costruita di Auroville. Poche persone hanno fatto altrettanto per trasformare una visione sulla carta in una citt\xE0 dove si vive davvero."
    ],
    signoff: "Atmarati Architects \xB7 Auroville",
    historyEyebrow: "Percorso",
    historyTitle: "Cinquant\u2019anni di cantieri",
    timeline: [
      { year: "anni 1970", text: "Le prime case di Auromod\xE8le, sotto la direzione di Roger Anger, architetto capo di Auroville." },
      { year: "anni 1970", text: "Con Cristo e altri fonda uno dei primi servizi di costruzione della comunit\xE0: case, scuole, laboratori." },
      { year: "fine anni 1980", text: "Principale costruttore di Auroville: 250 artigiani e quasi tutti i grandi edifici della citt\xE0." },
      { year: "anni 1990", text: "Passa dalla costruzione alla progettazione; forma muratori, falegnami ed elettricisti della regione." },
      { year: "oggi", text: "Con Atmarati Architects progetta edifici adatti al clima dell\u2019India del Sud e attenti al saper fare locale." }
    ],
    transmissionEyebrow: "Trasmissione",
    transmissionTitle: "Ci\xF2 che si trasmette",
    transmission: [
      "Ha formato muratori, falegnami ed elettricisti della regione.",
      "Si \xE8 battuto per la creazione di una scuola tecnica ad Auroville.",
      "Molti giovani architetti hanno imparato il mestiere nei suoi cantieri."
    ],
    workWith: "Lavorate con lo studio",
    statsEyebrow: "Lo studio in cifre",
    statsTitle: "Ci\xF2 che si pu\xF2 affermare",
    stats: [
      { label: "Anni ad Auroville", value: "53" },
      { label: "Artigiani nel periodo di punta", value: "250" },
      { label: "Citt\xE0", value: "Auroville e Puducherry" },
      { label: "Studio", value: "Atmarati Architects" }
    ],
    fineprint: "Dati tratti dal percorso di Pierre Elouard ad Auroville; nulla \xE8 stimato.",
    portraitLabel: "Disegno circolare astratto usato come ritratto dello studio"
  },
  journal: {
    eyebrow: "Diario",
    title: "Appunti dal tavolo da disegno",
    lede: "Brevi testi sulle curve, sul monsone e sulle ragioni che un edificio porta a proprio favore.",
    readMinutes: (n) => `${n} min di lettura`,
    ctaTitle: "Preferite parlarne a voce?",
    ctaLede: "Rispondiamo alle lettere, e rispondiamo sul serio.",
    ctaButton: "Scrivete allo studio"
  },
  contact: {
    eyebrow: "Richieste",
    title: "Raccontateci il terreno",
    lede: "Pi\xF9 siete precisi \u2014 una pendenza, un albero, una stanza che non ha mai funzionato \u2014 meglio possiamo rispondere. Rispondiamo a ogni richiesta entro una settimana, comprese quelle che non possiamo accettare.",
    fields: {
      name: "Nome",
      email: "Email",
      organisation: "Organizzazione",
      projectType: "Tipo di progetto",
      budget: "Budget",
      message: "Il progetto",
      consent: "Permesso di rispondere"
    },
    optional: "(facoltativo)",
    chooseOne: "Scegliete\u2026",
    budgetUndefined: "Preferisco non dirlo ora",
    consentLabel: "Acconsento che Atmarati Architects mi risponda via email in merito a questa richiesta.",
    messageCount: (n) => `${n} / 2000 caratteri`,
    submit: "Invia la richiesta",
    fineprint: "Conserviamo la vostra richiesta per rispondervi, e nulla di pi\xF9. Nessuna newsletter, nessun tracciamento.",
    asideDirect: "Oppure scrivete direttamente",
    asideHours: "Orari dello studio",
    asideHoursText: "Da luned\xEC a gioved\xEC, 09:00 \u2013 18:00 IST. Visite su appuntamento; la mensola dei modelli vale il viaggio.",
    asideNext: "Cosa succede dopo",
    steps: [
      "La leggiamo e rispondiamo entro una settimana.",
      "Se il progetto \xE8 adatto, una chiamata e una visita al terreno \u2014 senza compenso.",
      "Se non lo \xE8, ve lo diciamo e vi indichiamo chi \xE8 messo meglio di noi."
    ],
    errorSummaryForm: "La richiesta non \xE8 stata inviata",
    errorSummaryFields: (n) => `Controllate ${n} ${n === 1 ? "campo" : "campi"}`,
    thankYouTitle: "Grazie \u2014 la vostra richiesta \xE8 arrivata",
    thankYouLede: (reference) => `Riferimento ${reference}. Rispondiamo a ogni richiesta entro una settimana, di solito prima. Se dovete aggiungere qualcosa, rispondete all\u2019email di conferma o citate il riferimento qui sopra.`,
    thankYouCta: "Intanto guardate le opere",
    thankYouBack: "Tornate allo studio",
    projectTypes: {
      house: "Nuova casa",
      renovation: "Ristrutturazione",
      reuse: "Riuso adattivo",
      civic: "Civico o culturale",
      hospitality: "Ospitalit\xE0",
      competition: "Concorso o ricerca"
    },
    budgets: {
      under100: "Meno di 100 k\u20AC",
      "100to250": "100 k\u20AC \u2013 250 k\u20AC",
      "250to750": "250 k\u20AC \u2013 750 k\u20AC",
      over750: "750 k\u20AC e oltre",
      undefined: "Non ancora definito"
    },
    honeypotLabel: "Lasciate vuoto questo campo"
  },
  form: {
    errors: {
      name: "Indicate il vostro nome \u2014 almeno 2 caratteri.",
      nameLong: "Il nome supera gli 80 caratteri.",
      email: "Questo indirizzo email non sembra corretto.",
      emailMissing: "Indicate un indirizzo email.",
      organisation: "Mantenete il nome dell\u2019organizzazione sotto i 120 caratteri.",
      projectType: "Scegliete il tipo di progetto.",
      message: "Ancora qualche parola \u2014 almeno 20 caratteri.",
      messageLong: "Mantenete il messaggio sotto i 2000 caratteri.",
      consent: "Confermate che possiamo rispondervi.",
      expired: "Questo modulo \xE8 scaduto. Inviate di nuovo la richiesta \u2014 il testo qui sotto \xE8 conservato.",
      tooMany: (minutes) => `Troppe richieste da questa connessione. Riprovate tra ${minutes} minuti.`,
      rateLimited: (minutes) => `Lo studio ha ricevuto diverse richieste da questa connessione. Riprovate tra ${minutes} minuti, oppure scrivete direttamente a contact@atmarati.example.`,
      bodyTooLarge: "Il messaggio era troppo lungo per essere inviato. Mantenetelo sotto i 2000 caratteri.",
      badBody: "Il modulo non \xE8 stato letto. Riprovate."
    }
  },
  errors: {
    notFoundTitle: "Questa pagina non ha una pianta",
    notFoundLede: "L\u2019indirizzo richiesto non fa parte dell\u2019edificio. Potrebbe essere stato rinominato, oppure il disegno potrebbe non essere mai esistito.",
    notFoundCta: "Sfogliate i progetti",
    serverTitle: "Qualcosa non ha funzionato da parte nostra",
    serverLede: "La pagina non \xE8 stata disegnata. Se stavate inviando la richiesta, nulla di ci\xF2 che avete scritto \xE8 andato perduto \u2014 riprovate, oppure scrivete a contact@atmarati.example.",
    serverCta: "Tornate allo studio",
    serverSecondary: "Scriveteci invece",
    backHome: "Tornate allo studio"
  },
  typologies: {
    residential: "Residenziale",
    cultural: "Culturale",
    civic: "Civico",
    hospitality: "Ospitalit\xE0",
    reuse: "Riuso adattivo"
  },
  statuses: {
    completed: "Completato",
    inProgress: "In costruzione"
  },
  sorts: {
    "year-desc": "Pi\xF9 recenti",
    "year-asc": "Pi\xF9 vecchi",
    "area-desc": "Pi\xF9 grandi",
    "area-asc": "Pi\xF9 piccoli",
    "title-asc": "A\u2013Z"
  },
  meta: {
    home: {
      title: "Atmarati Architects",
      description: "Pierre Elouard, architetto ad Auroville dal 1972: edifici in terra e calce, disegnati come cerchi, archi e muri continui."
    },
    projects: {
      title: "Opere",
      description: "Progetti scelti di Atmarati Architects, ad Auroville e in tutto il Tamil Nadu."
    },
    project: (title, summary) => ({ title, description: summary }),
    studio: {
      title: "Studio",
      description: "Pierre Elouard, architetto e costruttore autodidatta, ad Auroville da pi\xF9 di cinquant\u2019anni."
    },
    journal: {
      title: "Diario",
      description: "Brevi testi sulle curve, sul monsone e sulle ragioni che un edificio porta a proprio favore."
    },
    contact: {
      title: "Richieste",
      description: "Scrivete ad Atmarati Architects per un terreno, un programma o una stanza che non ha mai funzionato."
    },
    thankYou: { title: "Grazie", description: "La vostra richiesta \xE8 arrivata allo studio." },
    notFound: { title: "Pagina non trovata", description: "Questa pagina non esiste." },
    serverError: { title: "Errore del server", description: "Qualcosa non ha funzionato." },
    expired: { title: "Modulo scaduto", description: "Inviate di nuovo la richiesta." },
    invalid: { title: "Controllate il modulo", description: "Alcuni dati richiedono attenzione." },
    notSent: { title: "Richiesta non inviata", description: "Controllate il modulo." },
    tooMany: { title: "Troppe richieste", description: "Attendete prima di riprovare." }
  }
};

// src/i18n/it-content.ts
var itContent = {
  projects: {
    "casa-curva": {
      title: "Casa Curva",
      subtitle: "Una casa che tiene il giardino come una mano a coppa",
      location: "Auroville, Tamil Nadu",
      client: "Privato",
      materials: ["Terra battuta", "Intonaco di calce", "Teak di recupero"],
      summary: "Una casa a un piano disegnata come un\u2019unica curva continua intorno a un baniano, cos\xEC che ogni stanza si apra due volte: all\u2019ombra e al sole.",
      story: [
        "Il programma era dei pi\xF9 comuni \u2014 una casa per due persone e molti libri \u2014 ma il terreno chiedeva altro. Scendeva verso ovest con un vecchio baniano al centro, e una pianta rettangolare avrebbe significato abbattere l\u2019albero o costruire un corridoio accanto. Cos\xEC la casa \xE8 diventata una mezzaluna, e l\u2019albero il centro della pianta.",
        "I muri sono in terra battuta ricavata dallo scavo, mescolata con un po\u2019 di calce e lasciata senza sigillante, cos\xEC le stanze cambiano leggermente colore con il monsone. Nulla in questa casa si incontra ad angolo retto tranne le librerie, che i committenti hanno voluto e che, alla fine, sembrano piacevolmente ostinate contro tutta quella curvatura."
      ],
      highlights: [
        "Un unico muro di terra battuta, lungo 41 m, gettato in nove strati",
        "Ogni stanza si apre sul cortile e su un giardino esterno",
        "Nessun corridoio: il percorso \xE8 la parte pi\xF9 larga della curva"
      ],
      awards: ["Premio regionale per l\u2019edilizia in terra, 1981"]
    },
    "paviljoen-rond": {
      title: "Padiglione Rotondo",
      subtitle: "Una sala di lettura senza angoli in cui sedersi",
      location: "Auroville, Zona Internazionale",
      client: "Biblioteca di quartiere di Auroville",
      materials: ["Casuarina", "Vetro colato", "Pannelli di cocco"],
      summary: "Una sala pubblica di lettura circolare, costruita come un unico anello di costole di casuarina con un oculo vetrato al centro.",
      story: [
        "Il padiglione \xE8 un anello di 22 m di diametro, con un\u2019apertura di 6 m in sommit\xE0. In una giornata grigia la luce arriva come un cilindro morbido; nella stagione secca si sposta sul pavimento come un orologio lento. Le costole sono state ricavate da casuarine abbattute nella Cintura Verde e montate in undici giorni senza gru.",
        "Le sedute seguono il muro in una panca lunga e ininterrotta. Non c\u2019\xE8 un posto ovvio per stare soli, ed era voluto: le bibliotecarie volevano una stanza in cui leggere in pubblico sembrasse compagnia e non esposizione."
      ],
      highlights: [
        "38 costole di legno, ognuna di lunghezza diversa, da alberi abbattuti sul posto",
        "Acustica calibrata con un soffitto di cocco che assorbe il registro medio",
        "Si smonta su sei carri \u2014 il terreno \xE8 concesso solo per vent\u2019anni"
      ],
      awards: ["Premio indiano del legno, 1988 \u2014 menzione"]
    },
    "teahouse-of-nine-arcs": {
      title: "Padiglione del t\xE8 dei nove archi",
      subtitle: "Nove aperture, una stanza, quattro stagioni",
      location: "Kodaikanal, Tamil Nadu",
      client: "Scuola privata del t\xE8",
      materials: ["Bamb\xF9", "Carta fatta a mano", "Pietra di fiume"],
      summary: "Una sala da t\xE8 le cui pareti sono nove archi bassi, ognuno inquadra una parte diversa del giardino e ognuno si chiude con un pannello di carta.",
      story: [
        "Nove archi, nove viste. La stanza \xE8 abbastanza piccola perch\xE9 gli archi si leggano come un unico recinto smerlato e non come nove finestre separate, ma ognuno \xE8 posto a una profondit\xE0 diversa, cos\xEC il giardino arriva in nove sfumature di verde leggermente differenti.",
        "Il pavimento \xE8 un\u2019unica lastra di pietra di fiume, consumata dove si passa. Abbiamo passato una stagione a decidere l\u2019altezza del davanzale \u2014 42 cm alla fine \u2014 perch\xE9 \xE8 l\u2019altezza alla quale un ospite seduto vede il muschio ma non la recinzione."
      ],
      highlights: [
        "Nove archi a nove profondit\xE0, da 12 cm a 40 cm",
        "I pannelli di carta chiudono la stanza senza sigillarla",
        "Costruito da tre falegnami in un inverno di collina"
      ],
      awards: ["Premio Artigianato in architettura, Chennai, 1995"]
    },
    "cupula-library": {
      title: "Biblioteca C\xFApula",
      subtitle: "Una sala civica con una cupola che si sente",
      location: "Puducherry",
      client: "Municipio di Puducherry",
      materials: ["Calcestruzzo di calce", "Terracotta", "Teak"],
      summary: "Una biblioteca di quartiere organizzata intorno a una cupola bassa, con terrazze di lettura che salgono a spirale sulla sua superficie interna.",
      story: [
        "La cupola ha 31 m di diametro e solo 4 m di freccia \u2014 abbastanza bassa da leggersi come un soffitto sollevato e non come un monumento. Il suo intradosso porta un rivestimento acustico in calcestruzzo di calce, impresso con un motivo ripreso dalle piastrelle dell\u2019edificio accanto, pi\xF9 vecchio di due secoli.",
        "Le terrazze salgono all\u2019interno della cupola in un\u2019unica spirale. Si sente voltare una pagina tre terrazze pi\xF9 in alto, cosa che le bibliotecarie ci avevano segnalato e che, dopo un mese, ci hanno chiesto di non cambiare."
      ],
      highlights: [
        "Cupola in calcestruzzo di calce di 31 m, alta 4 m, gettata su una centina di terra temporanea",
        "Le terrazze di lettura compiono 3,5 giri fino alla lanterna",
        "Raffrescamento passivo: la cupola aspira aria attraverso tubi interrati"
      ],
      awards: ["Premio di architettura civile dell\u2019India del Sud, 2003"]
    },
    "the-clay-ring": {
      title: "L\u2019anello di terra",
      subtitle: "Dodici stanze intorno a un cortile d\u2019acqua",
      location: "Auroville, Cintura Verde",
      client: "Casa per ospiti privata",
      materials: ["Terra battuta", "Calce", "Pietra tagliata"],
      summary: "Una piccola casa per ospiti costruita come anello di dodici stanze curve intorno a un cortile d\u2019acqua basso, raffrescata da evaporazione e ombra.",
      story: [
        "Dodici stanze, nessun corridoio, nessuna porta che guarda un\u2019altra porta. Ogni stanza \xE8 un segmento dell\u2019anello e ognuna ha una forma leggermente diversa, perch\xE9 un anello diviso in dodici parti uguali produce comunque dodici stanze disuguali \u2014 un fatto che abbiamo scelto di goderci invece di correggere.",
        "Il cortile contiene 20 cm d\u2019acqua. Tra aprile e ottobre abbassa di quattro gradi la temperatura delle stanze intorno senza un solo elemento meccanico. Nella stagione secca viene svuotato e diventa il luogo pi\xF9 silenzioso dell\u2019edificio."
      ],
      highlights: [
        "Dodici stanze, dodici piante diverse, un solo anello",
        "Il cortile evaporativo raffresca l\u2019anello di circa 4 \xB0C in estate",
        "Muri in terra battuta di 60 cm, fatti con la terra del sito"
      ],
      awards: ["Premio indiano di design per l\u2019ospitalit\xE0, 2011"]
    },
    "rotunda-bathhouse": {
      title: "Bagni Rotonda",
      subtitle: "Un bagno pubblico costruito con tre cerchi",
      location: "Mahabalipuram, Tamil Nadu",
      client: "Citt\xE0 di Mahabalipuram",
      materials: ["Mattone", "Pietra", "Ghisa"],
      summary: "Tre rotonde che si intrecciano \u2014 calda, tiepida, fredda \u2014 per riportare in vita una tradizione di bagno pubblico accanto alle antiche vasche del tempio.",
      story: [
        "Tre cerchi di dimensioni diverse, tangenti tra loro, ognuno con la propria temperatura e il proprio carattere acustico. La stanza calda \xE8 piccola e rumorosa d\u2019acqua; quella fredda \xE8 grande e silenziosa; quella tiepida, in mezzo, \xE8 dove la gente parla.",
        "I mattoni provengono dall\u2019ala demolita del mercato vicino, puliti a mano e posati con lo stesso apparecchio. Circa un terzo dell\u2019edificio \xE8, materialmente, un altro edificio."
      ],
      highlights: [
        "Tre rotonde tangenti di 9 m, 14 m e 21 m",
        "Il 31 % della muratura viene da una demolizione vicina",
        "Tutte le vasche sono senza gradini e accessibili in carrozzina"
      ],
      awards: ["Premio del patrimonio vivente, 2018"]
    },
    "silo-sonata": {
      title: "Sonata dei silos",
      subtitle: "Otto silos per il grano, una sala da concerto",
      location: "Auroville, Zona Industriale",
      client: "Fondazione culturale di Auroville",
      materials: ["Cemento armato", "Acciaio", "Legno di recupero"],
      summary: "Otto silos per il grano in disuso svuotati per diventare una sala da concerto da 900 posti, conservando i cilindri come stanza stessa.",
      story: [
        "Gli otto cilindri sono stati svuotati invece che demoliti. Le loro pareti sono diventate le pareti della sala; gli spazi tra loro, foyer, banconi del t\xE8 e scale. Sono stati aggiunti solo due nuovi elementi strutturali, entrambi circolari.",
        "Il programma acustico chiedeva una scatola rettangolare. Abbiamo offerto otto cilindri e molta persuasione, e dopo la prima prova i musicisti hanno chiesto se il cemento potesse restare non verniciato. \xC8 rimasto cos\xEC."
      ],
      highlights: [
        "8 cilindri conservati; 0 demoliti",
        "Nuova struttura limitata a due nuclei circolari",
        "Tempo di riverbero 2,1 s, misurato, senza amplificazione"
      ],
      awards: ["Premio per il riuso adattivo, 2022", "Premio acustica per sale da concerto, 2023"]
    },
    "sunroom-for-two": {
      title: "La stanza del sole",
      subtitle: "Una stanza di 34 m\xB2 che segue il sole",
      location: "Auroville, Tamil Nadu",
      client: "Privato",
      materials: ["Legno lamellare", "Isolamento in cocco", "Intonaco di argilla"],
      summary: "Uno studio da giardino per due illustratori: una stanza rotonda, una scrivania curva e una finestra che segue il pomeriggio.",
      story: [
        "Un\u2019unica stanza rotonda in un giardino sul retro, 6,6 m di diametro, con una scrivania curva che segue il muro per 4 m. Il tetto \xE8 un cono basso in legno lamellare che si solleva di 30 cm al centro, quanto basta per tirare l\u2019aria calda verso l\u2019alto e fuori attraverso un anello di piccole aperture.",
        "I lavori sono iniziati a gennaio e dovrebbero finire prima del monsone. I committenti hanno chiesto, ragionevolmente, che la scrivania sia completata per prima."
      ],
      highlights: [
        "Una stanza di 6,6 m di diametro, senza angoli",
        "Scrivania curva di 4 m in un unico pezzo lamellare",
        "Pareti in cocco con intonaco di argilla, traspiranti e riparabili"
      ],
      awards: []
    }
  },
  journal: [
    {
      slug: "against-the-right-angle",
      title: "Contro l\u2019angolo retto",
      body: [
        "Un angolo retto non \xE8 neutro. \xC8 una decisione su come una persona si muover\xE0, dove si fermer\xE0 e cosa riuscir\xE0 a vedere senza girare la testa. Ne costruiamo milioni e poi ci chiediamo perch\xE9 gli edifici sembrino pratiche d\u2019ufficio.",
        "Qui la terra rossa e il monsone decidono molto. Un muro dritto prende il sole di mezzogiorno in faccia; un muro curvo lo lascia scivolare. Non \xE8 una preferenza estetica, \xE8 una questione di temperatura alle quattro del pomeriggio.",
        "Ci\xF2 contro cui sono, alla fine, non \xE8 l\u2019angolo ma la presunzione. L\u2019angolo dovrebbe dover argomentare a proprio favore, come fa una curva."
      ]
    },
    {
      slug: "nine-arcs-nine-depths",
      title: "Nove archi, nove profondit\xE0",
      body: [
        "Il padiglione del t\xE8 mi ha insegnato che una forma ripetuta \xE8 interessante solo se ripetuta in modo imperfetto. Nove archi identici sarebbero stati un diagramma. Nove archi a nove profondit\xE0 sono diventati una stanza.",
        "Abbiamo costruito tre modelli a grandezza naturale in laboratorio e ci siamo seduti in ognuno per un pomeriggio. Le differenze tra loro andavano da 8 a 30 cm. Tutti sapevano distinguerli subito, e nessuno sapeva dire perch\xE9. \xC8 questa la scala alla quale gli edifici si vivono davvero."
      ]
    },
    {
      slug: "what-the-silo-kept",
      title: "Ci\xF2 che il silo ha conservato",
      body: [
        "Il riuso adattivo viene di solito descritto come un risparmio. \xC8 anche una trattativa con un edificio che ha opinioni. I silos avevano pareti di 400 mm e nessuna finestra, e ogni nostro primo schema cercava di ammorbidirli.",
        "Sono stati i musicisti a decidere. Sono entrati nei cilindri vuoti, hanno cantato un accordo e ci hanno chiesto di lasciare in pace il cemento. La sala finale \xE8 per il 71 % materia originale in volume, e le parti che abbiamo aggiunto sono le cose pi\xF9 silenziose della stanza."
      ]
    },
    {
      slug: "notes-on-a-round-house",
      title: "Appunti su una casa rotonda",
      body: [
        "Tutti vi mettono in guardia sui mobili. S\xEC, una stanza rotonda \xE8 scomoda per una credenza. Ma una stanza rotonda \xE8 generosa con un letto, una stuoia, una sedia e una persona che legge all\u2019ombra, che \xE8 quasi tutto ci\xF2 per cui serve una casa qui.",
        "La vera difficolt\xE0 \xE8 la porta. In una curva, il telaio della porta deve essere convinto a essere dritto, oppure tutto il muro deve ispessirsi per accoglierlo. A Casa Curva abbiamo ispessito il muro e trasformato gli stipi in sedili."
      ]
    }
  ]
};

// src/i18n/index.ts
var PACKS = {
  fr: { strings: fr, content: frContent },
  en: { strings: en, content: enContent },
  es: { strings: es, content: esContent },
  it: { strings: it, content: itContent }
};
function packFor(locale) {
  return PACKS[locale] ?? PACKS.fr;
}
function formatDate(iso, locale) {
  const date2 = /* @__PURE__ */ new Date(`${iso}T00:00:00Z`);
  return date2.toLocaleDateString(DATE_LOCALE[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
}
function formatNumber(value, locale) {
  return value.toLocaleString(DATE_LOCALE[locale]);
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
var iconSun = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.9 1.9M16.7 16.7l1.9 1.9M18.6 5.4l-1.9 1.9M7.3 16.7l-1.9 1.9"/></svg>`;
var iconMoon = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4Z"/></svg>`;
function layout({ ctx, meta, nonce, body, page }) {
  const { s, links, alternates, locale, origin } = ctx;
  const title = page === "home" ? `${s.site.name} \u2014 ${s.site.tagline}` : `${meta.title} \u2014 ${s.site.name}`;
  const nav = [
    { href: links.projects, label: s.nav.work, key: "projects" },
    { href: links.studio, label: s.nav.studio, key: "studio" },
    { href: links.journal, label: s.nav.journal, key: "journal" },
    { href: links.contact, label: s.nav.contact, key: "contact" }
  ];
  const isCurrent = (key) => {
    if (key === "projects") return page === "projects" || page === "project";
    return page === key;
  };
  return html`<!doctype html>
<html lang="${LOCALE_TAG[locale]}" data-theme="auto">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${title}</title>
<meta name="description" content="${meta.description}" />
<link rel="canonical" href="${origin}${alternates[locale]}" />
${LOCALES.map(
    (alt) => html`<link rel="alternate" hreflang="${LOCALE_TAG[alt]}" href="${origin}${alternates[alt]}" />
`
  )}
<link rel="alternate" hreflang="x-default" href="${origin}${alternates.fr}" />
<meta name="color-scheme" content="light dark" />
<meta name="theme-color" content="#f7f1e8" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#141210" media="(prefers-color-scheme: dark)" />
${meta.noindex ? raw('<meta name="robots" content="noindex" />') : ""}
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${s.site.name}" />
<meta property="og:title" content="${meta.title}" />
<meta property="og:description" content="${meta.description}" />
<meta property="og:image" content="${origin}/assets/og.svg" />
<meta property="og:url" content="${origin}${alternates[locale]}" />
<meta property="og:locale" content="${LOCALE_TAG[locale]}" />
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
<a class="skip-link" href="#main">${s.a11y.skip}</a>
<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="${links.home}" aria-label="${s.a11y.brandHome}">
      <span class="brand-mark" aria-hidden="true"><span></span></span>
      <span class="brand-text">
        <span class="brand-name">${s.site.name}</span>
        <span class="brand-sub">${s.site.tagline}</span>
      </span>
    </a>
    <div class="header-tools">
      <nav class="nav" id="site-nav" aria-label="${s.a11y.mainNav}">
        <ul class="nav-list">
          ${nav.map(
    (item) => html`<li><a class="nav-link" href="${item.href}"${isCurrent(item.key) ? raw(' aria-current="page"') : ""}>${item.label}</a></li>`
  )}
        </ul>
      </nav>
      <nav class="lang" aria-label="${s.a11y.langNav}">
        <ul class="lang-list">
          ${LOCALES.map(
    (alt) => html`<li><a class="lang-link${alt === locale ? " is-active" : ""}" href="${alternates[alt]}" hreflang="${LOCALE_TAG[alt]}" lang="${LOCALE_TAG[alt]}"${alt === locale ? raw(' aria-current="true"') : ""}><span aria-hidden="true">${LOCALE_TAG[alt].toUpperCase()}</span><span class="visually-hidden">${LOCALE_LABEL[alt]}${alt === locale ? ` \u2014 ${s.a11y.currentLanguage}` : ""}</span></a></li>`
  )}
        </ul>
      </nav>
      <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false" data-label-light="${s.a11y.themeToLight}" data-label-dark="${s.a11y.themeToDark}">
        <span class="theme-icon theme-icon-sun" aria-hidden="true">${raw(iconSun)}</span>
        <span class="theme-icon theme-icon-moon" aria-hidden="true">${raw(iconMoon)}</span>
        <span class="visually-hidden" data-theme-label>${s.a11y.themeToDark}</span>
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
      <p class="footer-word">${s.site.name}</p>
      <p class="footer-note">${s.footer.note}</p>
    </div>
    <div class="footer-cols">
      <div>
        <h2 class="footer-heading">${s.footer.studioHeading}</h2>
        <ul class="footer-list">
          <li><a href="${links.projects}">${s.footer.workLink}</a></li>
          <li><a href="${links.studio}">${s.footer.aboutLink}</a></li>
          <li><a href="${links.journal}">${s.footer.journalLink}</a></li>
          <li><a href="${links.contact}">${s.footer.enquiries}</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-heading">${s.footer.contactHeading}</h2>
        <ul class="footer-list">
          <li><a href="mailto:${s.site.email}">${s.site.email}</a></li>
          <li><a href="tel:${s.site.phoneHref}">${s.site.phone}</a></li>
          <li>${s.footer.address}</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="shell footer-legal">
    <p>${s.footer.legal((/* @__PURE__ */ new Date()).getFullYear())}</p>
    <p><a href="#main">${s.footer.backToTop}</a></p>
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

// src/views/context.ts
function number(ctx, value) {
  return formatNumber(value, ctx.locale);
}
function date(ctx, iso) {
  return formatDate(iso, ctx.locale);
}

// src/views/projects.ts
function projectCard(ctx, project) {
  const { s, links } = ctx;
  return html`<article class="card">
  <a class="card-link" href="${links.projectBase}${project.slug}">
    <span class="card-art">
      ${raw(planSvg(project.planSeed, { label: s.projects.cardLabel(project.title), annotations: false }))}
    </span>
    <span class="card-body">
      <span class="card-kicker">${s.typologies[project.typology]} · ${project.year}</span>
      <span class="card-title">${project.title}</span>
      <span class="card-summary">${project.summary}</span>
      <span class="card-foot">${project.location} · ${number(ctx, project.areaM2)} m²</span>
    </span>
  </a>
</article>`;
}
function projectsPage(ctx, filters, results) {
  const { s, links, projects } = ctx;
  const count = results.length;
  const total = projects.length;
  const typeLabel = filters.typology === "all" ? "" : s.typologies[filters.typology];
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.projects.eyebrow}</p>
    <h1 class="page-title">${s.projects.title}</h1>
    <p class="page-lede">${s.projects.lede(total)}</p>
    <p class="notice">${s.projects.disclaimer}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell">
    <form class="filters" method="get" action="${links.projects}" role="search" aria-label="${s.a11y.filterForm}">
      <div class="filter-search">
        <label class="field-label" for="project-search">${s.projects.searchLabel}</label>
        <div class="search-row">
          <input class="input" type="search" id="project-search" name="q" value="${filters.q}"
                 placeholder="${s.projects.searchPlaceholder}" autocomplete="off" />
          <button class="btn btn-primary" type="submit">${s.projects.searchButton}</button>
        </div>
      </div>

      <div class="filter-sort">
        <label class="field-label" for="project-sort">${s.projects.sortLabel}</label>
        <select class="input select" id="project-sort" name="sort" data-autosubmit>
          ${each(SORT_KEYS, (key) => html`<option value="${key}"${raw(
    key === filters.sort ? " selected" : ""
  )}>${s.sorts[key]}</option>`)}
        </select>
        <noscript><button class="btn btn-ghost" type="submit">${s.projects.apply}</button></noscript>
      </div>

      ${filters.typology !== "all" ? html`<input type="hidden" name="type" value="${filters.typology}" />` : ""}
    </form>

    <div class="chips" role="group" aria-label="${s.a11y.filterGroup}">
      <a class="chip${filters.typology === "all" ? " is-active" : ""}" href="${links.projects}${queryString({ ...filters, typology: "all" })}"${raw(
    filters.typology === "all" ? ' aria-current="true"' : ""
  )}>${s.projects.allTypes}</a>
      ${each(TYPOLOGY_KEYS, (key) => html`<a class="chip${filters.typology === key ? " is-active" : ""}" href="${links.projects}${queryString(
    { ...filters, typology: key }
  )}"${raw(filters.typology === key ? ' aria-current="true"' : "")}>${s.typologies[key]}</a>`)}
    </div>

    <p class="results-line" role="status" aria-live="polite">
      ${count === 0 ? html`${filters.q ? s.projects.noneFor(filters.q) : s.projects.noneFilters}` : html`${s.projects.showingPrefix}<strong>${count}</strong>${s.projects.showingMiddle(total)}${filters.q ? s.projects.showingFor(filters.q) : ""}${typeLabel ? s.projects.showingIn(typeLabel) : ""}.`}
    </p>

    ${count === 0 ? html`<div class="empty-state">
          <p class="empty-title">${s.projects.emptyTitle}</p>
          <p class="empty-body">${s.projects.emptyBody}</p>
          <a class="btn btn-primary" href="${links.projects}">${s.projects.clearFilters}</a>
        </div>` : html`<ul class="project-grid">
          ${each(results, (project) => html`<li>${projectCard(ctx, project)}</li>`)}
        </ul>`}

    ${isFiltered(filters) && count > 0 ? html`<p class="section-more"><a class="link-arrow" href="${links.projects}">${s.projects.clearFilters}<span aria-hidden="true">→</span></a></p>` : ""}
  </div>
</section>
`;
}
function projectPage(ctx, project) {
  const { s, links, projects } = ctx;
  const { prev, next } = neighbours(projects, project.slug);
  const related = projects.filter((p) => p.slug !== project.slug && p.typology === project.typology).slice(0, 2);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    dateCreated: String(project.year),
    locationCreated: project.location,
    inLanguage: ctx.locale,
    creator: { "@type": "Organization", name: s.site.name }
  }).replace(/</g, "\\u003c");
  return html`
<article class="project">
  <header class="page-head">
    <div class="shell">
      <nav class="breadcrumb" aria-label="${s.a11y.breadcrumb}">
        <ol>
          <li><a href="${links.projects}">${s.nav.work}</a></li>
          <li aria-current="page">${project.title}</li>
        </ol>
      </nav>
      <p class="eyebrow">${s.typologies[project.typology]} · ${project.year}</p>
      <h1 class="page-title">${project.title}</h1>
      <p class="page-lede">${project.subtitle}</p>
      <p class="project-place">${project.location} · ${s.statuses[project.status]}</p>
    </div>
  </header>

  <div class="shell project-hero">
    <div class="project-plan">
      ${raw(planSvg(project.planSeed, { label: s.project.planLabel(project.title) }))}
      <p class="plan-caption">${s.project.caption(project.title, project.year)}</p>
      <p class="notice">${s.project.disclaimer}</p>
    </div>
    <dl class="facts">
      <div><dt>${s.project.facts.client}</dt><dd>${project.client}</dd></div>
      <div><dt>${s.project.facts.location}</dt><dd>${project.location}</dd></div>
      <div><dt>${s.project.facts.year}</dt><dd>${project.year}</dd></div>
      <div><dt>${s.project.facts.status}</dt><dd>${s.statuses[project.status]}</dd></div>
      <div><dt>${s.project.facts.area}</dt><dd>${number(ctx, project.areaM2)} m²</dd></div>
      <div><dt>${s.project.facts.materials}</dt><dd>${project.materials.join(", ")}</dd></div>
      ${project.awards.length ? html`<div><dt>${s.project.facts.awards}</dt><dd>${project.awards.join("; ")}</dd></div>` : ""}
    </dl>
  </div>

  <div class="shell project-body">
    <div class="prose">
      ${each(project.story, (paragraph) => html`<p>${paragraph}</p>`)}
    </div>
    <aside class="project-aside">
      <h2 class="aside-title">${s.project.asideTitle}</h2>
      <ul class="ticks">
        ${each(project.highlights, (item) => html`<li>${item}</li>`)}
      </ul>
    </aside>
  </div>

  <nav class="shell project-nav" aria-label="${s.a11y.moreProjects}">
    <a class="project-nav-link" href="${links.projectBase}${prev.slug}">
      <span class="project-nav-dir">${s.project.previous}</span>
      <span class="project-nav-title">${prev.title}</span>
    </a>
    <a class="project-nav-link project-nav-next" href="${links.projectBase}${next.slug}">
      <span class="project-nav-dir">${s.project.next}</span>
      <span class="project-nav-title">${next.title}</span>
    </a>
  </nav>

  ${related.length ? html`<section class="section" aria-labelledby="related">
        <div class="shell">
          ${sectionHeading({
    eyebrow: s.project.moreEyebrow,
    title: s.project.moreTitle(s.typologies[project.typology]),
    id: "related"
  })}
          <ul class="project-grid">
            ${each(related, (item) => html`<li>${projectCard(ctx, item)}</li>`)}
          </ul>
        </div>
      </section>` : ""}
</article>
`;
}

// src/views/home.ts
function homePage(ctx) {
  const { s, links, projects, journal } = ctx;
  const featured = [...projects].sort((a, b) => b.year - a.year).slice(0, 3);
  const hero = projects.find((p) => p.slug === "casa-curva") ?? projects[0];
  const built = projects.filter((p) => p.status === "completed");
  const totalArea = projects.reduce((sum, p) => sum + p.areaM2, 0);
  const sites = new Set(projects.map((p) => p.location.split(",")[0].trim()));
  const notes = journal.slice(0, 2);
  return html`
<section class="hero">
  <div class="shell hero-inner">
    <div class="hero-copy">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span>${s.home.eyebrow}</p>
      <h1 class="hero-title">${s.home.titleBefore}<em>${s.home.titleEm}</em>${s.home.titleAfter}</h1>
      <p class="hero-lede">${s.home.lede}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="${links.projects}">${s.home.ctaWork}<span class="btn-arrow" aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="${links.contact}">${s.home.ctaContact}</a>
      </div>
      <dl class="hero-stats">
        <div><dt>${s.home.stats.built}</dt><dd>${s.home.stats.builtValue(built.length)}</dd></div>
        <div><dt>${s.home.stats.boards}</dt><dd>${s.home.stats.boardsValue(projects.length - built.length)}</dd></div>
        <div><dt>${s.home.stats.sites}</dt><dd>${sites.size}</dd></div>
        <div><dt>${s.home.stats.drawn}</dt><dd>${s.home.stats.drawnValue(number(ctx, totalArea))}</dd></div>
      </dl>
    </div>

    <div class="hero-art">
      <div class="orb">
        <div class="orb-ring orb-ring-1" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-2" aria-hidden="true"></div>
        <div class="orb-ring orb-ring-3" aria-hidden="true"></div>
        <div class="orb-core">
          ${raw(planSvg(hero.planSeed, { label: s.home.planLabel(hero.title) }))}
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
    eyebrow: s.home.selected.eyebrow,
    title: s.home.selected.title,
    lede: s.home.selected.lede,
    id: "selected-work"
  })}
    <ul class="project-grid">
      ${each(featured, (project) => html`<li>${projectCard(ctx, project)}</li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="${links.projects}">${s.home.selected.all(projects.length)}<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="approach">
  <div class="shell">
    ${sectionHeading({
    eyebrow: s.home.approach.eyebrow,
    title: s.home.approach.title,
    id: "approach"
  })}
    <ol class="principles">
      ${each(
    s.home.approach.principles,
    (principle, index) => html`<li>
        <span class="principle-num" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
        <h3>${principle.title}</h3>
        <p>${principle.body}</p>
      </li>`
  )}
    </ol>
  </div>
</section>

<section class="section quote-section">
  <div class="shell quote-inner">
    <blockquote class="pull-quote">
      <p>“${s.home.quote}”</p>
      <footer>${s.home.quoteFooter}</footer>
    </blockquote>
  </div>
</section>

<section class="section" aria-labelledby="journal-teaser">
  <div class="shell">
    ${sectionHeading({
    eyebrow: s.home.journal.eyebrow,
    title: s.home.journal.title,
    id: "journal-teaser"
  })}
    <ul class="journal-list">
      ${each(notes, (note) => html`<li class="journal-item">
        <a class="journal-link" href="${links.journal}#${note.slug}">
          <time class="journal-date" datetime="${note.date}">${date(ctx, note.date)}</time>
          <span class="journal-title">${note.title}</span>
          <span class="journal-meta">${s.home.journal.readMinutes(note.readingMinutes)}</span>
        </a>
      </li>`)}
    </ul>
    <p class="section-more"><a class="link-arrow" href="${links.journal}">${s.home.journal.readAll}<span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="section cta-section">
  <div class="shell cta-inner">
    <div>
      <h2 class="cta-title">${s.home.cta.title}</h2>
      <p class="cta-lede">${s.home.cta.lede}</p>
    </div>
    <a class="btn btn-primary btn-lg" href="${links.contact}">${s.home.cta.button}<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}

// src/views/about.ts
function studioPage(ctx) {
  const { s, links } = ctx;
  const portrait = planSvg(2025, { label: s.studio.portraitLabel, annotations: false });
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.studio.eyebrow}</p>
    <h1 class="page-title">${s.studio.title}</h1>
    <p class="page-lede">${s.studio.lede}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell studio-grid">
    <div class="studio-portrait">
      ${raw(portrait)}
      <p class="plan-caption">${s.studio.portraitCaption}</p>
    </div>
    <div class="prose studio-prose">
      <h2 class="studio-h2">${s.studio.bioHeading}</h2>
      ${each(s.studio.bio, (paragraph) => html`<p>${paragraph}</p>`)}
      <p class="studio-signoff">${s.studio.signoff}</p>
    </div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="timeline">
  <div class="shell">
    ${sectionHeading({ eyebrow: s.studio.historyEyebrow, title: s.studio.historyTitle, id: "timeline" })}
    <ol class="timeline">
      ${each(s.studio.timeline, (item) => html`<li class="timeline-item">
        <span class="timeline-year">${item.year}</span>
        <span class="timeline-text">${item.text}</span>
      </li>`)}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="transmission">
  <div class="shell">
    ${sectionHeading({
    eyebrow: s.studio.transmissionEyebrow,
    title: s.studio.transmissionTitle,
    id: "transmission"
  })}
    <ul class="ticks transmission">
      ${each(s.studio.transmission, (item) => html`<li>${item}</li>`)}
    </ul>
    <p class="section-more">
      <a class="link-arrow" href="${links.contact}">${s.studio.workWith}<span aria-hidden="true">→</span></a>
    </p>
  </div>
</section>

<section class="section section-tint" aria-labelledby="numbers">
  <div class="shell">
    ${sectionHeading({ eyebrow: s.studio.statsEyebrow, title: s.studio.statsTitle, id: "numbers" })}
    <dl class="stat-grid">
      ${each(s.studio.stats, (stat) => html`<div><dt>${stat.label}</dt><dd>${stat.value}</dd></div>`)}
    </dl>
    <p class="fineprint">${s.studio.fineprint}</p>
  </div>
</section>
`;
}
function journalPage(ctx) {
  const { s, links, journal } = ctx;
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.journal.eyebrow}</p>
    <h1 class="page-title">${s.journal.title}</h1>
    <p class="page-lede">${s.journal.lede}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell journal-page">
    ${each(journal, (entry) => html`<article class="journal-entry" id="${entry.slug}">
      <header class="journal-entry-head">
        <p class="eyebrow"><time datetime="${entry.date}">${date(ctx, entry.date)}</time> · ${s.journal.readMinutes(entry.readingMinutes)}</p>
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
      <h2 class="cta-title">${s.journal.ctaTitle}</h2>
      <p class="cta-lede">${s.journal.ctaLede}</p>
    </div>
    <a class="btn btn-primary btn-lg" href="${links.contact}">${s.journal.ctaButton}<span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>
`;
}

// src/views/contact.ts
var FIELD_KEYS = [
  "name",
  "email",
  "organisation",
  "projectType",
  "budget",
  "message",
  "consent"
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
function contactPage(ctx, state) {
  const { s, links } = ctx;
  const { values, errors, token } = state;
  const errorList = FIELD_KEYS.filter((key) => errors[key]);
  const formError = errors.form;
  const hasErrors = errorList.length > 0 || Boolean(formError);
  const v = (key) => values[key] ?? "";
  const label = (key) => s.contact.fields[key];
  return html`
<section class="page-head">
  <div class="shell">
    <p class="eyebrow">${s.contact.eyebrow}</p>
    <h1 class="page-title">${s.contact.title}</h1>
    <p class="page-lede">${s.contact.lede}</p>
  </div>
</section>

<section class="section section-flush">
  <div class="shell contact-grid">
    <form class="form" method="post" action="${links.contact}" novalidate data-contact-form
          data-msg-name="${s.form.errors.name}"
          data-msg-email="${s.form.errors.email}"
          data-msg-project-type="${s.form.errors.projectType}"
          data-msg-message="${s.form.errors.message}"
          data-msg-consent="${s.form.errors.consent}"
          data-msg-summary-one="${s.contact.errorSummaryFields(1)}"
          data-msg-summary-many="${s.contact.errorSummaryFields(2).replace("2", "{n}")}">
      <input type="hidden" name="token" value="${token}" />

      ${hasErrors ? html`<div class="error-summary" role="alert" tabindex="-1" data-error-summary>
            <h2 class="error-summary-title">${formError ? s.contact.errorSummaryForm : s.contact.errorSummaryFields(errorList.length)}</h2>
            ${formError ? html`<p class="error-summary-form">${formError}</p>` : ""}
            ${errorList.length ? html`<ul>
              ${each(errorList, (key) => html`<li><a href="#field-${key}">${label(key)}: ${errors[key]}</a></li>`)}
            </ul>` : ""}
          </div>` : ""}

      <div class="field">
        <label class="field-label" for="field-name">${label("name")} <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-name" name="name" type="text" value="${v("name")}"
               autocomplete="name" required maxlength="80"${raw(invalid(errors, "name") + describedBy(errors, "name"))} />
        ${fieldError(errors, "name")}
      </div>

      <div class="field">
        <label class="field-label" for="field-email">${label("email")} <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="field-email" name="email" type="email" value="${v("email")}"
               autocomplete="email" required maxlength="160"${raw(invalid(errors, "email") + describedBy(errors, "email"))} />
        ${fieldError(errors, "email")}
      </div>

      <div class="field">
        <label class="field-label" for="field-organisation">${label("organisation")} <span class="opt">${s.contact.optional}</span></label>
        <input class="input" id="field-organisation" name="organisation" type="text" value="${v("organisation")}"
               autocomplete="organization" maxlength="120"${raw(invalid(errors, "organisation") + describedBy(errors, "organisation"))} />
        ${fieldError(errors, "organisation")}
      </div>

      <div class="field">
        <label class="field-label" for="field-projectType">${label("projectType")} <span class="req" aria-hidden="true">*</span></label>
        <select class="input select" id="field-projectType" name="projectType" required${raw(
    invalid(errors, "projectType") + describedBy(errors, "projectType")
  )}>
          <option value="">${s.contact.chooseOne}</option>
          ${each(PROJECT_TYPE_KEYS, (key) => html`<option value="${key}"${raw(
    v("projectType") === key ? " selected" : ""
  )}>${s.contact.projectTypes[key]}</option>`)}
        </select>
        ${fieldError(errors, "projectType")}
      </div>

      <div class="field">
        <label class="field-label" for="field-budget">${label("budget")} <span class="opt">${s.contact.optional}</span></label>
        <select class="input select" id="field-budget" name="budget"${raw(
    invalid(errors, "budget") + describedBy(errors, "budget")
  )}>
          <option value="">${s.contact.budgetUndefined}</option>
          ${each(BUDGET_KEYS, (key) => html`<option value="${key}"${raw(
    v("budget") === key ? " selected" : ""
  )}>${s.contact.budgets[key]}</option>`)}
        </select>
        ${fieldError(errors, "budget")}
      </div>

      <div class="field">
        <label class="field-label" for="field-message">${label("message")} <span class="req" aria-hidden="true">*</span></label>
        <textarea class="input textarea" id="field-message" name="message" rows="7" required maxlength="2000"${raw(
    invalid(errors, "message") + describedBy(errors, "message", "message-count")
  )}>${v("message")}</textarea>
        <p class="field-hint" id="message-count" data-message-count data-template="${s.contact.messageCount(0).replace("0", "{n}")}">${s.contact.messageCount(v("message").length)}</p>
        ${fieldError(errors, "message")}
      </div>

      <div class="field field-check">
        <input class="checkbox" id="field-consent" name="consent" type="checkbox" value="on"${raw(
    v("consent") === "on" ? " checked" : ""
  )}${raw(invalid(errors, "consent") + describedBy(errors, "consent"))} required />
        <label class="field-label checkbox-label" for="field-consent">
          ${s.contact.consentLabel}
          <span class="req" aria-hidden="true">*</span>
        </label>
        ${fieldError(errors, "consent")}
      </div>

      <div class="hp" aria-hidden="true">
        <label for="field-website">${s.contact.honeypotLabel}</label>
        <input id="field-website" name="${HONEYPOT_FIELD}" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <div class="form-actions">
        <button class="btn btn-primary btn-lg" type="submit">${s.contact.submit}<span class="btn-arrow" aria-hidden="true">→</span></button>
        <p class="fineprint">${s.contact.fineprint}</p>
      </div>
    </form>

    <aside class="contact-aside">
      <h2 class="aside-title">${s.contact.asideDirect}</h2>
      <p><a class="link-arrow" href="mailto:${s.site.email}">${s.site.email}</a></p>
      <p class="contact-line">${s.site.phone}</p>
      <p class="contact-line">${s.footer.address}</p>
      <h2 class="aside-title">${s.contact.asideHours}</h2>
      <p class="contact-line">${s.contact.asideHoursText}</p>
      <h2 class="aside-title">${s.contact.asideNext}</h2>
      <ol class="steps">
        ${each(s.contact.steps, (step) => html`<li>${step}</li>`)}
      </ol>
    </aside>
  </div>
</section>
`;
}
function thankYouPage(ctx, reference) {
  const { s, links } = ctx;
  return html`
<section class="section thankyou">
  <div class="shell thankyou-inner">
    <div class="thankyou-mark" aria-hidden="true">
      <span></span>
    </div>
    <h1 class="page-title">${s.contact.thankYouTitle}</h1>
    <p class="page-lede">${s.contact.thankYouLede(reference)}</p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="${links.projects}">${s.contact.thankYouCta}<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="${links.home}">${s.contact.thankYouBack}</a>
    </div>
  </div>
</section>
`;
}

// src/views/errors.ts
function notFoundPage(ctx) {
  const { s, links } = ctx;
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1 class="page-title">${s.errors.notFoundTitle}</h1>
    <p class="page-lede">${s.errors.notFoundLede}</p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="${links.projects}">${s.errors.notFoundCta}<span class="btn-arrow" aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="${links.home}">${s.errors.backHome}</a>
    </div>
  </div>
</section>
`;
}
function serverErrorPage(ctx) {
  const { s, links } = ctx;
  return html`
<section class="section notfound">
  <div class="shell notfound-inner">
    <p class="notfound-code" aria-hidden="true">500</p>
    <h1 class="page-title">${s.errors.serverTitle}</h1>
    <p class="page-lede">${s.errors.serverLede}</p>
    <div class="thankyou-actions">
      <a class="btn btn-primary" href="${links.home}">${s.errors.serverCta}</a>
      <a class="btn btn-ghost" href="${links.contact}">${s.errors.serverSecondary}</a>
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
var ORIGIN = process.env.SITE_ORIGIN ?? "https://atmarati.example";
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
function buildCtx(match, origin = ORIGIN) {
  const pack = packFor(match.locale);
  return {
    locale: match.locale,
    s: pack.strings,
    content: pack.content,
    projects: projectsFor(pack.content),
    journal: journalFor(pack.content),
    path: match.path,
    origin,
    links: {
      home: pathFor(match.locale, "home"),
      projects: pathFor(match.locale, "projects"),
      projectBase: `${pathFor(match.locale, "project", "")}`,
      studio: pathFor(match.locale, "studio"),
      journal: pathFor(match.locale, "journal"),
      contact: pathFor(match.locale, "contact"),
      thankYou: pathFor(match.locale, "thankYou")
    },
    alternates: alternatePaths(match)
  };
}
function fallbackCtx(pathname, origin = ORIGIN) {
  const locale = LOCALES.find((candidate) => candidate !== DEFAULT_LOCALE && pathname.startsWith(`/${candidate}`)) ?? DEFAULT_LOCALE;
  return buildCtx({ locale, page: "home", path: pathname }, origin);
}
function requestOrigin(req) {
  if (process.env.SITE_ORIGIN) return process.env.SITE_ORIGIN.replace(/\/+$/, "");
  const proto = String(req.headers["x-forwarded-proto"] ?? "http").split(",")[0].trim();
  const host = String(req.headers["x-forwarded-host"] ?? req.headers.host ?? "localhost").split(",")[0].trim();
  return `${proto}://${host}`;
}
function renderPage(res, ctx, page, rendered, meta) {
  const nonce = res.getHeader("x-nonce");
  const doc = layout({ ctx, meta, nonce, body: rendered.body, page });
  res.writeHead(rendered.status, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Language": LOCALE_TAG[ctx.locale],
    "Cache-Control": rendered.status === 200 ? "no-cache" : "no-store",
    ...rendered.headers
  });
  res.end(doc.value);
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
function sitemap(origin = ORIGIN) {
  const entries = [];
  const pages = ["home", "projects", "studio", "journal", "contact"];
  const emit = (locale, page, slug) => {
    const match = { locale, page, slug, path: pathFor(locale, page, slug) };
    const alternates = alternatePaths(match);
    const links = LOCALES.map(
      (alt) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_TAG[alt]}" href="${origin}${alternates[alt]}" />`
    ).join("\n");
    return `  <url>
    <loc>${origin}${alternates[locale]}</loc>
${links}
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${alternates.fr}" />
  </url>`;
  };
  const slugs = projectsFor(packFor(DEFAULT_LOCALE).content).map((project) => project.slug);
  for (const locale of LOCALES) {
    for (const page of pages) entries.push(emit(locale, page));
    for (const slug of slugs) entries.push(emit(locale, "project", slug));
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
}
function metaFor(ctx, page, project) {
  const { s } = ctx;
  switch (page) {
    case "home":
      return { ...s.meta.home, head: void 0 };
    case "projects":
      return s.meta.projects;
    case "project":
      return project ? s.meta.project(project.title, project.summary) : s.meta.projects;
    case "studio":
      return s.meta.studio;
    case "journal":
      return s.meta.journal;
    case "contact":
      return s.meta.contact;
    case "thankYou":
      return { ...s.meta.thankYou, noindex: true };
    default:
      return s.meta.notFound;
  }
}
async function handle(req, res) {
  const nonce = (0, import_node_crypto3.randomBytes)(16).toString("base64");
  res.setHeader("x-nonce", nonce);
  for (const [key, value] of Object.entries(securityHeaders(nonce))) res.setHeader(key, value);
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
  const pathname = url.pathname.replace(/\/{2,}/g, "/");
  const origin = requestOrigin(req);
  if (pathname.startsWith("/assets/")) {
    if (await serveStatic(pathname, res)) return;
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  if (pathname === "/favicon.ico") {
    res.writeHead(302, { Location: "/assets/favicon.svg" });
    res.end();
    return;
  }
  if (pathname === "/robots.txt") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`);
    return;
  }
  if (pathname === "/sitemap.xml") {
    res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
    res.end(sitemap(origin));
    return;
  }
  if (pathname === "/healthz") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        ok: true,
        locales: LOCALES,
        projects: projectsFor(packFor(DEFAULT_LOCALE).content).length
      })
    );
    return;
  }
  const legacy = LEGACY_REDIRECTS[pathname];
  if (legacy) {
    res.writeHead(301, { Location: `${legacy}${url.search}` });
    res.end();
    return;
  }
  const match = matchRoute(pathname);
  if (!match) {
    const ctx2 = fallbackCtx(pathname, origin);
    renderPage(res, ctx2, "home", { status: 404, body: notFoundPage(ctx2) }, {
      ...ctx2.s.meta.notFound,
      noindex: true
    });
    return;
  }
  const ctx = buildCtx(match, origin);
  if (match.page === "home" && req.method === "GET") {
    renderPage(res, ctx, "home", { status: 200, body: homePage(ctx) }, metaFor(ctx, "home"));
    return;
  }
  if (match.page === "projects" && req.method === "GET") {
    const filters = parseFilters(url.searchParams, TYPOLOGY_KEYS);
    const results = filterProjects(ctx.projects, filters);
    renderPage(
      res,
      ctx,
      "projects",
      { status: 200, body: projectsPage(ctx, filters, results) },
      metaFor(ctx, "projects")
    );
    return;
  }
  if (match.page === "project" && req.method === "GET") {
    const project = getProject(ctx.projects, match.slug ?? "");
    if (project) {
      renderPage(
        res,
        ctx,
        "project",
        { status: 200, body: projectPage(ctx, project) },
        metaFor(ctx, "project", project)
      );
      return;
    }
    renderPage(res, ctx, "project", { status: 404, body: notFoundPage(ctx) }, {
      ...ctx.s.meta.notFound,
      noindex: true
    });
    return;
  }
  if (match.page === "studio" && req.method === "GET") {
    renderPage(res, ctx, "studio", { status: 200, body: studioPage(ctx) }, metaFor(ctx, "studio"));
    return;
  }
  if (match.page === "journal" && req.method === "GET") {
    renderPage(res, ctx, "journal", { status: 200, body: journalPage(ctx) }, metaFor(ctx, "journal"));
    return;
  }
  if (match.page === "contact" && req.method === "GET") {
    renderPage(
      res,
      ctx,
      "contact",
      {
        status: 200,
        body: contactPage(ctx, { values: {}, errors: {}, token: issueToken() })
      },
      metaFor(ctx, "contact")
    );
    return;
  }
  if (match.page === "thankYou" && req.method === "GET") {
    const reference = (url.searchParams.get("ref") ?? "").slice(0, 40);
    if (!/^RND-\d{8}-[0-9A-F]{4}$/.test(reference)) {
      renderPage(res, ctx, "thankYou", { status: 400, body: notFoundPage(ctx) }, {
        ...ctx.s.meta.notFound,
        noindex: true
      });
      return;
    }
    renderPage(
      res,
      ctx,
      "thankYou",
      { status: 200, body: thankYouPage(ctx, reference) },
      metaFor(ctx, "thankYou")
    );
    return;
  }
  if (match.page === "contact" && req.method === "POST") {
    const { s } = ctx;
    const ip = clientIp(req);
    const limit = attemptLimiter.check(ip);
    if (!limit.allowed) {
      renderPage(
        res,
        ctx,
        "contact",
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
          body: contactPage(ctx, {
            values: {},
            errors: { form: s.form.errors.tooMany(Math.ceil(limit.retryAfterSeconds / 60)) },
            token: issueToken()
          })
        },
        { ...s.meta.tooMany, noindex: true }
      );
      return;
    }
    let fields;
    try {
      fields = toFieldMap(await readBody(req));
    } catch (error) {
      const message = error.message === "BODY_TOO_LARGE" ? s.form.errors.bodyTooLarge : s.form.errors.badBody;
      renderPage(
        res,
        ctx,
        "contact",
        { status: 400, body: contactPage(ctx, { values: {}, errors: { form: message }, token: issueToken() }) },
        { ...s.meta.notSent, noindex: true }
      );
      return;
    }
    if ((fields.website ?? "").trim() !== "") {
      res.writeHead(303, { Location: `${ctx.links.thankYou}?ref=${makeFakeReference()}` });
      res.end();
      return;
    }
    if (!verifyToken(fields.token)) {
      renderPage(
        res,
        ctx,
        "contact",
        {
          status: 400,
          body: contactPage(ctx, {
            values: safeEcho(fields),
            errors: { form: s.form.errors.expired },
            token: issueToken()
          })
        },
        { ...s.meta.expired, noindex: true }
      );
      return;
    }
    const result = validateEnquiry(fields, s.form.errors);
    if (!result.ok || !result.data) {
      renderPage(
        res,
        ctx,
        "contact",
        {
          status: 400,
          body: contactPage(ctx, {
            values: safeEcho(fields),
            errors: result.errors,
            token: issueToken()
          })
        },
        { ...s.meta.invalid, noindex: true }
      );
      return;
    }
    const submitLimit = submitLimiter.check(ip);
    if (!submitLimit.allowed) {
      renderPage(
        res,
        ctx,
        "contact",
        {
          status: 429,
          headers: { "Retry-After": String(submitLimit.retryAfterSeconds) },
          body: contactPage(ctx, {
            values: safeEcho(fields),
            errors: { form: s.form.errors.rateLimited(Math.ceil(submitLimit.retryAfterSeconds / 60)) },
            token: issueToken()
          })
        },
        { ...s.meta.notSent, noindex: true }
      );
      return;
    }
    const stored = await saveEnquiry(result.data, {
      userAgent: String(req.headers["user-agent"] ?? ""),
      ipHash: hashIp(ip),
      locale: ctx.locale
    });
    console.log(`[enquiry] ${stored.reference} received (${ctx.locale}, ${result.data.projectType})`);
    res.writeHead(303, {
      Location: `${ctx.links.thankYou}?ref=${encodeURIComponent(stored.reference)}`,
      "Cache-Control": "no-store"
    });
    res.end();
    return;
  }
  renderPage(res, ctx, "home", { status: 404, body: notFoundPage(ctx) }, {
    ...ctx.s.meta.notFound,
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
        const ctx = fallbackCtx(req.url ?? "/", requestOrigin(req));
        const nonce = res.getHeader("x-nonce");
        const doc = layout({
          ctx,
          meta: { ...ctx.s.meta.serverError, noindex: true },
          nonce,
          body: serverErrorPage(ctx),
          page: "home"
        });
        res.writeHead(500, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(doc.value);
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
    console.log(`Atmarati Architects running at http://${HOST}:${PORT} (fr at /, en at /en, es at /es, it at /it)`);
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
var INTERNAL_KEYS = /* @__PURE__ */ new Set(["path", "__p"]);
function first(value) {
  return Array.isArray(value) ? value[0] : value;
}
function originalUrl(req) {
  const raw2 = req.url ?? "/";
  const parsed = new URL(raw2, "http://localhost");
  const query = req.query ?? {};
  const marked = first(query.__p) ?? parsed.searchParams.get("__p") ?? void 0;
  if (marked) {
    const path = marked.startsWith("/") ? marked : `/${marked}`;
    const params2 = new URLSearchParams(parsed.search);
    params2.delete("__p");
    for (const [key, value] of Object.entries(query)) {
      if (INTERNAL_KEYS.has(key) || params2.has(key)) continue;
      if (Array.isArray(value)) value.forEach((item) => params2.append(key, item));
      else if (value !== void 0) params2.append(key, String(value));
    }
    const search2 = params2.toString();
    return search2 ? `${path}?${search2}` : path;
  }
  if (!parsed.pathname.startsWith("/api")) return raw2;
  const captured = query.path;
  const segments = Array.isArray(captured) ? captured : captured ? [captured] : [];
  const pathname = segments.length ? `/${segments.join("/")}` : "/";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (INTERNAL_KEYS.has(key)) continue;
    if (Array.isArray(value)) value.forEach((item) => params.append(key, item));
    else if (value !== void 0) params.append(key, String(value));
  }
  const search = params.toString() || parsed.search.replace(/^\?/, "");
  return search ? `${pathname}?${search}` : pathname;
}
async function vercelHandler(req, res) {
  const target = originalUrl(req);
  if (target !== req.url) req.url = target;
  if (!res.headersSent) {
    res.setHeader("X-Ronde-Path", target.slice(0, 200));
  }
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
