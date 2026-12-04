import base from "./catalog.base.json";
import { BUSINESS_SCHEMES } from "./sources";
import type { Business, BusinessGroup, Link } from "./types";

interface BaseBusiness {
  id: string;
  title: string;
  group: BusinessGroup;
}

const BASE: BaseBusiness[] = (base as { businesses: BaseBusiness[] }).businesses;

type Template = {
  what: string;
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
};

const T: Record<BusinessGroup, Template> = {
  Traditional: {
    what: "a local, physical business that sells products or everyday services to a defined catchment.",
    customers: "Households, workers and small institutions in the neighbourhood or town.",
    revenue: ["Product margin on goods sold", "Service or repair fees", "Bulk or institutional supply", "Delivery or convenience charges"],
    skills: ["Inventory management", "Cash and credit control", "Customer service", "Supplier negotiation", "Basic bookkeeping"],
    education: "No degree is required. Class 10/12 plus practical shop or trade experience is the usual base.",
    entry: ["Study footfall, competitors and local demand before signing a lease.", "Start with a focused product range and reliable suppliers.", "Register the business and open a current account.", "Track daily sales, stock and cash from day one."],
    resources: ["Licensed premises in a visible location", "Storage, refrigeration or display fixtures as needed", "Billing/POS system", "Opening stock and working capital"],
    licences: ["Shop and Establishment registration (state)", "GST registration once the turnover threshold applies", "Local trade licence / municipal permission", "Food safety (FSSAI) licence where food is sold"],
    operations: ["Daily stock rotation and expiry checks", "Supplier ordering and credit follow-up", "Cash reconciliation and GST records", "Hygiene, safety and staff scheduling"],
    risks: ["Thin margins and slow stock", "Spoilage, theft or damage", "Rent and electricity costs", "Competition from chains and quick commerce"],
    growth: ["Add delivery or WhatsApp ordering", "Introduce higher-margin private-label products", "Open a second outlet once the first is stable", "Supply institutions and offices"],
    employment: "Typically 2–10 people, including family members and local staff.",
    smallScale: "Start as a single counter, kiosk or home-based service before renting a full shop.",
  },
  "Technology and digital": {
    what: "a digital business that sells software, automation, content or online services to clients or users.",
    customers: "Small businesses, startups, professionals or consumers, depending on the niche.",
    revenue: ["Project or setup fees", "Monthly retainers/subscriptions", "Licensing or product sales", "Support and maintenance contracts"],
    skills: ["The core technical craft", "Client discovery and scoping", "Pricing and sales", "Project management", "Data protection basics"],
    education: "A degree helps but is not mandatory; a portfolio, certifications and real client results matter more.",
    entry: ["Choose one narrow customer problem you can solve.", "Build a small proof-of-concept or portfolio.", "Run 3–5 paid or discounted pilots.", "Document results and productise the repeatable part."],
    resources: ["Laptop and reliable internet", "Software subscriptions/API credits", "Company email, website and payment gateway", "Contracts and data-processing agreements"],
    licences: ["Company/LLP registration (MCA) or sole proprietorship", "GST registration when applicable", "Data protection and client confidentiality agreements", "Sector-specific compliance if serving regulated clients"],
    operations: ["Lead generation and discovery calls", "Scoped proposals and milestones", "Secure handling of client data", "Support, monitoring and incident response"],
    risks: ["Long sales cycles and unpaid invoices", "Rapid technology change", "Data breaches and privacy liability", "Over-dependence on a few clients"],
    growth: ["Productise repeatable services", "Move from projects to retainers", "Hire specialists and build a delivery team", "Expand to adjacent niches"],
    employment: "Often starts with 1–3 founders and grows to 5–30 people.",
    smallScale: "Start as a solo consultant or agency-of-one using no-code tools before hiring.",
  },
  "Media and creative": {
    what: "a creative business that produces media, design, music or entertainment for clients or audiences.",
    customers: "Brands, agencies, filmmakers, artists, event organisers and audiences.",
    revenue: ["Project production fees", "Retainers for ongoing content", "Licensing and royalties", "Workshops, events and merchandise"],
    skills: ["Creative craft", "Client and brief management", "Budgeting", "Rights and contracts", "Marketing"],
    education: "Formal training helps, but a strong portfolio and delivered projects are the main credentials.",
    entry: ["Build a showreel or portfolio with 3–5 strong pieces.", "Assist established studios and learn production workflow.", "Take small paid projects and deliver on time.", "Niche down into a format or industry you understand."],
    resources: ["Production equipment or studio access", "Editing software and storage", "Contracts and release forms", "Portfolio website and client pipeline"],
    licences: ["Business registration and GST", "Music/public performance licences where applicable", "Model/talent release and location permissions", "Copyright and usage agreements"],
    operations: ["Briefing, budgeting and scheduling", "Production and post-production workflow", "Client review and revisions", "Rights, invoicing and archive management"],
    risks: ["Irregular project flow", "Scope creep and delayed payments", "Equipment failure or loss", "Rights disputes"],
    growth: ["Build recurring content retainers", "Develop owned IP or formats", "Train a reliable crew", "Expand into adjacent services"],
    employment: "Typically 2–15 people plus freelancers per project.",
    smallScale: "Start with a one-person studio and rented equipment.",
  },
  "Professional and service": {
    what: "a service business that sells expertise, advice, maintenance or managed operations.",
    customers: "Individuals, businesses, institutions and government bodies.",
    revenue: ["Hourly or project fees", "Monthly retainers", "Commission or success fees", "Training and audits"],
    skills: ["Professional expertise", "Client relationship management", "Proposal writing", "Compliance", "Team supervision"],
    education: "Relevant professional qualification or proven experience; regulated services require registration.",
    entry: ["Get the required qualification or licence.", "Work for an established firm to learn delivery and pricing.", "Build a small client base through referrals.", "Formalise contracts, invoicing and record-keeping."],
    resources: ["Office or home workspace", "Professional software and tools", "Insurance and contracts", "Client CRM and accounting"],
    licences: ["Business registration and GST", "Professional council/regulator registration", "Professional indemnity insurance (recommended)", "Sector permits where applicable"],
    operations: ["Client onboarding and scope agreements", "Service delivery and quality control", "Billing, collections and tax filing", "Confidentiality and conflict checks"],
    risks: ["Client concentration", "Professional liability", "Regulatory changes", "Difficulty scaling expertise"],
    growth: ["Specialise in a high-value niche", "Build a team and standardise delivery", "Add advisory or training products", "Serve larger institutional clients"],
    employment: "Usually 2–20 professionals plus support staff.",
    smallScale: "Start as a solo practitioner with a home office and referral clients.",
  },
  "New-age and other": {
    what: "a modern or mission-driven business addressing a new market, technology or social need.",
    customers: "Depends on the model: consumers, enterprises, institutions or communities.",
    revenue: ["Product or subscription sales", "Transaction or platform fees", "Grants and impact finance", "Services and partnerships"],
    skills: ["Customer discovery", "Business-model design", "Operations", "Fundraising or partnership building", "Impact measurement where relevant"],
    education: "No single qualification; domain knowledge, a validated model and execution matter most.",
    entry: ["Interview potential customers and map the problem.", "Test a minimum viable offer before building infrastructure.", "Measure demand, cost and retention.", "Register, comply and raise capital only after validation."],
    resources: ["Lean pilot budget", "Core team or co-founder", "Technology or operations platform", "Mentors, incubator access and legal advice"],
    licences: ["Company/LLP registration", "GST and sector registrations", "Environmental or safety clearances where applicable", "Data and consumer protection compliance"],
    operations: ["Customer acquisition and retention", "Unit economics monitoring", "Supply or delivery operations", "Governance and reporting"],
    risks: ["Unproven demand", "Cash burn", "Regulatory uncertainty", "Founder or key-person risk"],
    growth: ["Prove unit economics before scaling", "Raise staged capital or use revenue", "Expand geographies or segments", "Build partnerships and distribution"],
    employment: "Varies from 2 founders to hundreds of employees.",
    smallScale: "Pilot in one neighbourhood, institution or online community before scaling.",
  },
  "Music and dance": {
    what: "a music or dance business that teaches, produces, represents or stages performing-arts work.",
    customers: "Students, parents, artists, event organisers, brands and audiences.",
    revenue: ["Class and workshop fees", "Performance and event fees", "Studio recording or production fees", "Artist commissions and royalties"],
    skills: ["Artistic craft", "Teaching or production", "Scheduling and client service", "Marketing", "Rights and contracts"],
    education: "No degree required; artistic training, a performance record and teaching ability are the core assets.",
    entry: ["Build your own artistic reputation first.", "Start with small batches, workshops or recordings.", "Find a affordable space and a reliable timetable.", "Document student or client results and performances."],
    resources: ["Studio or hall with a safe floor", "Sound system and instruments", "Registration and payment systems", "Performance and teaching portfolio"],
    licences: ["Shop and Establishment registration", "GST when applicable", "Public performance/music licences where required", "Artist and student release forms"],
    operations: ["Timetable and batch management", "Fee collection and attendance", "Safety, warm-up and injury prevention", "Events, showcases and marketing"],
    risks: ["Rent and low batch utilisation", "Injury or liability", "Seasonality of events", "Dependence on one star teacher"],
    growth: ["Add online classes", "Host showcases and competitions", "Represent artists or produce events", "Open a second academy"],
    employment: "Typically 2–12 teachers, staff and freelancers.",
    smallScale: "Start with weekend batches in a rented hall or community space.",
  },
};

