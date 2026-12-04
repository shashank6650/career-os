import type { QuizQuestion, SectorId } from "./types";
import { OCCUPATION_BY_SERIAL } from "./catalog";
import { SECTOR_MAP } from "./sectors";
import type { Occupation } from "./types";

const S = (o: Record<string, number>) => o as Partial<Record<SectorId, number>>;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Which school subject do you look forward to most?",
    options: [
      { text: "Maths and Physics", scores: S({ "mechanical-manufacturing": 2, "electrical-power": 2, "software-it-ai": 2, "civil-engineering": 1 }), dims: ["analytical", "tech"] },
      { text: "Biology and health", scores: S({ "medicine-healthcare": 3, "agriculture-rural": 1, "science-research": 1 }), dims: ["analytical", "service"] },
      { text: "Social studies, history and languages", scores: S({ government: 2, "journalism-communication": 2, "law-judiciary": 2 }), dims: ["people", "structure"] },
      { text: "Art, music or design", scores: S({ "music-dance": 2, "design-arts-architecture": 2, "media-film": 2 }), dims: ["creative"] },
    ],
  },
  {
    id: 2,
    question: "It's a free weekend. What would you actually enjoy doing?",
    options: [
      { text: "Fix a gadget, bike or appliance", scores: S({ "mechanical-manufacturing": 2, "electrical-power": 2, "skilled-trades": 1 }), dims: ["things", "practical"] },
      { text: "Write, draw or publish something", scores: S({ "social-media-creator": 2, "journalism-communication": 2, "design-arts-architecture": 1 }), dims: ["creative", "words"] },
      { text: "Volunteer or help someone with a problem", scores: S({ "medicine-healthcare": 2, "education-teaching": 2, "police-defence": 1 }), dims: ["people", "service"] },
      { text: "Organise an event or sell something", scores: S({ "business-entrepreneurship": 2, "hospitality-food": 2, "retail-sales": 1 }), dims: ["enterprise", "leadership"] },
    ],
  },
  {
    id: 3,
    question: "Which work setting sounds most comfortable to you?",
    options: [
      { text: "An office with clear rules and files", scores: S({ government: 2, "banking-finance": 2, "law-judiciary": 1 }), dims: ["structure", "analytical"] },
      { text: "A workshop, factory or construction site", scores: S({ "mechanical-manufacturing": 2, "civil-engineering": 2, "skilled-trades": 1 }), dims: ["things", "outdoor"] },
      { text: "A studio, lab or creative space", scores: S({ "media-film": 2, "science-research": 2, "music-dance": 1 }), dims: ["creative", "analytical"] },
      { text: "Outdoors, on the move, meeting people", scores: S({ "transport-driving": 2, "agriculture-rural": 2, "police-defence": 1 }), dims: ["outdoor", "people"] },
    ],
  },
  {
    id: 4,
    question: "Do you prefer working mainly with people or with things?",
    options: [
      { text: "Mostly machines, tools and systems", scores: S({ "mechanical-manufacturing": 2, "electrical-power": 2, "software-it-ai": 2 }), dims: ["things", "analytical"] },
      { text: "Mostly people, listening and helping", scores: S({ "medicine-healthcare": 2, "education-teaching": 2, "retail-sales": 1 }), dims: ["people", "service"] },
      { text: "A mix of both", scores: S({ government: 1, "hospitality-food": 1, "logistics-supply-chain": 1, "education-teaching": 1 }), dims: ["people", "structure"] },
      { text: "Ideas, images and creative output", scores: S({ "design-arts-architecture": 2, "media-film": 2, "journalism-communication": 1 }), dims: ["creative"] },
    ],
  },
  {
    id: 5,
    question: "Which problem would you enjoy solving most?",
    options: [
      { text: "A machine that keeps breaking down", scores: S({ "mechanical-manufacturing": 2, "skilled-trades": 2, "electrical-power": 1 }), dims: ["things", "practical"] },
      { text: "A difficult puzzle, proof or program", scores: S({ "software-it-ai": 2, "science-research": 2, "banking-finance": 1 }), dims: ["analytical", "tech"] },
      { text: "Convincing someone to see your point", scores: S({ "law-judiciary": 2, "retail-sales": 2, "politics-public-life": 1 }), dims: ["people", "persuasion"] },
      { text: "Making something beautiful and useful", scores: S({ "design-arts-architecture": 2, "music-dance": 2, "media-film": 1 }), dims: ["creative"] },
    ],
  },
  {
    id: 6,
    question: "Where would you most like to work?",
    options: [
      { text: "Government or a public service", scores: S({ government: 3, "railways-metro": 1, "police-defence": 1 }), dims: ["structure", "service"] },
      { text: "A private company with growth", scores: S({ "software-it-ai": 2, "banking-finance": 2, "retail-sales": 1 }), dims: ["enterprise", "tech"] },
      { text: "My own business or freelance practice", scores: S({ "business-entrepreneurship": 3, "social-media-creator": 1, "hospitality-food": 1 }), dims: ["enterprise", "leadership"] },
      { text: "A mission-driven or creative organisation", scores: S({ "education-teaching": 2, "medicine-healthcare": 1, "media-film": 1, "science-research": 1 }), dims: ["service", "creative"] },
    ],
  },
  {
    id: 7,
    question: "Which day sounds most satisfying?",
    options: [
      { text: "Inspecting a bridge site and solving a design issue", scores: S({ "civil-engineering": 3, "skilled-trades": 1 }), dims: ["things", "outdoor"] },
      { text: "Treating patients and seeing them recover", scores: S({ "medicine-healthcare": 3 }), dims: ["people", "service"] },
      { text: "Building and shipping a working app", scores: S({ "software-it-ai": 3 }), dims: ["tech", "analytical"] },
      { text: "Performing on stage or releasing a video", scores: S({ "music-dance": 2, "media-film": 2, "social-media-creator": 1 }), dims: ["creative", "performance"] },
    ],
  },
  {
    id: 8,
    question: "Which strength do people notice in you?",
    options: [
      { text: "Numbers and logical thinking", scores: S({ "banking-finance": 2, "science-research": 2, "software-it-ai": 1 }), dims: ["analytical"] },
      { text: "Words, speaking and writing", scores: S({ "journalism-communication": 2, "law-judiciary": 2, "education-teaching": 1 }), dims: ["words", "people"] },
      { text: "Hands-on practical skill", scores: S({ "skilled-trades": 2, "mechanical-manufacturing": 2, "civil-engineering": 1 }), dims: ["things", "practical"] },
      { text: "Empathy and patience", scores: S({ "medicine-healthcare": 2, "education-teaching": 2, "hospitality-food": 1 }), dims: ["people", "service"] },
    ],
  },
  {
    id: 9,
    question: "In a team, which role do you naturally take?",
    options: [
      { text: "The leader who sets direction", scores: S({ government: 2, "business-entrepreneurship": 2, "police-defence": 1 }), dims: ["leadership", "structure"] },
      { text: "The builder who makes things work", scores: S({ "software-it-ai": 2, "civil-engineering": 2, "mechanical-manufacturing": 1 }), dims: ["tech", "things"] },
      { text: "The communicator who connects people", scores: S({ "retail-sales": 2, "journalism-communication": 2, "education-teaching": 1 }), dims: ["people", "words"] },
      { text: "The creator who brings new ideas", scores: S({ "design-arts-architecture": 2, "media-film": 2, "music-dance": 1 }), dims: ["creative"] },
    ],
  },
  {
    id: 10,
    question: "How much risk are you comfortable with?",
    options: [
      { text: "I want a stable salary and security", scores: S({ government: 3, "banking-finance": 1, "railways-metro": 1 }), dims: ["structure"] },
      { text: "Some risk, but with a steady base", scores: S({ "software-it-ai": 1, "medicine-healthcare": 1, "civil-engineering": 1, "retail-sales": 1 }), dims: ["analytical"] },
      { text: "High risk, high reward, my own venture", scores: S({ "business-entrepreneurship": 2, "social-media-creator": 2, "media-film": 1 }), dims: ["enterprise", "leadership"] },
      { text: "I want work with a mission", scores: S({ "police-defence": 2, "medicine-healthcare": 2, "education-teaching": 1 }), dims: ["service"] },
    ],
  },
  {
    id: 11,
    question: "Indoor desk, outdoor field or on the move?",
    options: [
      { text: "Indoor desk and computer", scores: S({ "software-it-ai": 2, "banking-finance": 2, "journalism-communication": 1 }), dims: ["analytical", "tech"] },
      { text: "Outdoor field work", scores: S({ "civil-engineering": 2, "agriculture-rural": 2, "police-defence": 1 }), dims: ["outdoor", "things"] },
      { text: "Travelling and moving between places", scores: S({ "transport-driving": 2, "logistics-supply-chain": 2, "hospitality-food": 1 }), dims: ["outdoor", "people"] },
      { text: "A studio, lab or performance space", scores: S({ "science-research": 2, "media-film": 2, "music-dance": 1 }), dims: ["creative", "analytical"] },
    ],
  },
  {
    id: 12,
    question: "If you had to study one field for four years, which would you choose?",
    options: [
      { text: "Engineering", scores: S({ "civil-engineering": 2, "mechanical-manufacturing": 2, "electrical-power": 2 }), dims: ["analytical", "things"] },
      { text: "Medicine or biological science", scores: S({ "medicine-healthcare": 3, "science-research": 1 }), dims: ["analytical", "service"] },
      { text: "Commerce, economics or finance", scores: S({ "banking-finance": 2, "business-entrepreneurship": 2, "logistics-supply-chain": 1 }), dims: ["analytical", "enterprise"] },
      { text: "Arts, law or design", scores: S({ "law-judiciary": 2, "design-arts-architecture": 2, "journalism-communication": 1 }), dims: ["creative", "words"] },
    ],
  },
  {
    id: 13,
    question: "Which public problem would you most like to fix?",
    options: [
      { text: "Bad roads, water and public infrastructure", scores: S({ "civil-engineering": 2, government: 2 }), dims: ["things", "service"] },
      { text: "Poor health and access to care", scores: S({ "medicine-healthcare": 3, "science-research": 1 }), dims: ["service", "people"] },
      { text: "Low-quality education", scores: S({ "education-teaching": 3 }), dims: ["people", "service"] },
      { text: "Environmental damage and food security", scores: S({ "agriculture-rural": 2, "science-research": 2, "other-specialised": 1 }), dims: ["outdoor", "analytical"] },
    ],
  },
  {
    id: 14,
    question: "Which tool would you reach for first?",
    options: [
      { text: "A computer and code", scores: S({ "software-it-ai": 3, "design-arts-architecture": 1 }), dims: ["tech", "analytical"] },
      { text: "A toolkit or machine", scores: S({ "mechanical-manufacturing": 2, "skilled-trades": 2, "electrical-power": 1 }), dims: ["things", "practical"] },
      { text: "A musical instrument", scores: S({ "music-dance": 3 }), dims: ["creative", "performance"] },
      { text: "A pen, camera or microphone", scores: S({ "journalism-communication": 2, "media-film": 2, "social-media-creator": 1 }), dims: ["words", "creative"] },
    ],
  },
  {
    id: 15,
    question: "Which of these would you enjoy more?",
    options: [
      { text: "Being on a public stage or screen", scores: S({ "media-film": 2, "social-media-creator": 2, "politics-public-life": 1 }), dims: ["performance", "people"] },
      { text: "Working quietly behind the scenes", scores: S({ "software-it-ai": 2, "science-research": 2, "logistics-supply-chain": 1 }), dims: ["analytical", "structure"] },
      { text: "Running a small team or shop", scores: S({ "business-entrepreneurship": 2, "retail-sales": 2, "hospitality-food": 1 }), dims: ["leadership", "enterprise"] },
      { text: "Helping one person at a time", scores: S({ "medicine-healthcare": 2, "education-teaching": 2, "law-judiciary": 1 }), dims: ["service", "people"] },
    ],
  },
  {
    id: 16,
    question: "How do you learn best?",
    options: [
      { text: "By doing with my hands", scores: S({ "skilled-trades": 2, "mechanical-manufacturing": 2, "agriculture-rural": 1 }), dims: ["practical", "things"] },
      { text: "By reading and analysing", scores: S({ "law-judiciary": 2, "science-research": 2, "banking-finance": 1 }), dims: ["analytical", "words"] },
      { text: "By watching, copying and practising", scores: S({ "music-dance": 2, "sports-fitness": 2, "hospitality-food": 1 }), dims: ["creative", "performance"] },
      { text: "By building and testing ideas", scores: S({ "software-it-ai": 2, "civil-engineering": 2, "design-arts-architecture": 1 }), dims: ["tech", "analytical"] },
    ],
  },
  {
    id: 17,
    question: "Which workplace would you like to walk into every day?",
    options: [
      { text: "A hospital or clinic", scores: S({ "medicine-healthcare": 3 }), dims: ["service", "people"] },
      { text: "A school or training centre", scores: S({ "education-teaching": 3 }), dims: ["people", "service"] },
      { text: "A court or legal office", scores: S({ "law-judiciary": 3 }), dims: ["analytical", "words"] },
      { text: "A railway station, depot or control room", scores: S({ "railways-metro": 3, "logistics-supply-chain": 1 }), dims: ["structure", "things"] },
    ],
  },
  {
    id: 18,
    question: "What matters most in your first job?",
    options: [
      { text: "High income and fast growth", scores: S({ "banking-finance": 2, "software-it-ai": 2, "business-entrepreneurship": 1 }), dims: ["enterprise", "analytical"] },
      { text: "Stability and service to society", scores: S({ government: 2, "medicine-healthcare": 1, "education-teaching": 1 }), dims: ["service", "structure"] },
      { text: "Creative freedom", scores: S({ "media-film": 2, "design-arts-architecture": 2, "music-dance": 1 }), dims: ["creative"] },
      { text: "Adventure and variety", scores: S({ "police-defence": 2, "transport-driving": 2, "hospitality-food": 1 }), dims: ["outdoor", "performance"] },
    ],
  },
  {
    id: 19,
    question: "How do you feel about physical activity at work?",
    options: [
      { text: "I want to be active and on my feet", scores: S({ "police-defence": 2, "sports-fitness": 2, "transport-driving": 1 }), dims: ["outdoor", "practical"] },
      { text: "Some movement is fine", scores: S({ "civil-engineering": 2, "hospitality-food": 2, "agriculture-rural": 1 }), dims: ["outdoor", "things"] },
      { text: "I prefer a desk-based role", scores: S({ "software-it-ai": 2, "banking-finance": 2, "journalism-communication": 1 }), dims: ["analytical", "structure"] },
      { text: "I want creative movement", scores: S({ "music-dance": 2, "sports-fitness": 2, "media-film": 1 }), dims: ["creative", "performance"] },
    ],
  },
  {
    id: 20,
    question: "Which headline would you want to work on?",
    options: [
      { text: "City gets a new flyover and metro line", scores: S({ "civil-engineering": 2, "railways-metro": 2, "government": 1 }), dims: ["things", "structure"] },
      { text: "New treatment cuts disease deaths", scores: S({ "medicine-healthcare": 2, "science-research": 2 }), dims: ["analytical", "service"] },
      { text: "Investigation exposes a major scam", scores: S({ "journalism-communication": 2, "law-judiciary": 2, "police-defence": 1 }), dims: ["words", "service"] },
      { text: "Startup creates 500 rural jobs", scores: S({ "business-entrepreneurship": 2, "agriculture-rural": 2, "logistics-supply-chain": 1 }), dims: ["enterprise", "leadership"] },
    ],
  },
  {
    id: 21,
    question: "Which work rhythm suits you?",
    options: [
      { text: "Fixed hours, predictable schedule", scores: S({ government: 2, "banking-finance": 2, "education-teaching": 1 }), dims: ["structure"] },
      { text: "Shifts, including nights", scores: S({ "railways-metro": 2, "medicine-healthcare": 2, "police-defence": 1 }), dims: ["structure", "service"] },
      { text: "Flexible hours, project bursts", scores: S({ "software-it-ai": 2, "social-media-creator": 2, "design-arts-architecture": 1 }), dims: ["creative", "tech"] },
      { text: "Seasonal or event-driven work", scores: S({ "hospitality-food": 2, "media-film": 2, "agriculture-rural": 1 }), dims: ["creative", "enterprise"] },
    ],
  },
  {
    id: 22,
    question: "Which achievement would make you proudest?",
    options: [
      { text: "Serving the country in uniform or public office", scores: S({ "police-defence": 2, government: 2, "railways-metro": 1 }), dims: ["service", "structure"] },
      { text: "Inventing something that people use", scores: S({ "software-it-ai": 2, "science-research": 2, "mechanical-manufacturing": 1 }), dims: ["tech", "analytical"] },
      { text: "Building a business from nothing", scores: S({ "business-entrepreneurship": 3, "retail-sales": 1 }), dims: ["enterprise", "leadership"] },
      { text: "Moving an audience with a performance", scores: S({ "music-dance": 2, "media-film": 2, "social-media-creator": 1 }), dims: ["creative", "performance"] },
    ],
  },
  {
    id: 23,
    question: "Your friends would describe you as...",
    options: [
      { text: "Practical and good with my hands", scores: S({ "skilled-trades": 2, "mechanical-manufacturing": 2, "civil-engineering": 1 }), dims: ["practical", "things"] },
      { text: "Curious and always asking why", scores: S({ "science-research": 2, "software-it-ai": 2, "journalism-communication": 1 }), dims: ["analytical", "tech"] },
      { text: "Persuasive and good with people", scores: S({ "retail-sales": 2, "law-judiciary": 2, "politics-public-life": 1 }), dims: ["people", "persuasion"] },
      { text: "Artistic and imaginative", scores: S({ "design-arts-architecture": 2, "music-dance": 2, "media-film": 1 }), dims: ["creative"] },
    ],
  },
  {
    id: 24,
    question: "You get a free work visit. Which would you choose?",
    options: [
      { text: "A factory floor or power plant", scores: S({ "mechanical-manufacturing": 2, "electrical-power": 2, "skilled-trades": 1 }), dims: ["things", "tech"] },
      { text: "A village farm or dairy", scores: S({ "agriculture-rural": 3 }), dims: ["outdoor", "practical"] },
      { text: "A film set or music studio", scores: S({ "media-film": 2, "music-dance": 2, "social-media-creator": 1 }), dims: ["creative", "performance"] },
      { text: "A hospital or health camp", scores: S({ "medicine-healthcare": 3 }), dims: ["service", "people"] },
    ],
  },
  {
    id: 25,
    question: "Five years from now, where do you see yourself?",
    options: [
      { text: "A government officer with a clear career path", scores: S({ government: 3, "railways-metro": 1, "police-defence": 1 }), dims: ["structure", "service"] },
      { text: "A specialist professional (engineer, doctor, lawyer)", scores: S({ "civil-engineering": 1, "medicine-healthcare": 1, "law-judiciary": 1, "software-it-ai": 1 }), dims: ["analytical", "professional"] },
      { text: "Running my own business", scores: S({ "business-entrepreneurship": 3, "hospitality-food": 1, "retail-sales": 1 }), dims: ["enterprise", "leadership"] },
      { text: "An artist or creator with my own audience", scores: S({ "music-dance": 2, "social-media-creator": 2, "media-film": 1 }), dims: ["creative", "performance"] },
    ],
  },
];

