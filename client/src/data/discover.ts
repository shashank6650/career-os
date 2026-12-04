import { OCCUPATIONS } from "./catalog";
import { sectorScores, sectorPicks } from "./interestQuiz";
import type { Occupation } from "./types";

export type LevelGroup = "class10" | "class12" | "btech" | "graduate";

export interface EducationLevel {
  id: string;
  label: string;
  group: LevelGroup;
  description: string;
}

export const EDUCATION_LEVELS: EducationLevel[] = [
  {
    id: "class10",
    label: "Class 10",
    group: "class10",
    description: "Explore your interests and discover what you could study after Class 10.",
  },
  {
    id: "class12",
    label: "Class 12",
    group: "class12",
    description: "Tell us which course you are studying so we can explore relevant educational and career opportunities.",
  },
  { id: "btech1", label: "BTech 1st Year", group: "btech", description: "Tell us your engineering branch, technical knowledge, learning goals and career interests." },
  { id: "btech2", label: "BTech 2nd Year", group: "btech", description: "Tell us your engineering branch, technical knowledge, learning goals and career interests." },
  { id: "btech3", label: "BTech 3rd Year", group: "btech", description: "Tell us your engineering branch, technical knowledge, learning goals and career interests." },
  { id: "btech4", label: "BTech 4th Year", group: "btech", description: "Tell us your engineering branch, technical knowledge, learning goals and career interests." },
  {
    id: "bsc",
    label: "B.Sc (in progress)",
    group: "graduate",
    description: "Tell us your subject and interests so we can explore science and research pathways.",
  },
  {
    id: "bcom",
    label: "B.Com (in progress)",
    group: "graduate",
    description: "Tell us your commerce interests so we can explore finance, business and banking pathways.",
  },
  {
    id: "ba",
    label: "BA (in progress)",
    group: "graduate",
    description: "Tell us your humanities interests so we can explore law, media, design and civil-service pathways.",
  },
  {
    id: "diploma",
    label: "Diploma (in progress)",
    group: "graduate",
    description: "Tell us your trade or diploma field so we can explore technical and vocational pathways.",
  },
  {
    id: "graduate",
    label: "Already Graduated",
    group: "graduate",
    description: "Tell us what you studied, what you already know and where you want your career to go.",
  },
];

export function groupOf(levelId: string): LevelGroup {
  return EDUCATION_LEVELS.find((l) => l.id === levelId)?.group ?? "class10";
}

export interface Option {
  label: string;
  sectors: string[];
  keywords?: string[];
}

const SOFTWARE = "software-it-ai";
const CIVIL = "civil-engineering";
const MED = "medicine-healthcare";
const GOV = "government";
const BIZ = "business-entrepreneurship";
const FIN = "banking-finance";
const LAW = "law-judiciary";
const EDU = "education-teaching";
const DESIGN = "design-arts-architecture";
const MEDIA = "media-film";
const MUSIC = "music-dance";
const CREATOR = "social-media-creator";
const JOURNAL = "journalism-communication";
const SCIENCE = "science-research";
const AGRI = "agriculture-rural";
const DEF = "police-defence";
const RAIL = "railways-metro";
const ELEC = "electrical-power";
const MECH = "mechanical-manufacturing";
const SPORT = "sports-fitness";
const TRANSPORT = "transport-driving";
const SKILLED = "skilled-trades";
const HOSP = "hospitality-food";
const POL = "politics-public-life";
const LOG = "logistics-supply-chain";
const RETAIL = "retail-sales";

