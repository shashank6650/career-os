// Stage-aware recommendations for the /discover results page.
// Class 10 students get an 11th–12th stream recommendation; Class 12 students get a
// degree/branch recommendation. College students and graduates keep the career list.

export type SectorScores = Record<string, number>;

export type StreamKey = "MPC" | "BiPC" | "Commerce" | "Arts" | "Diploma";

export interface StreamInfo {
  key: StreamKey;
  badge: string;
  short: string;
  unlocked: string;
}

export const STREAM_GUIDE: Record<StreamKey, StreamInfo> = {
  MPC: {
    key: "MPC",
    badge: "MPC (Maths, Physics, Chemistry)",
    short: "MPC",
    unlocked: "Engineering, software and AI, architecture, aviation, defence (NDA), data science and core technology.",
  },
  BiPC: {
    key: "BiPC",
    badge: "BiPC (Biology, Physics, Chemistry)",
    short: "BiPC",
    unlocked: "Medicine (MBBS/BDS), pharmacy, biotechnology, nursing, allied health and life sciences.",
  },
  Commerce: {
    key: "Commerce",
    badge: "MEC / CEC (Commerce)",
    short: "Commerce",
    unlocked: "Chartered accountancy, finance, banking, business management, economics and entrepreneurship.",
  },
  Arts: {
    key: "Arts",
    badge: "HEC / Arts & Humanities",
    short: "Arts & Humanities",
    unlocked: "Law (CLAT), civil services, journalism and media, design, psychology, public policy and teaching.",
  },
  Diploma: {
    key: "Diploma",
    badge: "Polytechnic / Diploma / ITI",
    short: "Polytechnic / Diploma",
    unlocked: "Hands-on engineering, technical trades, railways (JE/ALP) and practical skill-first careers.",
  },
};

const SECTOR_TO_STREAM: Record<string, StreamKey[]> = {
  "software-it-ai": ["MPC", "Diploma"],
  "science-research": ["MPC", "BiPC"],
  "electrical-power": ["MPC", "Diploma"],
  "mechanical-manufacturing": ["MPC", "Diploma"],
  "civil-engineering": ["MPC", "Diploma"],
  "transport-driving": ["Diploma"],
  "logistics-supply-chain": ["Commerce", "Diploma"],
  "railways-metro": ["Diploma", "MPC"],
  "skilled-trades": ["Diploma"],
  "medicine-healthcare": ["BiPC"],
  "agriculture-rural": ["BiPC", "Diploma"],
  "sports-fitness": ["BiPC"],
  "banking-finance": ["Commerce"],
  "business-entrepreneurship": ["Commerce"],
  "retail-sales": ["Commerce"],
  "government": ["Arts", "Commerce"],
  "law-judiciary": ["Arts"],
  "politics-public-life": ["Arts"],
  "journalism-communication": ["Arts"],
  "media-film": ["Arts"],
  "design-arts-architecture": ["Arts", "MPC"],
  "music-dance": ["Arts"],
  "social-media-creator": ["Arts"],
  "education-teaching": ["Arts", "BiPC"],
  "police-defence": ["MPC", "Arts"],
  "hospitality-food": ["Commerce", "Diploma"],
  "other-specialised": ["MPC", "Commerce", "Arts"],
};

/** Ranked stream suggestions for a Class 10 student, based on interest-quiz sector scores. */
export function streamSuggestions(scores: SectorScores): StreamInfo[] {
  const totals: Record<StreamKey, number> = { MPC: 0, BiPC: 0, Commerce: 0, Arts: 0, Diploma: 0 };
  for (const [sector, score] of Object.entries(scores)) {
    for (const key of SECTOR_TO_STREAM[sector] ?? []) totals[key] += score;
  }
  return (Object.keys(totals) as StreamKey[])
    .sort((a, b) => totals[b] - totals[a])
    .map((key) => STREAM_GUIDE[key]);
}

export interface DegreeInfo {
  key: string;
  badge: string;
  backups: string[];
  exams: string[];
  streamReq: ("MPC" | "BiPC" | "Commerce" | "Arts" | "Vocational")[];
}

