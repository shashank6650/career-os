export type SectorId =
  | "government"
  | "railways-metro"
  | "police-defence"
  | "civil-engineering"
  | "electrical-power"
  | "mechanical-manufacturing"
  | "software-it-ai"
  | "medicine-healthcare"
  | "transport-driving"
  | "logistics-supply-chain"
  | "retail-sales"
  | "agriculture-rural"
  | "hospitality-food"
  | "media-film"
  | "music-dance"
  | "social-media-creator"
  | "journalism-communication"
  | "politics-public-life"
  | "law-judiciary"
  | "education-teaching"
  | "banking-finance"
  | "science-research"
  | "design-arts-architecture"
  | "sports-fitness"
  | "skilled-trades"
  | "business-entrepreneurship"
  | "other-specialised";

export interface Sector {
  id: SectorId;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accent: string;
  subcategories: string[];
  extraSerials: string[];
  pathwayOnly?: boolean;
  pathwayNote?: string;
  officialLinks?: { label: string; url: string; source: SourceQuality }[];
}

export type SourceQuality =
  | "Official government source"
  | "Official employer source"
  | "Verified training provider"
  | "Established job platform"
  | "Unverified external source";

export interface Link {
  label: string;
  url: string;
  source?: SourceQuality;
}

export interface Occupation {
  id: string;
  serial: string;
  title: string;
  aliases: string[];
  sector: SectorId;
  sectorName: string;
  subcategory: string;
  summary: string;
  whatItIs: string;
  responsibilities: string[];
  eligibility: string;
  educationRoute: string[];
  entranceExams: string[];
  skills: string[];
  howToStart: string[];
  progression: string[];
  relatedCareers: string[];
  relatedBusinesses: string[];
  officialLinks: Link[];
  employmentSectors: string[];
  employmentTypes: string[];
  skillLevel: string;
  educationPathway: string;
  salaryNote: string;
  growth: string;
  nco: string;
  ncs: string;
  verification: "Verified from official source" | "Catalogue entry – verify before acting";
  lastVerified: string;
  coverage: "Detailed profile" | "Catalogue entry";
  emerging?: boolean;
}

export type BusinessGroup =
  | "Traditional"
  | "Technology and digital"
  | "Media and creative"
  | "Professional and service"
  | "New-age and other"
  | "Music and dance";

export interface Business {
  id: string;
  title: string;
  group: BusinessGroup;
  summary: string;
  customers: string;
  revenue: string[];
  skills: string[];
  education: string;
  entry: string[];
  resources: string[];
  licences: string[];
  operations: string[];
  risks: string[];
  growth: string[];
  employment: string;
  smallScale: string;
  schemes: Link[];
  investmentNote: string;
  coverage: "Detailed profile" | "Catalogue entry";
}

export interface QuizOption {
  text: string;
  scores: Partial<Record<SectorId, number>>;
  dims: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}