export const INTERESTS: Record<LevelGroup, Option[]> = {
  class10: [
    { label: "Science experiments", sectors: [SCIENCE, MED, ELEC], keywords: ["science", "laboratory", "research"] },
    { label: "Mathematics puzzles", sectors: [SOFTWARE, SCIENCE, FIN], keywords: ["mathematics", "statistics", "data"] },
    { label: "Computers and coding", sectors: [SOFTWARE], keywords: ["software", "computer", "programmer"] },
    { label: "Business and money", sectors: [BIZ, FIN, RETAIL], keywords: ["business", "finance", "account"] },
    { label: "Drawing and design", sectors: [DESIGN, MEDIA], keywords: ["design", "architect", "artist"] },
    { label: "Writing and speaking", sectors: [JOURNAL, LAW, POL], keywords: ["writer", "journalist", "communication"] },
    { label: "Music and performance", sectors: [MUSIC, MEDIA], keywords: ["music", "dance", "performer"] },
    { label: "Sports and fitness", sectors: [SPORT], keywords: ["sport", "coach", "fitness"] },
    { label: "Helping people", sectors: [MED, EDU, GOV], keywords: ["health", "teacher", "social"] },
    { label: "Building and repairing", sectors: [CIVIL, SKILLED, MECH], keywords: ["construction", "technician", "mechanic"] },
    { label: "Nature and agriculture", sectors: [AGRI, SCIENCE], keywords: ["agriculture", "environment", "forest"] },
    { label: "Law and society", sectors: [LAW, POL, GOV], keywords: ["law", "legal", "administration"] },
  ],
  class12: [
    { label: "Engineering and technology", sectors: [SOFTWARE, MECH, CIVIL, ELEC], keywords: ["engineer", "technical"] },
    { label: "Medicine and health", sectors: [MED], keywords: ["medical", "health", "nurse", "doctor"] },
    { label: "Computer science and AI", sectors: [SOFTWARE], keywords: ["software", "artificial intelligence", "data"] },
    { label: "Business and finance", sectors: [BIZ, FIN, RETAIL], keywords: ["business", "finance", "bank"] },
    { label: "Law and civil services", sectors: [LAW, GOV, POL], keywords: ["law", "civil service", "administration"] },
    { label: "Design and media", sectors: [DESIGN, MEDIA, CREATOR], keywords: ["design", "film", "creative"] },
    { label: "Teaching and research", sectors: [EDU, SCIENCE], keywords: ["teacher", "research", "professor"] },
    { label: "Defence and police", sectors: [DEF, GOV], keywords: ["defence", "police", "army"] },
    { label: "Agriculture and environment", sectors: [AGRI, SCIENCE], keywords: ["agriculture", "environment"] },
    { label: "Sports", sectors: [SPORT], keywords: ["sport", "fitness"] },
    { label: "Arts and music", sectors: [MUSIC, DESIGN], keywords: ["music", "dance", "art"] },
    { label: "Still exploring", sectors: [], keywords: [] },
  ],
  btech: [
    { label: "Software and coding", sectors: [SOFTWARE], keywords: ["software", "developer", "programmer"] },
    { label: "AI and machine learning", sectors: [SOFTWARE, SCIENCE], keywords: ["artificial intelligence", "machine learning", "data scientist"] },
    { label: "Data and analytics", sectors: [SOFTWARE, FIN], keywords: ["data", "analyst", "analytics"] },
    { label: "Electronics and embedded", sectors: [ELEC, SOFTWARE], keywords: ["electronics", "embedded", "vlsi"] },
    { label: "Mechanical systems", sectors: [MECH], keywords: ["mechanical", "manufacturing", "automobile"] },
    { label: "Civil and infrastructure", sectors: [CIVIL], keywords: ["civil", "construction", "structural"] },
    { label: "Energy and power", sectors: [ELEC], keywords: ["power", "energy", "electrical"] },
    { label: "Robotics and automation", sectors: [MECH, ELEC, SOFTWARE], keywords: ["robotics", "automation"] },
    { label: "Cybersecurity", sectors: [SOFTWARE], keywords: ["security", "cyber"] },
    { label: "Research and development", sectors: [SCIENCE], keywords: ["research", "scientist"] },
    { label: "Product and design", sectors: [DESIGN, SOFTWARE], keywords: ["product", "design", "ux"] },
    { label: "Entrepreneurship", sectors: [BIZ], keywords: ["entrepreneur", "business"] },
  ],
  graduate: [
    { label: "Software development", sectors: [SOFTWARE], keywords: ["software", "developer"] },
    { label: "AI and data science", sectors: [SOFTWARE, SCIENCE], keywords: ["data", "machine learning", "artificial intelligence"] },
    { label: "Finance and banking", sectors: [FIN], keywords: ["finance", "bank", "account"] },
    { label: "Management and consulting", sectors: [BIZ], keywords: ["manager", "consultant", "business"] },
    { label: "Government services", sectors: [GOV], keywords: ["government", "civil service", "administration"] },
    { label: "Healthcare", sectors: [MED], keywords: ["health", "medical", "nurse"] },
    { label: "Education and research", sectors: [EDU, SCIENCE], keywords: ["teacher", "research", "professor"] },
    { label: "Design and media", sectors: [DESIGN, MEDIA, CREATOR], keywords: ["design", "media", "creative"] },
    { label: "Law", sectors: [LAW], keywords: ["law", "legal"] },
    { label: "Entrepreneurship", sectors: [BIZ], keywords: ["entrepreneur", "business"] },
    { label: "Core engineering", sectors: [MECH, CIVIL, ELEC], keywords: ["engineer", "technical"] },
    { label: "Still exploring", sectors: [], keywords: [] },
  ],
};