export const DEGREE_GUIDE: Record<string, DegreeInfo> = {
  cse: {
    key: "cse",
    badge: "B.Tech CSE / AI & Data Science",
    backups: ["B.Tech AI & Data Science", "B.Tech IT", "BCA"],
    exams: ["JEE Main", "State EAPCET / CET", "BITSAT"],
    streamReq: ["MPC", "Vocational"],
  },
  ece: {
    key: "ece",
    badge: "B.Tech ECE (Electronics & Communication)",
    backups: ["B.Tech ECE (VLSI / Embedded)", "B.Tech IoT"],
    exams: ["JEE Main", "State EAPCET / CET"],
    streamReq: ["MPC", "Vocational"],
  },
  eee: {
    key: "eee",
    badge: "B.Tech EEE (Electrical & Electronics)",
    backups: ["B.Tech EEE (Power Systems)", "B.Tech EV Technology"],
    exams: ["JEE Main", "State EAPCET / CET"],
    streamReq: ["MPC", "Vocational"],
  },
  civil: {
    key: "civil",
    badge: "B.Tech Civil Engineering",
    backups: ["B.Tech Civil (Construction Tech)", "B.Plan (Urban Planning)"],
    exams: ["JEE Main", "State EAPCET / CET"],
    streamReq: ["MPC", "Vocational"],
  },
  mech: {
    key: "mech",
    badge: "B.Tech Mechanical Engineering",
    backups: ["B.Tech Robotics & Automation", "B.Tech Automobile Engineering"],
    exams: ["JEE Main", "State EAPCET / CET"],
    streamReq: ["MPC", "Vocational"],
  },
  medical: {
    key: "medical",
    badge: "MBBS / B.Pharm / Biotechnology",
    backups: ["BDS", "B.Sc Nursing", "B.Tech Biotechnology"],
    exams: ["NEET UG", "State CET"],
    streamReq: ["BiPC"],
  },
  commerce: {
    key: "commerce",
    badge: "B.Com + CA / BBA",
    backups: ["BA Economics", "B.Com (Hons) + CFA"],
    exams: ["CUET", "CA Foundation", "IPMAT"],
    streamReq: ["Commerce", "MPC", "Arts", "Vocational"],
  },
  law: {
    key: "law",
    badge: "BA LLB",
    backups: ["BA (UPSC Track)", "BJMC (Journalism)"],
    exams: ["CLAT", "CUET"],
    streamReq: ["Arts", "Commerce", "MPC", "BiPC", "Vocational"],
  },
  design: {
    key: "design",
    badge: "B.Des (Design)",
    backups: ["B.Arch", "BFA (Fine Arts)"],
    exams: ["NID / UCEED", "NATA", "CUET"],
    streamReq: ["Arts", "MPC", "Commerce", "BiPC", "Vocational"],
  },
};

const SECTOR_TO_DEGREE: Record<string, string[]> = {
  "software-it-ai": ["cse"],
  "science-research": ["cse", "medical"],
  "electrical-power": ["eee", "ece"],
  "mechanical-manufacturing": ["mech"],
  "civil-engineering": ["civil"],
  "transport-driving": ["mech"],
  "logistics-supply-chain": ["commerce"],
  "railways-metro": ["civil", "mech"],
  "skilled-trades": ["mech"],
  "medicine-healthcare": ["medical"],
  "agriculture-rural": ["medical"],
  "sports-fitness": ["medical"],
  "banking-finance": ["commerce"],
  "business-entrepreneurship": ["commerce"],
  "retail-sales": ["commerce"],
  "government": ["law"],
  "law-judiciary": ["law"],
  "politics-public-life": ["law"],
  "journalism-communication": ["law", "design"],
  "media-film": ["design"],
  "design-arts-architecture": ["design"],
  "music-dance": ["design"],
  "social-media-creator": ["design"],
  "education-teaching": ["law"],
  "police-defence": ["law"],
  "hospitality-food": ["commerce"],
  "other-specialised": ["commerce", "cse"],
};

const normStream = (stream?: string): DegreeInfo["streamReq"][number] | undefined => {
  if (!stream) return undefined;
  if (stream.startsWith("MPC")) return "MPC";
  if (stream.startsWith("BiPC")) return "BiPC";
  if (stream.startsWith("Commerce")) return "Commerce";
  if (stream.startsWith("Arts")) return "Arts";
  if (stream.startsWith("Vocational")) return "Vocational";
  return undefined;
};

export interface DegreeResult {
  degree: DegreeInfo;
  /** set when the student's current stream does not normally open this degree */
  prerequisiteNote?: string;
}

/** Degree/branch suggestion for a Class 12 student, filtered by their current stream. */
export function degreeSuggestions(scores: SectorScores, currentStream?: string): DegreeResult[] {
  const totals: Record<string, number> = {};
  for (const [sector, score] of Object.entries(scores)) {
    for (const key of SECTOR_TO_DEGREE[sector] ?? []) totals[key] = (totals[key] ?? 0) + score;
  }
  const ranked = Object.keys(DEGREE_GUIDE)
    .sort((a, b) => (totals[b] ?? 0) - (totals[a] ?? 0))
    .map((key) => DEGREE_GUIDE[key]);

  const stream = normStream(currentStream);
  if (!stream) return ranked.map((degree) => ({ degree }));
  const eligible = ranked.filter((d) => d.streamReq.includes(stream));
  if (eligible.length) return eligible.map((degree) => ({ degree }));
  const fallback = ranked[0];
  return [
    {
      degree: fallback,
      prerequisiteNote: `This path usually needs ${fallback.streamReq.slice(0, 2).join(" or ")} in Class 12. With your current stream, check the university's bridge or eligibility rules before applying.`,
    },
    ...ranked.slice(1).map((degree) => ({ degree })),
  ];
}

/** Two-to-three human labels of what the student's answers actually pointed at. */
export function interestLabels(scores: SectorScores, shortNames: Record<string, string>, limit = 3): string[] {
  return Object.entries(scores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => shortNames[id])
    .filter(Boolean);
}

/** Sector ids whose interests support a given Class 10 stream recommendation. */
export function sectorIdsForStream(key: StreamKey): string[] {
  return Object.entries(SECTOR_TO_STREAM)
    .filter(([, keys]) => keys.includes(key))
    .map(([id]) => id);
}

/** Sector ids whose interests support a given Class 12 degree recommendation. */
export function sectorIdsForDegree(key: string): string[] {
  return Object.entries(SECTOR_TO_DEGREE)
    .filter(([, keys]) => keys.includes(key))
    .map(([id]) => id);
}