type Override = Partial<Omit<Business, "id" | "title" | "group">>;

const OVERRIDES: Record<string, Override> = {
  B001: {
    summary:
      "A grocery store sells everyday food and household staples to nearby households, earning a margin on fast-moving stock.",
    customers: "Local households, workers, hostels and small offices within walking distance.",
    revenue: ["Margin on staples, snacks, dairy and household goods", "Bulk supply to hostels and offices", "Home delivery fees or minimum-order margins", "Fast-moving category promotions"],
    skills: ["Stock rotation and expiry control", "Supplier credit negotiation", "Cash and UPI reconciliation", "Customer relationships", "Basic GST record-keeping"],
    education: "No degree needed. Class 10/12 plus shop experience is typical; family-run stores often train successors informally.",
    entry: ["Count footfall and check competitors within 1–2 km.", "Start with staples, dairy and a focused snack range.", "Negotiate supplier credit and return terms.", "Register the shop, open a current account and install billing."],
    resources: ["Visible shop of 150–500 sq ft", "Shelving, refrigerator and storage", "Billing/POS and weighing scale", "Opening stock and 2–3 months working capital"],
    licences: ["Shop and Establishment registration", "FSSAI registration/licence for food items", "GST registration once the threshold applies", "Municipal trade licence"],
    operations: ["Daily stock and expiry checks", "Order fast-movers twice weekly", "Reconcile cash, UPI and credit khata daily", "Keep a clean, pest-free shop"],
    risks: ["Thin margins and slow-moving stock", "Spoilage of dairy and perishables", "Credit defaults from regulars", "Quick-commerce and supermarket competition"],
    growth: ["WhatsApp ordering and home delivery", "Private-label staples with better margin", "Second outlet in a neighbouring colony", "Supply offices and hostels"],
    employment: "Usually 2–6 people including family and local helpers.",
    smallScale: "Start as a 100 sq ft counter or a delivery-only staples service.",
    coverage: "Detailed profile",
  },
  B033: {
    summary:
      "An AI automation agency builds workflows and agents that automate repetitive business tasks for clients.",
    customers: "Small and mid-sized businesses, professional firms, e-commerce sellers and support teams.",
    revenue: ["Automation setup projects", "Monthly retainers for maintenance and monitoring", "Training and prompt/workflow workshops", "Reseller or platform partnerships"],
    skills: ["AI tool and API fluency", "Workflow design (n8n, Zapier, Make)", "Basic scripting", "Process discovery and scoping", "Sales and client communication"],
    education: "No degree required; a portfolio of working automations and measurable results is the main credential.",
    entry: ["Pick one niche (e.g., clinics, real-estate agencies, e-commerce support).", "Automate one painful workflow end-to-end.", "Run 2–3 paid pilots and measure time or cost saved.", "Package the repeatable solution with clear pricing."],
    resources: ["Laptop and reliable internet", "Workflow platform and API credits", "Contracts, NDAs and data-processing terms", "Case-study page and proposal template"],
    licences: ["Company/LLP or proprietorship registration", "GST when turnover requires", "Data protection and confidentiality agreements", "Client-specific compliance for regulated data"],
    operations: ["Discovery calls and process mapping", "Fixed-scope proposals with milestones", "Secure API key and data handling", "Monitoring, error alerts and monthly reviews"],
    risks: ["Model and API changes breaking workflows", "Data privacy and security incidents", "Clients expecting magic without process change", "Unpaid pilots and scope creep"],
    growth: ["Productise one automation as a subscription", "Hire implementers and build a delivery playbook", "Expand to adjacent workflows", "Partner with accountants, agencies and consultants"],
    employment: "Starts with 1–3 founders; 5–20 people at scale.",
    smallScale: "Start solo with no-code tools and one repeatable workflow.",
    coverage: "Detailed profile",
  },
  B010: {
    summary:
      "A diagnostic centre provides pathology, imaging or health-check services to patients referred by doctors or walking in.",
    customers: "Patients, referring doctors, hospitals, corporates and insurance panels.",
    revenue: ["Test and package fees", "Corporate health-check contracts", "Insurance/TPA reimbursements", "Home sample collection"],
    skills: ["Clinical quality management", "Equipment operation and maintenance", "Sample handling and reporting", "Billing and insurance processes", "Doctor relationships"],
    education: "The owner needs business acumen; qualified pathologists, radiologists and technicians are mandatory for clinical work.",
    entry: ["Study local test demand and referral patterns.", "Choose a focused menu (pathology first is simpler than imaging).", "Recruit qualified staff and set quality protocols.", "Obtain clinical establishment registration before opening."],
    resources: ["Licensed premises with sample/reporting areas", "Analysers, refrigerators and imaging equipment", "LIS software and quality controls", "Qualified technical and medical staff"],
    licences: ["Clinical Establishments registration", "Biomedical waste authorisation", "Radiation safety licence (for imaging)", "GST and local trade licence"],
    operations: ["Sample collection, labelling and chain of custody", "Daily quality control and calibration", "Turnaround time and report delivery", "Biomedical waste disposal and safety"],
    risks: ["Equipment breakdown and calibration errors", "Reporting errors and liability", "Price competition and discounting", "Regulatory inspections"],
    growth: ["Add home collection", "Corporate health packages", "Tele-reporting with specialists", "Satellite collection centres"],
    employment: "Typically 5–30 staff depending on test menu.",
    smallScale: "Start as a collection centre tied to an accredited laboratory.",
    coverage: "Detailed profile",
  },
  B039: {
    summary:
      "An e-commerce business sells products online through its own store or marketplaces, managing catalogue, fulfilment and returns.",
    customers: "Online shoppers in target cities or pan-India, plus repeat and bulk buyers.",
    revenue: ["Product margin after platform fees", "Shipping charged to customers", "Bundles and subscription boxes", "Wholesale/B2B orders"],
    skills: ["Product sourcing", "Catalogue and listing optimisation", "Paid and organic marketing", "Order and return management", "Cash-flow planning"],
    education: "No degree required; commercial judgement and digital marketing skills matter more.",
    entry: ["Validate demand with a small test batch.", "Choose one channel (marketplace or own store) first.", "Set landed cost, pricing and return policy.", "Track contribution margin per order, not just revenue."],
    resources: ["Supplier relationships and buffer stock", "Storefront/marketplace seller account", "Packaging and courier accounts", "Analytics and inventory software"],
    licences: ["GST registration", "Company/proprietorship registration", "FSSAI or other product-specific licences", "Marketplace seller compliance"],
    operations: ["Listing, pricing and stock sync", "Order packing and dispatch", "Returns, refunds and reviews", "Ad spend and conversion tracking"],
    risks: ["High return rates", "Platform fee and ad-cost inflation", "Stockouts or dead stock", "Counterfeit or quality complaints"],
    growth: ["Expand the winning SKU range", "Build a repeat-purchase subscription", "Launch a D2C brand", "Add quick-commerce or retail distribution"],
    employment: "2–10 people at small scale; more with warehousing.",
    smallScale: "Start as a marketplace seller with 3–5 validated SKUs and dropshipping where reliable.",
    coverage: "Detailed profile",
  },
  B047: {
    summary:
      "A recording studio provides acoustically treated space, equipment and engineers for music, voice-over and audio production.",
    customers: "Musicians, bands, voice artists, advertisers, filmmakers and podcasters.",
    revenue: ["Hourly/day studio rental", "Recording, mixing and mastering fees", "Voice-over and jingle production", "Rehearsal and workshop hire"],
    skills: ["Audio engineering", "Acoustics and signal flow", "Music production software", "Client management", "Equipment maintenance"],
    education: "Audio engineering diplomas help; a strong portfolio of recordings is essential.",
    entry: ["Learn signal flow, microphones and DAWs thoroughly.", "Assist an established studio engineer.", "Start with a small treated room and one good signal chain.", "Build a demo reel across genres."],
    resources: ["Treated recording room and booth", "Audio interface, monitors, microphones", "DAW and plug-ins", "Cabling, stands and backup storage"],
    licences: ["Shop and Establishment registration", "GST when applicable", "Music rights and release agreements", "Noise and local zoning compliance"],
    operations: ["Session booking and setup", "File backup and version control", "Equipment calibration and maintenance", "Invoicing and rights documentation"],
    risks: ["High equipment cost", "Idle studio time", "Noise complaints", "Rapid software/hardware obsolescence"],
    growth: ["Online mixing and mastering", "Podcast and audiobook production", "Artist development packages", "Second room or mobile recording"],
    employment: "2–6 engineers and assistants.",
    smallScale: "Start as a home project studio focused on vocals and mixing.",
    coverage: "Detailed profile",
  },
  B095: {
    summary:
      "An independent music label signs or licenses artists, releases recordings and manages distribution, marketing and royalties.",
    customers: "Artists, distributors, streaming platforms and listeners.",
    revenue: ["Share of streaming and download royalties", "Physical sales and merchandise", "Sync licensing for film/ads", "Advance recoupment from artist contracts"],
    skills: ["A&R and artist scouting", "Rights and contract literacy", "Digital distribution", "Marketing and playlist pitching", "Royalty accounting"],
    education: "No degree required; music-business knowledge and a network matter most.",
    entry: ["Start by releasing your own or one artist's music.", "Learn distribution platforms and metadata standards.", "Use clear, fair contracts reviewed by a lawyer.", "Build audience data before signing more artists."],
    resources: ["Distribution accounts", "Recording/production access", "Legal templates and accounting", "Marketing budget and content pipeline"],
    licences: ["Business registration and GST", "Copyright registrations and ISRC/ISWC codes", "Artist and producer agreements", "Publishing and sync licences"],
    operations: ["Release calendar and metadata", "Playlist pitching and promotion", "Royalty collection and statements", "Catalogue and rights management"],
    risks: ["Most releases earn little", "Contract and rights disputes", "Playlist and algorithm dependence", "Advance recoupment pressure"],
    growth: ["Build a niche genre catalogue", "Sync licensing to film and ads", "Live events and merchandise", "Publishing administration"],
    employment: "1–5 people plus freelance marketers.",
    smallScale: "Start as a single-artist label using digital distribution.",
    coverage: "Detailed profile",
  },
  B099: {
    summary:
      "A dance studio teaches classes, runs workshops and stages performances across one or more dance styles.",
    customers: "Children, teenagers, adults, parents, schools and event organisers.",
    revenue: ["Monthly class fees", "Workshops and intensives", "Performance and event fees", "Merchandise and showcase tickets"],
    skills: ["Dance technique", "Teaching and class management", "Scheduling and retention", "Marketing", "Safety and injury prevention"],
    education: "No degree required; strong training and teaching ability are essential.",
    entry: ["Teach a small batch in a rented hall to test demand.", "Set a clear level-wise timetable and fee structure.", "Create a safe, welcoming studio culture.", "Run a showcase every 6–12 months."],
    resources: ["Hall with sprung/safe floor and mirrors", "Sound system and storage", "Registration and fee collection system", "First-aid kit and insurance"],
    licences: ["Shop and Establishment registration", "GST when applicable", "Public performance/music licence for events", "Student release and photo-consent forms"],
    operations: ["Batch scheduling and attendance", "Fee reminders and retention calls", "Warm-up, cool-down and injury protocols", "Showcases, social media and referrals"],
    risks: ["Rent and low batch fill rates", "Injury liability", "Teacher dependence", "Seasonal enrolment dips"],
    growth: ["Add online classes", "Teacher training and franchise", "Corporate and school workshops", "Second studio"],
    employment: "3–12 teachers and staff.",
    smallScale: "Start with weekend batches in a community hall.",
    coverage: "Detailed profile",
  },
};