export const STRENGTHS: Option[] = [
  { label: "Problem-solving", sectors: [SOFTWARE, MECH, CIVIL], keywords: ["problem", "engineer"] },
  { label: "Logical thinking", sectors: [SOFTWARE, FIN, SCIENCE], keywords: ["logic", "analysis"] },
  { label: "Creativity", sectors: [DESIGN, MEDIA, MUSIC], keywords: ["creative", "design"] },
  { label: "Communication", sectors: [JOURNAL, EDU, HOSP], keywords: ["communication", "teacher"] },
  { label: "Leadership", sectors: [BIZ, DEF, POL], keywords: ["manager", "leader"] },
  { label: "Mathematics", sectors: [FIN, SOFTWARE, SCIENCE], keywords: ["mathematics", "statistics"] },
  { label: "Scientific thinking", sectors: [SCIENCE, MED], keywords: ["research", "scientist"] },
  { label: "Technical ability", sectors: [ELEC, MECH, SOFTWARE], keywords: ["technical", "technician"] },
  { label: "Practical, hands-on work", sectors: [SKILLED, CIVIL, MECH], keywords: ["technician", "operator"] },
  { label: "Teamwork", sectors: [HOSP, SPORT, RAIL], keywords: ["team"] },
  { label: "Research and analysis", sectors: [SCIENCE, GOV, FIN], keywords: ["research", "analyst"] },
  { label: "Organisation and planning", sectors: [LOG, GOV, BIZ], keywords: ["manager", "planner"] },
];

export const PACE_OPTIONS = [
  "Learning by doing",
  "Learning from books and theory",
  "Working alone",
  "Working in a team",
  "Structured classes and deadlines",
  "Self-directed exploration",
  "Projects and experiments",
  "Field visits and real workplaces",
  "Competitive challenges",
  "A calm, steady environment",
];

export const GOALS: Record<LevelGroup, string[]> = {
  class10: ["A stable government career", "A respected private-sector career", "Starting my own business", "Higher studies and research", "Creative or freelance work", "Helping people directly", "Still exploring"],
  class12: ["A stable government career", "A strong private-sector career", "Higher studies in India", "Studying abroad", "Starting my own business", "Research", "Creative or freelance work", "Still exploring"],
  btech: ["Campus placements", "Off-campus placements", "Internships", "Higher studies (M.Tech/MS)", "Government jobs (GATE/PSU/ESE)", "Research", "Entrepreneurship", "Freelancing", "International opportunities", "Technical certifications", "Still exploring"],
  graduate: ["Get my first job", "Change my current career direction", "Prepare for government examinations", "Pursue higher studies", "Get professional certifications", "Develop new technical skills", "Start a business", "Explore freelancing", "Find international opportunities", "Still exploring"],
};