export const DIMENSIONS: Record<string, string> = {
  analytical: "analytical thinking",
  tech: "technology and systems",
  things: "working with things and machines",
  practical: "hands-on practical work",
  people: "working with people",
  service: "service and helping others",
  structure: "structure and clear rules",
  creative: "creativity and imagination",
  words: "words and communication",
  enterprise: "enterprise and business",
  leadership: "leadership",
  outdoor: "outdoor and field work",
  performance: "performance and public expression",
  persuasion: "persuasion",
  professional: "specialist professional depth",
};

const FLAGSHIPS: Record<SectorId, string[]> = {
  government: ["144", "125", "134"],
  "railways-metro": ["090", "093", "101"],
  "police-defence": ["145", "196", "210"],
  "civil-engineering": ["001", "002", "014"],
  "electrical-power": ["034", "044", "049"],
  "mechanical-manufacturing": ["060", "068", "080"],
  "software-it-ai": ["312", "296", "320"],
  "medicine-healthcare": ["255", "275", "276"],
  "transport-driving": ["220", "225", "243"],
  "logistics-supply-chain": ["356", "357", "364"],
  "retail-sales": ["377", "380", "385"],
  "agriculture-rural": ["395", "397", "401"],
  "hospitality-food": ["418", "422", "434"],
  "media-film": ["349", "1251", "1315"],
  "music-dance": ["1221", "1275", "1296"],
  "social-media-creator": ["332", "334", "342"],
  "journalism-communication": ["352", "326", "325"],
  "politics-public-life": ["125", "174", "144"],
  "law-judiciary": ["154", "186", "138"],
  "education-teaching": ["143", "153", "181"],
  "banking-finance": ["134", "383", "384"],
  "science-research": ["137", "292", "399"],
  "design-arts-architecture": ["022", "027", "350"],
  "sports-fitness": ["440", "441", "1301"],
  "skilled-trades": ["044", "082", "075"],
  "business-entrepreneurship": ["382", "377", "418"],
  "other-specialised": ["071", "070", "404"],
};