function build(b: BaseBusiness): Business {
  const t = T[b.group];
  const o = OVERRIDES[b.id] ?? {};
  const title = b.title;
  return {
    id: b.id,
    title,
    group: b.group,
    summary:
      o.summary ??
      `${title} is ${t.what} This roadmap explains the customer, revenue, skills, licences and risks to assess before starting.`,
    customers: o.customers ?? t.customers,
    revenue: o.revenue ?? t.revenue,
    skills: o.skills ?? t.skills,
    education: o.education ?? t.education,
    entry: o.entry ?? t.entry,
    resources: o.resources ?? t.resources,
    licences: o.licences ?? t.licences,
    operations: o.operations ?? t.operations,
    risks: o.risks ?? t.risks,
    growth: o.growth ?? t.growth,
    employment: o.employment ?? t.employment,
    smallScale: o.smallScale ?? t.smallScale,
    schemes: (o.schemes as Link[] | undefined) ?? BUSINESS_SCHEMES,
    investmentNote:
      o.investmentNote ??
      "Start-up cost depends on city, size, equipment and working capital. Use dated, location-specific quotes and a written cash-flow plan; no fixed amount is claimed here.",
    coverage: o.coverage ?? "Catalogue entry",
  };
}

export const BUSINESSES: Business[] = BASE.map(build);
export const BUSINESS_BY_ID: Record<string, Business> = Object.fromEntries(
  BUSINESSES.map((b) => [b.id, b])
);

export const BUSINESS_GROUPS: BusinessGroup[] = [
  "Traditional",
  "Technology and digital",
  "Media and creative",
  "Professional and service",
  "New-age and other",
  "Music and dance",
];

export function businessesInGroup(group: BusinessGroup) {
  return BUSINESSES.filter((b) => b.group === group);
}

export const BUSINESS_STATS = {
  total: BUSINESSES.length,
  detailed: BUSINESSES.filter((b) => b.coverage === "Detailed profile").length,
  groups: BUSINESS_GROUPS.length,
};