export const CLASS10_SUBJECTS = ["Mathematics", "Science", "Social Science", "English", "Hindi / regional language", "Computer applications", "Art and craft", "Physical education"];
export const CLASS10_INCLINATION: Option[] = [
  { label: "Science", sectors: [SCIENCE, MED, ELEC], keywords: ["science"] },
  { label: "Mathematics", sectors: [SOFTWARE, FIN, SCIENCE], keywords: ["mathematics"] },
  { label: "Commerce", sectors: [FIN, BIZ, RETAIL], keywords: ["commerce", "finance", "business"] },
  { label: "Humanities", sectors: [LAW, EDU, POL], keywords: ["humanities", "social"] },
  { label: "Arts", sectors: [DESIGN, MUSIC, MEDIA], keywords: ["art", "design", "music"] },
  { label: "Practical skills", sectors: [SKILLED, MECH, CIVIL], keywords: ["technician", "trade"] },
];
export const CLASS10_STREAMS = ["MPC", "BiPC", "Commerce", "Arts / Humanities", "Diploma pathways", "Vocational pathways", "Not sure yet"];
export const STREAM_INFO: Record<string, { summary: string; subjects: string; opens: string }> = {
  MPC: { summary: "Mathematics, Physics and Chemistry — the traditional route into engineering and the physical sciences.", subjects: "Maths, Physics, Chemistry", opens: "Engineering, architecture, defence technical branches, BSc and research." },
  BiPC: { summary: "Biology, Physics and Chemistry — the route into medicine and the life sciences.", subjects: "Biology, Physics, Chemistry", opens: "Medicine, dentistry, nursing, pharmacy, biotechnology, agriculture and allied health." },
  Commerce: { summary: "Accountancy, business studies and economics — the route into finance, trade and management.", subjects: "Accountancy, Business Studies, Economics", opens: "BCom, CA/CS foundations, banking, management and entrepreneurship." },
  "Arts / Humanities": { summary: "History, political science, languages and psychology — the route into law, civil services, media and social sciences.", subjects: "History, Political Science, Psychology, Languages", opens: "Law, journalism, civil services, design, teaching and social research." },
  "Diploma pathways": { summary: "A polytechnic diploma after Class 10 — practical, shorter and skills-first, with lateral entry into a degree later.", subjects: "Trade-specific technical subjects", opens: "Engineering technician roles, site work, and lateral entry into B.Tech." },
  "Vocational pathways": { summary: "NSQF-aligned vocational courses that build a trade skill while you continue school.", subjects: "Trade-specific practical modules", opens: "Skilled trades, retail, healthcare support, IT support and self-employment." },
};

export const CLASS12_COURSES = ["MPC", "BiPC", "Commerce", "Arts / Humanities", "Vocational / Other", "Other courses"];
export const COURSE_FOCUS: Record<string, Option[]> = {
  MPC: [
    { label: "Engineering", sectors: [SOFTWARE, MECH, CIVIL, ELEC], keywords: ["engineer"] },
    { label: "Computer science", sectors: [SOFTWARE], keywords: ["software", "computer"] },
    { label: "Artificial intelligence", sectors: [SOFTWARE], keywords: ["artificial intelligence", "machine learning"] },
    { label: "Mathematics", sectors: [SCIENCE, FIN], keywords: ["mathematics", "statistics"] },
    { label: "Physics", sectors: [SCIENCE], keywords: ["physicist", "physics"] },
    { label: "Architecture", sectors: [DESIGN, CIVIL], keywords: ["architect"] },
    { label: "Pure sciences", sectors: [SCIENCE], keywords: ["scientist", "research"] },
    { label: "Statistics", sectors: [SCIENCE, FIN], keywords: ["statistician", "data"] },
    { label: "Defence opportunities", sectors: [DEF], keywords: ["defence", "army", "navy", "air force"] },
  ],
  BiPC: [
    { label: "Medicine", sectors: [MED], keywords: ["doctor", "physician"] },
    { label: "Dentistry", sectors: [MED], keywords: ["dentist", "dental"] },
    { label: "Nursing", sectors: [MED], keywords: ["nurse", "nursing"] },
    { label: "Pharmacy", sectors: [MED], keywords: ["pharmacist", "pharmacy"] },
    { label: "Biotechnology", sectors: [SCIENCE, MED], keywords: ["biotechnology", "biotech"] },
    { label: "Agriculture", sectors: [AGRI], keywords: ["agriculture", "agronom"] },
    { label: "Biological sciences", sectors: [SCIENCE], keywords: ["biology", "biologist"] },
    { label: "Allied healthcare", sectors: [MED], keywords: ["physiotherapy", "laboratory", "radiology"] },
    { label: "Veterinary sciences", sectors: [AGRI, MED], keywords: ["veterinary"] },
    { label: "Research", sectors: [SCIENCE], keywords: ["research"] },
  ],
  Commerce: [
    { label: "Accounting", sectors: [FIN], keywords: ["accountant", "audit"] },
    { label: "Finance", sectors: [FIN], keywords: ["finance", "bank"] },
    { label: "Business management", sectors: [BIZ], keywords: ["manager", "business"] },
    { label: "Economics", sectors: [FIN, GOV], keywords: ["economist", "economics"] },
    { label: "Banking", sectors: [FIN], keywords: ["bank"] },
    { label: "Entrepreneurship", sectors: [BIZ], keywords: ["entrepreneur"] },
    { label: "Marketing", sectors: [BIZ, RETAIL, CREATOR], keywords: ["marketing"] },
    { label: "Business analytics", sectors: [FIN, SOFTWARE], keywords: ["analyst", "analytics"] },
    { label: "Professional qualifications", sectors: [FIN], keywords: ["chartered", "company secretary"] },
  ],
  "Arts / Humanities": [
    { label: "Psychology", sectors: [MED, EDU], keywords: ["psycholog"] },
    { label: "Law", sectors: [LAW], keywords: ["lawyer", "legal"] },
    { label: "Journalism", sectors: [JOURNAL, MEDIA], keywords: ["journalist"] },
    { label: "Civil services", sectors: [GOV, POL], keywords: ["civil service", "administration"] },
    { label: "Social sciences", sectors: [SCIENCE, GOV], keywords: ["social"] },
    { label: "Design", sectors: [DESIGN], keywords: ["designer"] },
    { label: "Languages", sectors: [EDU, JOURNAL], keywords: ["language", "translator"] },
    { label: "Education", sectors: [EDU], keywords: ["teacher"] },
    { label: "Creative professions", sectors: [MUSIC, MEDIA, CREATOR], keywords: ["creative", "artist"] },
    { label: "Public administration", sectors: [GOV, POL], keywords: ["administration"] },
  ],
  "Vocational / Other": [
    { label: "Information technology", sectors: [SOFTWARE], keywords: ["software", "it support"] },
    { label: "Healthcare support", sectors: [MED], keywords: ["health", "nurse"] },
    { label: "Retail and sales", sectors: [RETAIL], keywords: ["retail", "sales"] },
    { label: "Hospitality", sectors: [HOSP], keywords: ["hotel", "chef", "hospitality"] },
    { label: "Automobile and mechanical", sectors: [MECH], keywords: ["automobile", "mechanic"] },
    { label: "Electrical trades", sectors: [ELEC, SKILLED], keywords: ["electrician", "electrical"] },
    { label: "Beauty and wellness", sectors: [SKILLED], keywords: ["beauty", "wellness"] },
    { label: "Logistics", sectors: [LOG], keywords: ["logistics", "warehouse"] },
  ],
};