export interface QuizResultItem {
  occupation: Occupation;
  sectorName: string;
  score: number;
  percent: number;
  reason: string;
}

export interface QuizResult {
  items: QuizResultItem[];
  topDims: string[];
  answered: number;
}

export function computeQuizResult(answers: number[]): QuizResult {
  const sectorScores: Partial<Record<SectorId, number>> = {};
  const dimScores: Record<string, number> = {};

  answers.forEach((choice, qi) => {
    const q = QUIZ_QUESTIONS[qi];
    if (!q || choice == null) return;
    const opt = q.options[choice];
    if (!opt) return;
    for (const [sector, pts] of Object.entries(opt.scores)) {
      const k = sector as SectorId;
      sectorScores[k] = (sectorScores[k] ?? 0) + (pts ?? 0);
    }
    for (const d of opt.dims) {
      dimScores[d] = (dimScores[d] ?? 0) + 1;
    }
  });

  const ranked = (Object.entries(sectorScores) as [SectorId, number][])
    .sort((a, b) => b[1] - a[1]);
  const max = ranked[0]?.[1] ?? 1;

  const topDims = Object.entries(dimScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([d]) => d);

  const dimLabels = topDims.map((d) => DIMENSIONS[d] ?? d);

  const items: QuizResultItem[] = [];
  for (const [sector, score] of ranked) {
    if (items.length >= 3) break;
    const serials = FLAGSHIPS[sector];
    const occ = serials.map((s) => OCCUPATION_BY_SERIAL[s]).find(Boolean);
    if (!occ) continue;
    const sectorMeta = SECTOR_MAP[sector];
    items.push({
      occupation: occ,
      sectorName: sectorMeta.name,
      score,
      percent: Math.round((score / max) * 100),
      reason: `Your answers show strength in ${dimLabels.slice(0, 2).join(" and ")}. That fits the ${sectorMeta.name} sector, where ${occ.title} is a practical starting point. This is a suggestion from your interests, not a prediction of success.`,
    });
  }

  return { items, topDims, answered: answers.filter((a) => a != null).length };
}
