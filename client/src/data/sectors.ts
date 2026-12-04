import type { Sector, SectorId } from "./types";

export const SECTORS: Sector[] = [
  {
    id: "government",
    name: "Government Jobs",
    shortName: "Government",
    description:
      "Central, state, local and public-sector employment — from civil services to clerical and technical posts.",
    icon: "Landmark",
    accent: "#7a5c2e",
    subcategories: ["Central Government", "Gazetted posts", "Non-gazetted posts", "State Government", "Local Government", "Public Sector Undertakings"],
    extraSerials: [],
  },
  {
    id: "railways-metro",
    name: "Railways and Metro",
    shortName: "Railways",
    description:
      "Technical, operational, administrative, medical and security careers across Indian Railways and metro rail systems.",
    icon: "TrainFront",
    accent: "#2f5d50",
    subcategories: ["Loco and operations", "Engineering", "Technician and maintenance", "Commercial and clerical", "RPF and security", "Medical", "Metro rail"],
    extraSerials: ["009", "095", "167", "168", "201"],
  },
  {
    id: "police-defence",
    name: "Police, Defence and Emergency Services",
    shortName: "Police & Defence",
    description:
      "Police, central armed forces, the armed services, fire and rescue, and disaster response.",
    icon: "Shield",
    accent: "#4b5563",
    subcategories: ["State police", "Central armed police", "Armed forces", "Coast guard", "Fire and rescue", "Emergency and disaster management", "Corrections"],
    extraSerials: ["145", "161", "193"],
  },
  {
    id: "civil-engineering",
    name: "Civil Engineering and Construction",
    shortName: "Civil Engineering",
    description:
      "Designing, building and maintaining roads, bridges, buildings, water systems and infrastructure.",
    icon: "HardHat",
    accent: "#9a5b2c",
    subcategories: ["Design engineering", "Site and project management", "Surveying and estimating", "Planning and urban design", "Quality and safety", "Drafting"],
    extraSerials: [],
  },
  {
    id: "electrical-power",
    name: "Electrical and Power",
    shortName: "Electrical",
    description:
      "Generation, transmission, distribution, wiring, automation and renewable energy systems.",
    icon: "Zap",
    accent: "#b07d1a",
    subcategories: ["Power systems", "Electrical design", "Installation and maintenance", "Renewable energy", "Automation and instrumentation"],
    extraSerials: [],
  },
  {
    id: "mechanical-manufacturing",
    name: "Mechanical and Manufacturing",
    shortName: "Mechanical",
    description:
      "Machines, vehicles, production lines, robotics and the trades that keep industry moving.",
    icon: "Cog",
    accent: "#6b6f5a",
    subcategories: ["Design and production engineering", "Automobile and aerospace", "Machining and fabrication", "Maintenance and service"],
    extraSerials: [],
  },
  {
    id: "software-it-ai",
    name: "Software, IT and AI",
    shortName: "Software & AI",
    description:
      "Software development, AI and emerging digital roles, quality assurance, data work and documentation.",
    icon: "Cpu",
    accent: "#2f6b6b",
    subcategories: ["AI and prompt work", "Machine learning", "Software quality", "Data and knowledge", "Documentation and editing"],
    extraSerials: [],
  },
  {
    id: "medicine-healthcare",
    name: "Medicine and Healthcare",
    shortName: "Medicine",
    description:
      "Clinical medicine, nursing, allied health, diagnostics, hospital administration and health research.",
    icon: "Stethoscope",
    accent: "#8f3d4a",
    subcategories: ["Medical doctors", "Dental and veterinary", "Nursing", "Allied health and technicians", "Pharmacy and therapy", "Healthcare management and research"],
    extraSerials: [],
  },
  {
    id: "transport-driving",
    name: "Transport and Driving",
    shortName: "Transport",
    description:
      "Bus, truck, taxi and ambulance driving, plus depot, fleet and vehicle-service roles.",
    icon: "Bus",
    accent: "#4f6b8a",
    subcategories: ["Passenger driving", "Goods and commercial driving", "Conductors and depot staff", "Fleet and operations", "Vehicle maintenance"],
    extraSerials: [],
  },
  {
    id: "logistics-supply-chain",
    name: "Logistics and Supply Chain",
    shortName: "Logistics",
    description:
      "Warehousing, procurement, freight, customs and the movement of goods from factory to doorstep.",
    icon: "Truck",
    accent: "#6d5a3f",
    subcategories: ["Warehouse operations", "Procurement", "Delivery and courier", "Freight and shipping", "Supply chain planning"],
    extraSerials: [],
  },
  {
    id: "retail-sales",
    name: "Retail, Sales and Customer Service",
    shortName: "Retail & Sales",
    description:
      "Stores, shopkeeping, sales, banking and insurance sales, customer support and e-commerce operations.",
    icon: "Store",
    accent: "#a0522d",
    subcategories: ["Store operations", "Sales and business development", "Customer support", "E-commerce and merchandising"],
    extraSerials: ["383", "384"],
  },
  {
    id: "agriculture-rural",
    name: "Agriculture and Rural Industries",
    shortName: "Agriculture",
    description:
      "Farming, dairy, poultry, fisheries, horticulture, agritech and rural development.",
    icon: "Sprout",
    accent: "#4e6b34",
    subcategories: ["Crop farming", "Animal care", "Horticulture", "Food processing", "Agritech and rural enterprise"],
    extraSerials: [],
  },
  {
    id: "hospitality-food",
    name: "Hospitality, Food and Personal Services",
    shortName: "Hospitality",
    description:
      "Chefs, hotels, travel and tourism, beauty, wellness and personal-care services.",
    icon: "UtensilsCrossed",
    accent: "#a34e2e",
    subcategories: ["Kitchen and culinary", "Hotel and front office", "Events and tourism", "Beauty and grooming", "Wellness"],
    extraSerials: [],
  },
  {
    id: "media-film",
    name: "Media, Film and Entertainment",
    shortName: "Media & Film",
    description:
      "Film, TV, OTT and studio production — editing, motion graphics, music production and performance.",
    icon: "Film",
    accent: "#5b3a6b",
    subcategories: ["Post-production", "Music production", "Film and TV performance", "Broadcast and studio"],
    extraSerials: ["349", "1251", "1252", "1253", "1254", "1255", "1256", "1275", "1276", "1279", "1280", "1315", "1316", "339", "340"],
  },
  {
    id: "music-dance",
    name: "Music, Singing, Dance and Choreography",
    shortName: "Music & Dance",
    description:
      "Vocal performance, instruments, composition, choreography and every major dance form.",
    icon: "Music",
    accent: "#8a3b5c",
    subcategories: ["Singing and vocal performance", "Music creation and production", "Choreography and direction", "Dance performance", "Music and dance industry"],
    extraSerials: [],
  },
  {
    id: "social-media-creator",
    name: "Social Media and Creator Economy",
    shortName: "Creator Economy",
    description:
      "Influencers, content creators, platform strategy, community and creator-led brands.",
    icon: "Video",
    accent: "#b0492f",
    subcategories: ["Creators and influencers", "Content and editing", "Social strategy and community", "Creator business"],
    extraSerials: ["339", "340", "349"],
  },
  {
    id: "journalism-communication",
    name: "Journalism and Communication",
    shortName: "Journalism",
    description:
      "Reporting, editing, content writing, proofreading and the craft of clear public communication.",
    icon: "Newspaper",
    accent: "#4a5568",
    subcategories: ["Writing and reporting", "Editing and proofreading", "Content quality", "Broadcast and podcast"],
    extraSerials: ["325", "326", "327", "328", "352", "339"],
  },
  {
    id: "politics-public-life",
    name: "Politics and Public Life",
    shortName: "Politics",
    description:
      "Elected office, public administration, party and community organising, and civic leadership.",
    icon: "Vote",
    accent: "#7b3f3f",
    subcategories: ["Elected office", "Public administration", "Party and campaign work", "Community leadership"],
    extraSerials: ["125", "144", "148", "174", "175", "176", "177"],
    pathwayOnly: true,
    pathwayNote:
      "Elected offices such as MLA and MP are not salaried jobs with recruitment exams — they are public mandates won through elections. This sector explains those pathways alongside the administrative services that support public life.",
  },
  {
    id: "law-judiciary",
    name: "Law and Judiciary",
    shortName: "Law",
    description:
      "Advocacy, legal advice, judicial service and the institutions that interpret and uphold the law.",
    icon: "Scale",
    accent: "#5a4632",
    subcategories: ["Judicial service", "Advocacy and litigation", "Corporate and policy law", "Enforcement"],
    extraSerials: ["154", "186", "138"],
    pathwayOnly: true,
    pathwayNote:
      "The numbered catalogue lists judicial officers and state judiciary posts. Advocacy (LLB → Bar Council enrolment) is a major pathway explained below, and will receive its own catalogue serial during the next reconciliation.",
  },
  {
    id: "education-teaching",
    name: "Education and Teaching",
    shortName: "Education",
    description:
      "School and college teaching, academic leadership, training and educational administration.",
    icon: "GraduationCap",
    accent: "#6b5b3e",
    subcategories: ["School teaching", "Higher education", "Academic leadership", "Training and coaching"],
    extraSerials: ["143", "152", "153", "181", "1326"],
  },
  {
    id: "banking-finance",
    name: "Banking, Finance and Commerce",
    shortName: "Banking & Finance",
    description:
      "Banking, accounting, audit, taxation, insurance and the commercial functions that keep organisations solvent.",
    icon: "Banknote",
    accent: "#3f6b4f",
    subcategories: ["Banking", "Accounting and audit", "Taxation", "Insurance", "Commerce and trade"],
    extraSerials: ["134", "135", "162", "163", "383", "384"],
  },
  {
    id: "science-research",
    name: "Science and Research",
    shortName: "Science",
    description:
      "Laboratory science, field research, health research and the scientific services behind policy and industry.",
    icon: "FlaskConical",
    accent: "#3f5f7a",
    subcategories: ["Physical and life sciences", "Health research", "Agricultural science", "Scientific services"],
    extraSerials: ["137", "141", "292", "399", "306", "293"],
  },
  {
    id: "design-arts-architecture",
    name: "Design, Arts and Architecture",
    shortName: "Design & Arts",
    description:
      "Architecture, planning, drafting, graphic and motion design, and visual craft.",
    icon: "Palette",
    accent: "#8a5a3b",
    subcategories: ["Architecture", "Planning", "Drafting", "Graphic and motion design"],
    extraSerials: ["022", "023", "027", "028", "350", "351"],
  },
  {
    id: "sports-fitness",
    name: "Sports and Fitness",
    shortName: "Sports & Fitness",
    description:
      "Fitness training, yoga, sports coaching, dance fitness and athletic performance.",
    icon: "Dumbbell",
    accent: "#5f6b3a",
    subcategories: ["Fitness training", "Yoga and wellness", "Sports coaching", "Dance fitness"],
    extraSerials: ["440", "441", "442", "1301", "1302"],
  },
  {
    id: "skilled-trades",
    name: "Skilled Trades and Vocational",
    shortName: "Skilled Trades",
    description:
      "Electricians, fitters, welders, machinists, mechanics and construction supervisors — the hands that build and repair.",
    icon: "Wrench",
    accent: "#8a4b2a",
    subcategories: ["Electrical trades", "Mechanical trades", "Construction trades", "Vehicle trades"],
    extraSerials: ["044", "045", "046", "047", "048", "057", "073", "074", "075", "080", "081", "082", "083", "084", "086", "087", "088", "089", "248", "249", "252", "253", "019", "032"],
  },
  {
    id: "business-entrepreneurship",
    name: "Business and Entrepreneurship",
    shortName: "Business",
    description:
      "105 business models — from a grocery store to an AI automation agency — with realistic start-up roadmaps.",
    icon: "Briefcase",
    accent: "#9a6a1f",
    subcategories: ["Traditional", "Technology and digital", "Media and creative", "Professional and service", "New-age and other", "Music and dance"],
    extraSerials: [],
    pathwayOnly: true,
    pathwayNote:
      "Businesses use the B-prefix numbering system and live in the Business Explorer. They are not job titles and never share job serials.",
  },
  {
    id: "other-specialised",
    name: "Other Specialised Industries",
    shortName: "Specialised",
    description:
      "Mining, oil and gas, telecom, semiconductors, aviation, shipping, textiles, museums, translation and more.",
    icon: "Compass",
    accent: "#6a5a4a",
    subcategories: ["Mining and energy", "Telecom and electronics", "Aviation and maritime", "Textiles and crafts", "Culture and heritage", "Support services"],
    extraSerials: ["070", "071", "049", "050", "059", "368", "404", "411"],
    pathwayOnly: true,
    pathwayNote:
      "Section O of the master prompt asks for dedicated discovery paths for specialised industries. Each industry below explains entry routes and cross-links to the numbered occupations that already serve it.",
  },
];