export const BTECH_BRANCHES = [
  "Computer Science and Engineering (CSE)",
  "CSE — Artificial Intelligence and Machine Learning",
  "CSE — Data Science",
  "Information Technology (IT)",
  "Electronics and Communication Engineering (ECE)",
  "Electrical and Electronics Engineering (EEE)",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Biotechnology",
  "Other",
];

export const BRANCH_SECTORS: Record<string, string[]> = {
  CSE: [SOFTWARE],
  "CSE — Artificial Intelligence and Machine Learning": [SOFTWARE, SCIENCE],
  "CSE — Data Science": [SOFTWARE, FIN],
  IT: [SOFTWARE],
  ECE: [ELEC, SOFTWARE],
  EEE: [ELEC],
  Mechanical: [MECH],
  Civil: [CIVIL],
  Chemical: [MECH, SCIENCE],
  Biotechnology: [SCIENCE, MED],
};

export const TECH_SKILLS = [
  "C Programming", "Python", "Java", "C++", "HTML", "CSS", "JavaScript", "SQL",
  "Data Structures and Algorithms", "Machine Learning", "Artificial Intelligence",
  "Cloud Computing", "Cybersecurity", "AutoCAD", "MATLAB", "Embedded Systems",
];
export const PROFICIENCY = ["Beginner", "Basic knowledge", "Intermediate", "Advanced"];

export const BTECH_INTERESTS: Record<string, Option[]> = {
  software: [
    { label: "Software development", sectors: [SOFTWARE], keywords: ["software", "developer"] },
    { label: "Web development", sectors: [SOFTWARE], keywords: ["web", "frontend"] },
    { label: "App development", sectors: [SOFTWARE], keywords: ["mobile", "app"] },
    { label: "Artificial intelligence", sectors: [SOFTWARE], keywords: ["artificial intelligence"] },
    { label: "Machine learning", sectors: [SOFTWARE], keywords: ["machine learning", "data"] },
    { label: "Data science", sectors: [SOFTWARE], keywords: ["data scientist", "analytics"] },
    { label: "Cybersecurity", sectors: [SOFTWARE], keywords: ["security"] },
    { label: "Cloud computing", sectors: [SOFTWARE], keywords: ["cloud"] },
    { label: "Robotics and automation", sectors: [MECH, ELEC], keywords: ["robotics"] },
    { label: "IoT and embedded systems", sectors: [ELEC], keywords: ["embedded", "iot"] },
    { label: "Research and development", sectors: [SCIENCE], keywords: ["research"] },
    { label: "Entrepreneurship", sectors: [BIZ], keywords: ["entrepreneur"] },
  ],
  electronics: [
    { label: "VLSI design", sectors: [ELEC], keywords: ["vlsi", "chip"] },
    { label: "Embedded systems", sectors: [ELEC], keywords: ["embedded"] },
    { label: "Electronics design", sectors: [ELEC], keywords: ["electronics"] },
    { label: "Telecommunications", sectors: [ELEC], keywords: ["telecom"] },
    { label: "Robotics and automation", sectors: [ELEC, MECH], keywords: ["robotics"] },
    { label: "IoT", sectors: [ELEC, SOFTWARE], keywords: ["iot"] },
    { label: "Power systems", sectors: [ELEC], keywords: ["power"] },
    { label: "Software development", sectors: [SOFTWARE], keywords: ["software"] },
    { label: "Research and development", sectors: [SCIENCE], keywords: ["research"] },
  ],
  mechanical: [
    { label: "Automobile engineering", sectors: [MECH], keywords: ["automobile"] },
    { label: "Manufacturing and production", sectors: [MECH], keywords: ["manufacturing", "production"] },
    { label: "Robotics and automation", sectors: [MECH], keywords: ["robotics", "automation"] },
    { label: "Thermal and energy systems", sectors: [MECH, ELEC], keywords: ["thermal", "energy"] },
    { label: "Aerospace and defence", sectors: [DEF, MECH], keywords: ["aerospace", "defence"] },
    { label: "Industrial design", sectors: [DESIGN, MECH], keywords: ["design"] },
    { label: "Core engineering", sectors: [MECH], keywords: ["mechanical"] },
    { label: "Research and development", sectors: [SCIENCE], keywords: ["research"] },
  ],
  civil: [
    { label: "Structural engineering", sectors: [CIVIL], keywords: ["structural"] },
    { label: "Construction management", sectors: [CIVIL], keywords: ["construction", "site"] },
    { label: "Transport and infrastructure", sectors: [CIVIL, RAIL], keywords: ["infrastructure", "transport"] },
    { label: "Water and environment", sectors: [CIVIL, SCIENCE], keywords: ["water", "environment"] },
    { label: "Urban planning", sectors: [CIVIL, DESIGN], keywords: ["planning", "urban"] },
    { label: "Geotechnical engineering", sectors: [CIVIL], keywords: ["geotechnical", "soil"] },
    { label: "Core engineering", sectors: [CIVIL], keywords: ["civil"] },
    { label: "Research and development", sectors: [SCIENCE], keywords: ["research"] },
  ],
  other: [
    { label: "Core engineering", sectors: [MECH, ELEC, CIVIL], keywords: ["engineer"] },
    { label: "Research and development", sectors: [SCIENCE], keywords: ["research"] },
    { label: "Software development", sectors: [SOFTWARE], keywords: ["software"] },
    { label: "Data and analytics", sectors: [SOFTWARE, FIN], keywords: ["data"] },
    { label: "Product and design", sectors: [DESIGN], keywords: ["design"] },
    { label: "Entrepreneurship", sectors: [BIZ], keywords: ["entrepreneur"] },
  ],
};

export function interestsForBranch(branch: string): Option[] {
  if (branch.includes("CSE") || branch.includes("Information Technology")) return BTECH_INTERESTS.software;
  if (branch.includes("Electronics") || branch.includes("Electrical")) return BTECH_INTERESTS.electronics;
  if (branch.includes("Mechanical") || branch.includes("Chemical")) return BTECH_INTERESTS.mechanical;
  if (branch.includes("Civil")) return BTECH_INTERESTS.civil;
  return BTECH_INTERESTS.other;
}

export function learningGoalsFor(branch: string, known: string[]): string[] {
  const base = ["DSA and problem solving", "Python for projects", "Web development (HTML/CSS/JS)", "SQL and databases", "Git and GitHub", "Cloud fundamentals", "Machine learning basics", "System design", "Communication and interviews", "Aptitude and placement preparation"];
  const branchExtra = branch.includes("Civil")
    ? ["AutoCAD and drafting", "STAAD Pro / structural analysis", "Site execution and quantity surveying"]
    : branch.includes("Mechanical") || branch.includes("Chemical")
      ? ["CAD and SolidWorks", "MATLAB and simulation", "Manufacturing processes", "Six Sigma and lean basics"]
      : branch.includes("Electronics") || branch.includes("Electrical")
        ? ["Embedded C", "VLSI and digital design", "MATLAB and signals", "Power systems"]
        : ["React and frontend", "Node.js and APIs", "Deep learning", "Cybersecurity fundamentals"];
  return [...base, ...branchExtra].filter((s) => {
    return !known.some((k) => k.toLowerCase() === s.toLowerCase());
  });
}