export const SECTOR_MAP: Record<string, Sector> = Object.fromEntries(
  SECTORS.map((s) => [s.id, s])
);

// Records whose best home differs from the prompt's source section.
export const SECTOR_OVERRIDES: Record<string, SectorId> = {
  "022": "design-arts-architecture",
  "023": "design-arts-architecture",
  "027": "design-arts-architecture",
  "028": "design-arts-architecture",
  "134": "banking-finance",
  "135": "banking-finance",
  "137": "science-research",
  "138": "law-judiciary",
  "141": "science-research",
  "143": "education-teaching",
  "152": "education-teaching",
  "153": "education-teaching",
  "154": "law-judiciary",
  "162": "banking-finance",
  "163": "banking-finance",
  "181": "education-teaching",
  "186": "law-judiciary",
  "292": "science-research",
  "325": "journalism-communication",
  "326": "journalism-communication",
  "327": "journalism-communication",
  "328": "journalism-communication",
  "339": "media-film",
  "340": "media-film",
  "349": "media-film",
  "350": "design-arts-architecture",
  "351": "design-arts-architecture",
  "352": "journalism-communication",
  "383": "banking-finance",
  "384": "banking-finance",
  "399": "science-research",
  "440": "sports-fitness",
  "441": "sports-fitness",
  "442": "sports-fitness",
  "1301": "sports-fitness",
  "1302": "sports-fitness",
};

export const SECTOR_ORDER = SECTORS.map((s) => s.id);