export const GRAD_QUALS = ["BTech", "BE", "BSc", "BCom", "BA", "BBA", "BCA", "BPharm", "MBBS", "Diploma", "MCA", "MBA", "MTech", "Other"];
export const GRAD_SKILLS = [
  "C Programming", "Python", "Java", "C++", "HTML and CSS", "JavaScript", "SQL",
  "Data Structures and Algorithms", "Artificial Intelligence", "Machine Learning", "Data Analytics",
  "Cloud Computing", "Cybersecurity", "MS Excel", "Power BI", "Accounting", "Financial Analysis",
  "AutoCAD", "MATLAB", "Project Management", "Communication",
];

export const GRAD_INTERESTS: Option[] = INTERESTS.graduate;

export const GRAD_GOALS = GOALS.graduate;

export interface DiscoverAnswers {
  name: string;
  level: string;
  interests: string[];
  interestCustom: string;
  strengths: string[];
  improve: string[];
  pace: string[];
  paceCustom: string;
  goals: string[];
  goalCustom: string;
  subjects: string[];
  comfort: string[];
  inclination: string[];
  streams: string[];
  diploma: string;
  aspiration: string;
  path: string;
  course: string;
  courseCustom: string;
  focus: string[];
  focusCustom: string;
  furtherEdu: string[];
  branch: string;
  branchCustom: string;
  skills: Record<string, string>;
  skillCustom: string;
  learn: string[];
  learnCustom: string;
  techInterests: string[];
  btechGoals: string[];
  env: string;
  qualification: string;
  qualCustom: string;
  specialization: string;
  gradYear: string;
  gradSkills: Record<string, string>;
  gradLearn: string[];
  gradInterests: string[];
  gradGoals: string[];
  situation: string;
  ratings: Record<string, number>;
  picks: Record<string, number | number[]>;
}

export const EMPTY_ANSWERS: DiscoverAnswers = {
  name: "", level: "", interests: [], interestCustom: "", strengths: [], improve: [],
  pace: [], paceCustom: "", goals: [], goalCustom: "", subjects: [], comfort: [],
  inclination: [], streams: [], diploma: "", aspiration: "", path: "",
  course: "", courseCustom: "", focus: [], focusCustom: "", furtherEdu: [],
  branch: "", branchCustom: "", skills: {}, skillCustom: "", learn: [], learnCustom: "",
  techInterests: [], btechGoals: [], env: "", qualification: "", qualCustom: "",
  specialization: "", gradYear: "", gradSkills: {}, gradLearn: [], gradInterests: [],
  gradGoals: [], situation: "",
  ratings: {},
  picks: {},
};

export interface Recommendation {
  occupation: Occupation;
  reason: string;
  score: number;
}

function allSelectedOptions(a: DiscoverAnswers): Option[] {
  const g = groupOf(a.level);
  const out: Option[] = [];
  const pick = (list: Option[], labels: string[]) => list.filter((o) => labels.includes(o.label));
  out.push(...pick(INTERESTS[g], a.interests));
  out.push(...pick(STRENGTHS, a.strengths));
  if (g === "class10") out.push(...pick(CLASS10_INCLINATION, a.inclination));
  if (g === "class12") out.push(...pick(COURSE_FOCUS[a.course] ?? [], a.focus));
  if (g === "btech") out.push(...pick(interestsForBranch(a.branch), a.techInterests));
  if (g === "graduate") out.push(...pick(GRAD_INTERESTS, a.gradInterests));
  return out;
}

export function recommend(a: DiscoverAnswers, limit = 6): { recs: Recommendation[]; sectorIds: string[] } {
  const opts = allSelectedOptions(a);
  const sectorWeight = new Map<string, { weight: number; label: string }>();
  for (const o of opts) {
    for (const s of o.sectors) {
      const prev = sectorWeight.get(s);
      sectorWeight.set(s, { weight: (prev?.weight ?? 0) + 1, label: prev?.label ?? o.label });
    }
  }
  const picks = sectorPicks(a);
  for (const [sector, score] of Object.entries(sectorScores(a))) {
    const prev = sectorWeight.get(sector);
    const label = picks[sector]?.[0] ?? "your 25 answers";
    sectorWeight.set(sector, { weight: (prev?.weight ?? 0) + score * 1.2, label: prev?.label ?? label });
  }
  for (const [serial, score] of Object.entries(a.ratings ?? {})) {
    if (score < 2) continue;
    const occ = OCCUPATIONS.find((o) => o.serial === serial);
    if (!occ) continue;
    const prev = sectorWeight.get(occ.sector);
    sectorWeight.set(occ.sector, { weight: (prev?.weight ?? 0) + score, label: prev?.label ?? "your 25-question answers" });
  }
  const keywords = opts.flatMap((o) => [o.label, ...(o.keywords ?? [])].map((k) => k.toLowerCase()));

  const scored = OCCUPATIONS.map((o) => {
    const hay = `${o.title} ${o.summary} ${o.subcategory} ${o.sectorName}`.toLowerCase();
    let score = o.coverage === "Detailed profile" ? 2.5 : 0;
    const rating = a.ratings?.[o.serial];
    if (rating !== undefined) score += rating * 1.5;
    const hit = sectorWeight.get(o.sector);
    if (hit) score += 4 + hit.weight;
    for (const k of keywords) {
      if (k.length > 2 && hay.includes(k)) score += 1.5;
    }
    if (a.level.startsWith("btech")) {
      if (/^(software engineer|backend developer|frontend developer|full-stack developer|data scientist|data analyst|devops engineer|cloud engineer|machine learning engineer)$/i.test(o.title)) score += 10;
      else if (/software engineer|backend|front[- ]?end|full[- ]?stack|machine learning|data scientist|data engineer|devops|cloud|site reliability|android|ios|developer|architect|scientist/i.test(o.title)) score += 6;
      else if (/engineer/i.test(o.title)) score += 3;
      if (/qa|quality|prompt|annotation|evaluator|trainer|content/i.test(o.title)) score -= 2.5;
    } else if (a.level === "class10") {
      if (/apprentice|technician|assistant|trainee|operator/i.test(o.title)) score += 2;
    } else if (a.level === "graduate") {
      if (/senior|specialist|manager|consultant|analyst/i.test(o.title)) score += 1.5;
    }
    const reasonParts: string[] = [];
    if (hit) reasonParts.push(`you chose “${hit.label}”, which points to ${o.sectorName}`);
    if (score <= 2.5 && o.coverage === "Detailed profile") score += 0.5;
    return { occupation: o, score, reason: reasonParts[0] ?? `it sits in ${o.sectorName} and is a well-documented Career OS profile` };
  })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || x.occupation.serial.localeCompare(y.occupation.serial));

  const seen = new Set<string>();
  const recs: Recommendation[] = [];
  for (const s of scored) {
    const key = s.occupation.title.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    recs.push(s);
    if (recs.length >= limit) break;
  }
  const sectorIds = Array.from(new Set(recs.map((r) => r.occupation.sector)));
  return { recs, sectorIds };
}

export const YEAR_GUIDANCE: Record<string, string[]> = {
  btech1: [
    "Build strong maths and programming foundations before chasing advanced tools.",
    "Explore two or three technical domains through small projects.",
    "Join one technical club and keep a simple learning log.",
    "Understand the career fields your branch can lead to — no placement pressure yet.",
  ],
  btech2: [
    "Pick one or two specialisations and go deeper than the syllabus.",
    "Build two intermediate projects you can explain end to end.",
    "Start a portfolio and a GitHub profile; contribute to a club or hackathon.",
    "Explore internship eligibility and technical competitions.",
  ],
  btech3: [
    "Apply for internships and industry-relevant projects.",
    "Strengthen DSA, core subjects and role-specific skills.",
    "Build a resume and a project portfolio with measurable outcomes.",
    "Start interview preparation and explore higher-study options.",
  ],
  btech4: [
    "Run campus and off-campus placement applications in parallel.",
    "Match your profile to specific job roles and tailor your resume.",
    "Prepare for interviews, aptitude tests and core-subject rounds.",
    "Keep higher studies, competitive exams and entrepreneurship as explicit alternatives.",
  ],
};
