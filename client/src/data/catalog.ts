import base from "./catalog.base.json";
import { DETAILS, type Detail } from "./details";
import { SECTORS, SECTOR_MAP, SECTOR_OVERRIDES } from "./sectors";
import { links, type LinkKey } from "./sources";
import type { Occupation, SectorId } from "./types";

interface BaseRecord {
  serial: string;
  title: string;
  section: string;
  sectionTitle: string;
  sector: SectorId;
}

const BASE: BaseRecord[] = (base as { occupations: BaseRecord[] }).occupations;

/** Known duplicate roles from Part 1 — merged into one canonical record. */
export const RECONCILIATIONS: { merged: string; into: string; note: string }[] = [
  { merged: "095", into: "009", note: "Railway Civil Engineer appears twice (civil engineering and railway sections). One record kept; railway title added as alias." },
  { merged: "167", into: "092", note: "Railway Technician appears in railway and non-gazetted government lists. One record kept; government post wording added as alias." },
  { merged: "168", into: "099", note: "Track Maintainer duplicates Railway Track Maintainer. One record kept; alias added." },
  { merged: "189", into: "145", note: "IPS Officer duplicates IPS. One record kept; alias added." },
  { merged: "156", into: "093", note: "Junior Engineer duplicates Railway Junior Engineer. One record kept; alias added." },
  { merged: "161", into: "193", note: "Sub-Inspector appears in government and police sections. One police record kept; government wording added as alias." },
  { merged: "408", into: "274", note: "Veterinary Professional duplicates Veterinary Doctor. One record kept; alias added." },
  { merged: "442", into: "440", note: "Personal Trainer duplicates Fitness Trainer. One record kept; alias added." },
  { merged: "201", into: "109", note: "Railway Protection Force duplicates RPF Constable. One record kept; force name added as alias." },
  { merged: "243", into: "372", note: "Fleet Manager duplicates Fleet Operations Manager. One record kept; alias added." },
];

const MERGED = new Map(RECONCILIATIONS.map((r) => [r.merged, r.into]));

type Profile = {
  subcategory: string;
  whatItIs: string;
  duties: string[];
  eligibility: string;
  route: string[];
  exams: string[];
  skills: string[];
  start: string[];
  progression: string[];
  linkKeys: LinkKey[];
  sectors: string[];
  types: string[];
  level: string;
  pathway: string;
  growth: string;
};

const P: Record<SectorId, Profile> = {
  government: {
    subcategory: "Government administration",
    whatItIs: "a government post within the administrative machinery of the state, recruited through a notified examination or departmental process.",
    duties: ["Implement government policy and service delivery in the assigned department.", "Maintain records, files and statutory registers.", "Coordinate with citizens, field staff and other departments.", "Follow conduct, financial and secrecy rules."],
    eligibility: "The recruiting authority's notified qualification, age limit and category relaxations. Always check the current official notification.",
    route: ["Complete the minimum education required by the post.", "Track the official recruitment notification (UPSC, SSC, State PSC, department).", "Prepare the prescribed subjects and clear the written exam, skill test and interview stages.", "Complete document verification, medical examination and training."],
    exams: ["UPSC", "SSC", "State Public Service Commission", "Departmental recruitment examination"],
    skills: ["Government rules and procedures", "Record keeping", "Written communication", "Integrity and public service", "Computer literacy"],
    start: ["Read the official notification before applying.", "Build a study plan around the syllabus.", "Practise previous papers and typing/skill tests.", "Keep original documents ready for verification."],
    progression: ["Entry post → senior scale through promotion and departmental exams.", "Specialist or administrative cadre posts.", "Supervisory and management roles."],
    linkKeys: ["ncs", "ssc", "upsc"],
    sectors: ["Government"],
    types: ["Permanent", "Contractual"],
    level: "Skilled",
    pathway: "Class 12",
    growth: "Depends on vacancies, promotions and departmental examinations.",
  },
  "railways-metro": {
    subcategory: "Railway and metro operations",
    whatItIs: "a railway or metro role that supports safe, punctual and reliable train operations.",
    duties: ["Follow railway operating, safety and signalling rules.", "Carry out the assigned operational, technical or administrative duty.", "Record defects, incidents and handovers accurately.", "Coordinate with the control office and other departments."],
    eligibility: "The RRB/RRC/metro operator's notified qualification, age limit and medical standard.",
    route: ["Complete the required education or ITI/diploma.", "Track RRB, RRC or metro operator notifications.", "Clear the computer-based test, trade/aptitude test and medical examination.", "Complete departmental training."],
    exams: ["RRB", "RRC", "Metro rail recruitment"],
    skills: ["Railway safety rules", "Technical or operational knowledge", "Alertness and discipline", "Record keeping", "Team coordination"],
    start: ["Check the latest official notification.", "Prepare the notified syllabus.", "Protect your medical fitness.", "Learn the basic layout of your department."],
    progression: ["Entry grade → senior grade through departmental exams.", "Supervisor and inspector roles.", "Specialist technical or operational posts."],
    linkKeys: ["rrb", "indianRailways"],
    sectors: ["Government"],
    types: ["Permanent"],
    level: "Skilled",
    pathway: "Class 12",
    growth: "Promotion follows departmental exams, vacancies and seniority.",
  },
  "police-defence": {
    subcategory: "Uniformed service",
    whatItIs: "a uniformed public-safety role that protects people, property and national security.",
    duties: ["Maintain law, order and public safety.", "Respond to incidents and emergencies.", "Maintain physical fitness and operational readiness.", "Follow lawful orders, rules and codes of conduct."],
    eligibility: "The notified educational, age, physical measurement, physical efficiency and medical standards.",
    route: ["Complete Class 10/12 or the required degree.", "Prepare the written examination and physical standards.", "Clear the physical test, medical and interview/training.", "Complete basic training at the academy."],
    exams: ["State police recruitment", "SSC GD", "NDA/CDS (defence)", "CAPF recruitment"],
    skills: ["Physical fitness", "Discipline", "Observation and reporting", "Crowd and crisis management", "Integrity"],
    start: ["Start physical training early.", "Learn the exact PET/PMT standards.", "Study general awareness and reasoning.", "Avoid agents promising shortcuts."],
    progression: ["Constable/soldier → NCO/Head Constable → officer ranks through exams.", "Specialist units: crime, cyber, armed reserve, training.", "Command and staff appointments."],
    linkKeys: ["ncs", "ssc"],
    sectors: ["Government"],
    types: ["Permanent"],
    level: "Skilled",
    pathway: "Class 12",
    growth: "Promotion through departmental exams, seniority and vacancies.",
  },
  "civil-engineering": {
    subcategory: "Civil engineering and construction",
    whatItIs: "a civil engineering or construction role that turns infrastructure needs into safe, buildable and maintainable work.",
    duties: ["Read and prepare drawings, specifications and quantities.", "Supervise construction quality, safety and progress.", "Coordinate labour, materials, contractors and approvals.", "Record measurements, tests and site instructions."],
    eligibility: "Class 12 PCM for a degree; Class 10 for ITI/diploma routes. Government posts have their own exam and eligibility rules.",
    route: ["Class 10 → Science with Mathematics.", "Class 12 PCM → B.E./B.Tech Civil, or diploma with lateral entry.", "Build site and design exposure through internships.", "Enter through campus/private hiring or SSC JE/State PSC/GATE for government."],
    exams: ["JEE Main/Advanced", "State CETs", "SSC JE", "State PSC", "GATE"],
    skills: ["Structural and site fundamentals", "AutoCAD/Civil 3D", "Surveying", "Estimation and scheduling", "Safety management"],
    start: ["Visit an active site before choosing the branch.", "Learn one design tool deeply.", "Do both design and site internships.", "Keep a project portfolio."],
    progression: ["Graduate trainee → engineer → project manager.", "Specialist design or execution routes.", "Consultancy or contracting business."],
    linkKeys: ["ncs", "ssc", "nco"],
    sectors: ["Government", "Private sector", "Self-employed"],
    types: ["Permanent", "Contractual", "Project-based"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Linked to infrastructure investment and regional project cycles.",
  },
  "electrical-power": {
    subcategory: "Electrical and power systems",
    whatItIs: "an electrical role that generates, transmits, distributes, controls or maintains electric power and equipment.",
    duties: ["Install, test and maintain electrical equipment and wiring.", "Diagnose faults and carry out safe repairs.", "Follow electrical safety codes and permit systems.", "Maintain test records and spares."],
    eligibility: "ITI/diploma/degree in electrical or a related branch, plus any state licensing requirement.",
    route: ["Class 10 → ITI Electrician, or Class 12 PCM → diploma/degree.", "Complete apprenticeship or workshop training.", "Obtain the state wireman/electrical licence where required.", "Enter through utility recruitment, private industry or self-employment."],
    exams: ["ITI admission", "Diploma entrance", "State electricity board recruitment", "GATE (for PSU/design)"],
    skills: ["Electrical circuits and machines", "Wiring and panel work", "Fault diagnosis", "Safety and isolation", "Instrumentation basics"],
    start: ["Learn safe isolation before anything else.", "Practise with meters and motor starters.", "Get licensed where required.", "Build a log of installations and repairs."],
    progression: ["Helper/technician → senior technician → supervisor.", "Diploma/degree route to engineer.", "Electrical contracting or renewable-energy business."],
    linkKeys: ["nsdc", "skillIndia", "ncs"],
    sectors: ["Government", "Public sector", "Private sector", "Self-employed"],
    types: ["Permanent", "Contractual", "Self-employment"],
    level: "Skilled",
    pathway: "ITI",
    growth: "Driven by electrification, renewables and grid investment.",
  },
  "mechanical-manufacturing": {
    subcategory: "Mechanical and manufacturing",
    whatItIs: "a mechanical role that designs, builds, operates or maintains machines, vehicles and production systems.",
    duties: ["Read drawings and follow manufacturing or maintenance procedures.", "Operate, inspect and maintain machines and equipment.", "Check dimensions, quality and safety.", "Record defects and improve processes."],
    eligibility: "ITI/diploma/degree in mechanical or a related trade, depending on the post.",
    route: ["Class 10 → ITI trade, or Class 12 PCM → diploma/degree.", "Complete apprenticeship or shop-floor training.", "Enter through plant recruitment, PSU exams or private industry.", "Specialise through CNC, robotics, welding or maintenance certification."],
    exams: ["ITI admission", "Diploma entrance", "SSC JE", "GATE", "PSU recruitment"],
    skills: ["Mechanical fundamentals", "CAD or machine operation", "Measurement and quality", "Maintenance", "Safety"],
    start: ["Get hands-on with tools and machines.", "Learn to read engineering drawings.", "Complete an apprenticeship.", "Keep a record of work you have made or repaired."],
    progression: ["Trainee → technician/engineer → supervisor/manager.", "Specialist: design, production, maintenance, quality.", "Own workshop or manufacturing unit."],
    linkKeys: ["nsdc", "skillIndia", "apprenticeship"],
    sectors: ["Private sector", "Public sector", "Government", "Self-employed"],
    types: ["Permanent", "Contractual", "Apprenticeship"],
    level: "Skilled",
    pathway: "ITI",
    growth: "Linked to manufacturing, automation and infrastructure demand.",
  },
  "software-it-ai": {
    subcategory: "Software, IT and AI",
    whatItIs: "a digital role that builds, tests, documents or improves software, data and AI systems.",
    duties: ["Understand the task, user and quality bar.", "Use the relevant tools and methods to produce or check work.", "Document decisions and test results.", "Collaborate with product, engineering and domain teams."],
    eligibility: "Often a degree/diploma in a computing field, but portfolios, certifications and demonstrated skill can open entry-level roles.",
    route: ["Class 12 → any stream (computer science helps).", "Degree/diploma/bootcamp in the relevant area.", "Build a public portfolio of projects.", "Enter through internships, junior roles, freelance work or internal transfer."],
    exams: ["Employer aptitude/coding tests", "Certification exams (optional)"],
    skills: ["Digital literacy", "Structured problem solving", "Relevant tools", "Clear documentation", "Continuous learning"],
    start: ["Pick one role and one tool stack.", "Build three real projects.", "Publish your work and explain your decisions.", "Apply for internships and junior roles."],
    progression: ["Junior → mid-level → senior specialist.", "Technical lead or product/management route.", "Freelance or own digital business."],
    linkKeys: ["ncs"],
    sectors: ["Private sector", "Freelance", "Self-employed"],
    types: ["Permanent", "Contractual", "Freelance"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Fast-changing; skills and portfolio matter more than titles.",
  },
  "medicine-healthcare": {
    subcategory: "Healthcare",
    whatItIs: "a healthcare role that prevents, diagnoses, treats or supports human and animal health.",
    duties: ["Follow clinical protocols, consent and confidentiality.", "Assess, record and communicate patient information accurately.", "Maintain hygiene, safety and infection control.", "Coordinate with the clinical team and escalate concerns."],
    eligibility: "The qualification and registration required by the relevant council or employer. Clinical roles are regulated.",
    route: ["Class 12 with Biology for clinical degrees.", "Complete the recognised degree/diploma and internship.", "Register with the relevant council.", "Enter through hospital recruitment, government exams or practice."],
    exams: ["NEET UG", "NEET PG", "State/ institution entrance tests", "Council registration"],
    skills: ["Clinical or technical knowledge", "Patient communication", "Safety and ethics", "Record keeping", "Teamwork"],
    start: ["Choose a regulated or non-clinical path deliberately.", "Check council recognition before enrolling.", "Get supervised clinical exposure.", "Keep registration and continuing education current."],
    progression: ["Trainee → practitioner → specialist/consultant.", "Hospital leadership, teaching or research.", "Private practice or healthcare business."],
    linkKeys: ["neet", "nmc", "inc", "ncs"],
    sectors: ["Government", "Private sector", "Non-profit / NGO", "Self-employed"],
    types: ["Permanent", "Contractual"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Driven by population health needs and specialist demand.",
  },
  "transport-driving": {
    subcategory: "Transport and driving",
    whatItIs: "a transport role that moves people or goods safely, punctually and legally.",
    duties: ["Operate or support the assigned vehicle safely.", "Follow traffic law, route and duty rules.", "Check the vehicle before and after trips.", "Record trips, fuel, incidents and handovers."],
    eligibility: "The relevant driving licence category, age limit and transport badge, plus the employer's medical and experience standards.",
    route: ["Class 10/12.", "Learner's licence → supervised driving → permanent licence.", "Heavy/commercial category and transport badge where required.", "Apply to transport corporations, private operators or logistics firms."],
    exams: ["RTO driving test", "Transport badge test", "SRTC/employer recruitment"],
    skills: ["Vehicle control", "Defensive driving", "Route knowledge", "Basic maintenance", "Passenger or client service"],
    start: ["Get the correct licence category first.", "Log supervised hours in varied conditions.", "Learn basic vehicle checks.", "Keep your medical fitness and record clean."],
    progression: ["Driver → senior driver → supervisor.", "Depot, fleet or training roles.", "Own vehicle or transport business."],
    linkKeys: ["ncs"],
    sectors: ["Government", "Private sector", "Self-employed"],
    types: ["Permanent", "Contractual", "Daily wage"],
    level: "Skilled",
    pathway: "Class 10",
    growth: "Linked to public transport, e-commerce and logistics demand.",
  },
  "logistics-supply-chain": {
    subcategory: "Logistics and supply chain",
    whatItIs: "a logistics role that stores, moves, tracks or procures goods efficiently and safely.",
    duties: ["Plan and track the movement or storage of goods.", "Maintain inventory, shipment and procurement records.", "Coordinate with suppliers, transporters and customers.", "Follow safety, customs and documentation rules."],
    eligibility: "Class 12/graduation depending on the role; logistics or supply-chain qualifications help.",
    route: ["Class 12 → any stream.", "Bachelor's degree/diploma in logistics, commerce or business, or start as an operations associate.", "Learn inventory, warehouse and transport systems.", "Enter through logistics firms, e-commerce or manufacturing."],
    exams: ["Employer aptitude tests", "Certification in supply chain (optional)"],
    skills: ["Inventory and warehouse operations", "Transport planning", "Spreadsheets and ERP", "Documentation", "Coordination"],
    start: ["Start on the warehouse or delivery floor to learn the reality.", "Learn one ERP/WMS system.", "Understand customs and e-way bill basics.", "Build a record of cost or time improvements."],
    progression: ["Associate → supervisor → manager.", "Supply-chain analytics or planning specialisation.", "Own logistics or delivery business."],
    linkKeys: ["ncs"],
    sectors: ["Private sector", "Public sector", "Self-employed"],
    types: ["Permanent", "Contractual"],
    level: "Skilled",
    pathway: "Class 12",
    growth: "Driven by e-commerce, manufacturing and trade.",
  },
  "retail-sales": {
    subcategory: "Retail, sales and customer service",
    whatItIs: "a commercial role that sells products or services and keeps customers satisfied.",
    duties: ["Understand products and customer needs.", "Sell, upsell and handle objections honestly.", "Maintain store, stock and billing records.", "Resolve complaints and escalate issues."],
    eligibility: "Class 10/12 for entry roles; graduation for management or banking/insurance sales.",
    route: ["Class 10/12 → entry-level retail or sales job.", "Learn product knowledge, billing and CRM tools.", "Build a sales record and customer skills.", "Progress to supervisor, manager or specialist sales."],
    exams: ["Employer interviews", "Banking/insurance recruitment exams for regulated sales"],
    skills: ["Communication", "Product knowledge", "Negotiation", "CRM and billing", "Customer service"],
    start: ["Learn to listen before selling.", "Master the billing and CRM system.", "Track conversion and repeat customers.", "Build references from supervisors."],
    progression: ["Associate → senior associate → store/sales manager.", "Key account or regional sales.", "Own retail or distribution business."],
    linkKeys: ["ncs"],
    sectors: ["Private sector", "Self-employed"],
    types: ["Permanent", "Part-time", "Commission-based"],
    level: "Entry-level",
    pathway: "Class 12",
    growth: "Linked to consumption, organised retail and e-commerce.",
  },
  "agriculture-rural": {
    subcategory: "Agriculture and rural industries",
    whatItIs: "an agriculture or rural-enterprise role that produces, processes or supports food and farm livelihoods.",
    duties: ["Plan production, inputs and harvest or animal care.", "Monitor health, yield and quality.", "Maintain records and follow safety and environmental rules.", "Market produce or advise farmers."],
    eligibility: "No formal degree for many practical roles; technical and advisory posts require agriculture/VET diplomas or degrees.",
    route: ["Class 10/12 → practical farm work or ITI/agriculture diploma.", "Degree in agriculture, veterinary science or allied field for technical posts.", "Gain field experience and learn local markets.", "Enter through self-employment, agribusiness or government extension services."],
    exams: ["State agriculture entrance tests", "ICAR (for degree)", "Government agriculture department recruitment"],
    skills: ["Crop or animal husbandry", "Soil and water management", "Record keeping", "Marketing", "Climate awareness"],
    start: ["Start small and keep records.", "Learn local soil, water and market conditions.", "Use extension services and Krishi Vigyan Kendras.", "Test demand before scaling."],
    progression: ["Worker → farm/unit manager → owner or specialist.", "Advisory, research or agribusiness roles.", "Value addition and direct marketing."],
    linkKeys: ["ncs", "skillIndia", "nsdc"],
    sectors: ["Self-employed", "Private sector", "Government"],
    types: ["Self-employment", "Permanent", "Seasonal"],
    level: "Skilled",
    pathway: "Class 10",
    growth: "Depends on climate, policy, market access and technology adoption.",
  },
  "hospitality-food": {
    subcategory: "Hospitality and personal services",
    whatItIs: "a service role that prepares food, hosts guests, manages travel or provides personal care.",
    duties: ["Deliver safe, courteous and consistent service.", "Maintain hygiene, presentation and equipment.", "Handle bookings, billing and customer requests.", "Follow food-safety and workplace rules."],
    eligibility: "Class 10/12 for many entry roles; hotel management or specialised diplomas for supervisory posts.",
    route: ["Class 10/12 → hotel management diploma/degree or ITI/craft course.", "Apprenticeship or entry-level job in a hotel, kitchen or salon.", "Build practical skill and customer experience.", "Progress to supervisor, chef or owner."],
    exams: ["NCHMCT JEE (hotel management)", "Institution admission", "Employer trade tests"],
    skills: ["Service standards", "Hygiene and safety", "Customer communication", "Practical craft", "Time management"],
    start: ["Learn by working in a busy establishment.", "Master hygiene and service basics.", "Build a portfolio or references.", "Learn costing and inventory if you plan to own a business."],
    progression: ["Trainee → skilled worker → supervisor/manager.", "Specialist chef, sommelier, event or wellness role.", "Own restaurant, salon, studio or travel business."],
    linkKeys: ["ncs", "nsdc", "skillIndia"],
    sectors: ["Private sector", "Self-employed"],
    types: ["Permanent", "Part-time", "Self-employment"],
    level: "Skilled",
    pathway: "Class 12",
    growth: "Linked to tourism, urban consumption and events.",
  },
  "media-film": {
    subcategory: "Media, film and entertainment",
    whatItIs: "a production or performance role that creates content for film, television, OTT, music and live media.",
    duties: ["Understand the creative brief and audience.", "Prepare, produce or perform to professional standards.", "Collaborate with crew, talent and clients.", "Meet deadlines, budgets and technical specifications."],
    eligibility: "No mandatory degree for most creative roles; training, portfolio and industry experience matter. Film-school qualifications help.",
    route: ["Class 12 → any stream.", "Learn the craft through a film school, course or apprenticeship.", "Build a showreel or portfolio.", "Enter through assistant roles, freelance projects and networking."],
    exams: ["Film institute entrance tests (optional)", "Employer auditions and portfolio reviews"],
    skills: ["Craft-specific technique", "Storytelling", "Collaboration", "Deadline management", "Professional communication"],
    start: ["Create work consistently and publish it.", "Assist on real productions.", "Build a concise showreel.", "Network respectfully and deliver on time."],
    progression: ["Assistant → craft professional → lead/creative head.", "Specialist: editing, direction, production, sound.", "Own production or creative business."],
    linkKeys: ["mesc", "mescQP", "ncs"],
    sectors: ["Private sector", "Freelance", "Self-employed"],
    types: ["Permanent", "Contractual", "Freelance", "Project-based"],
    level: "Skilled",
    pathway: "Portfolio-based entry",
    growth: "Project-driven and dependent on industry demand.",
  },
  "music-dance": {
    subcategory: "Music and dance",
    whatItIs: "a performing-arts role that creates, performs or teaches music or dance.",
    duties: ["Practise and maintain technical command of the art form.", "Interpret repertoire, style and emotion.", "Rehearse and perform with other artists.", "Teach, record or document the work where relevant."],
    eligibility: "No degree is required. Training under a guru, a recognised academy or sustained self-study, plus demonstrable performance, are the real requirements.",
    route: ["Begin training in the chosen style with a qualified teacher or guru.", "Build technique and repertoire through regular practice.", "Perform at small events, competitions and showcases.", "Create a performance reel or recording demo.", "Enter through auditions, teaching, freelance bookings or the industry."],
    exams: ["No standard entrance exam", "Auditions and academy assessments", "Prasar Bharati/AIR auditions for broadcast work"],
    skills: ["Technique and repertoire", "Rhythm and pitch", "Expression and stage presence", "Practice discipline", "Collaboration"],
    start: ["Commit to daily practice.", "Find a reputable teacher.", "Record and review your performances.", "Perform wherever you can and build relationships."],
    progression: ["Student → performer → recognised artist.", "Teacher, choreographer, composer or director.", "Own academy, studio or production company."],
    linkKeys: ["mesc", "sangeetNatak", "prasarBharati", "culture"],
    sectors: ["Self-employed", "Freelance", "Private sector"],
    types: ["Self-employment", "Freelance", "Project-based", "Part-time"],
    level: "Skilled",
    pathway: "Portfolio-based entry",
    growth: "Depends on reputation, teaching demand and performance opportunities.",
  },
  "social-media-creator": {
    subcategory: "Creator economy",
    whatItIs: "a creator-economy role that builds and serves an audience through digital content and community.",
    duties: ["Plan and publish content consistently.", "Understand platform tools, analytics and rules.", "Engage the audience and manage community.", "Negotiate and deliver collaborations honestly."],
    eligibility: "No formal qualification; a clear niche, consistent output and audience trust matter.",
    route: ["No degree required.", "Learn content, editing and platform analytics.", "Choose a niche and publish consistently.", "Build a media kit and seek collaborations when the audience is real."],
    exams: ["No entrance exam", "Platform monetisation thresholds"],
    skills: ["Content creation", "Editing", "Copywriting", "Analytics", "Community management"],
    start: ["Pick one platform and niche.", "Publish a 90-day content series.", "Study analytics weekly.", "Never buy followers."],
    progression: ["Micro-creator → established creator.", "Brand partnerships and products.", "Creator business, agency or education."],
    linkKeys: ["ncs"],
    sectors: ["Self-employed", "Freelance", "Entrepreneurship"],
    types: ["Self-employment", "Freelance", "Project-based"],
    level: "Skilled",
    pathway: "Portfolio-based entry",
    growth: "Platform-dependent and uncertain.",
  },
  "journalism-communication": {
    subcategory: "Journalism and communication",
    whatItIs: "a communication role that reports, writes, edits or verifies information for the public.",
    duties: ["Research and verify information from credible sources.", "Write and edit clear, accurate content.", "Follow media law, ethics and style guides.", "Meet publication deadlines."],
    eligibility: "No universal degree; journalism/English/communications degrees help. A published portfolio is essential.",
    route: ["Class 12 → any stream.", "Bachelor's degree in journalism, English or a subject specialism (optional but helpful).", "Publish a portfolio through campus media, blogs or local outlets.", "Enter through internships, freelance pitches and staff roles."],
    exams: ["Institution entrance tests", "Employer writing/editing tests"],
    skills: ["Research and verification", "Clear writing", "Editing", "Interviewing", "Media ethics"],
    start: ["Write and publish regularly.", "Fact-check every claim.", "Learn one style guide.", "Pitch local outlets."],
    progression: ["Reporter/writer → senior writer/editor.", "Specialist correspondent or content lead.", "Own publication or communication consultancy."],
    linkKeys: ["ncs"],
    sectors: ["Private sector", "Freelance", "Non-profit / NGO"],
    types: ["Permanent", "Contractual", "Freelance"],
    level: "Skilled",
    pathway: "Undergraduate",
    growth: "Changing with digital media; verification skills remain valuable.",
  },
  "politics-public-life": {
    subcategory: "Politics and public life",
    whatItIs: "a public-life role that shapes policy, represents citizens or organises communities.",
    duties: ["Understand public needs and policy issues.", "Communicate with citizens and stakeholders.", "Build coalitions and organise campaigns or services.", "Follow constitutional and ethical norms."],
    eligibility: "Elected offices have constitutional age and citizenship requirements; staff and party roles vary.",
    route: ["Study civics, law, public policy or a subject you care about.", "Volunteer with a party, NGO or civic campaign.", "Build a public record of service and integrity.", "For elected office, meet the constitutional eligibility and contest an election."],
    exams: ["No exam for elected office", "UPSC/State PSC for administrative services"],
    skills: ["Public speaking", "Policy literacy", "Community organising", "Negotiation", "Integrity"],
    start: ["Start with local civic work.", "Learn how budgets and local government work.", "Build trust through consistent service.", "Understand election law before contesting."],
    progression: ["Community volunteer → party/civic role → elected office.", "Committee and policy roles.", "Leadership and public service."],
    linkKeys: ["ncs", "upsc"],
    sectors: ["Government", "Non-profit / NGO", "Self-employed"],
    types: ["Permanent", "Voluntary", "Contractual"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Depends on public trust and democratic processes.",
  },
  "law-judiciary": {
    subcategory: "Law and judiciary",
    whatItIs: "a legal role that advises, advocates or adjudicates within the legal system.",
    duties: ["Research statutes, precedents and procedure.", "Draft and review legal documents.", "Represent or advise clients lawfully.", "Maintain confidentiality and professional ethics."],
    eligibility: "LLB plus Bar Council enrolment for advocacy; judicial service exams for judges; specific eligibility for each post.",
    route: ["Class 12 → any stream.", "Bachelor's degree (law is often integrated BA LLB after Class 12).", "LLB and Bar Council of India enrolment for practice.", "For judiciary, clear the State Judicial Service examination."],
    exams: ["CLAT/AILET (law entrance)", "AIBE (Bar exam)", "State Judicial Service Examination"],
    skills: ["Legal research", "Drafting", "Advocacy", "Analytical reasoning", "Ethics"],
    start: ["Read judgments and learn to brief a case.", "Intern with advocates and courts.", "Build writing samples.", "Choose litigation, corporate or judicial path."],
    progression: ["Junior advocate → advocate → senior advocate.", "Judicial officer → district judge → higher judiciary.", "Corporate counsel, policy or academia."],
    linkKeys: ["bci", "ncs"],
    sectors: ["Government", "Private sector", "Self-employed"],
    types: ["Permanent", "Self-employment", "Contractual"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Depends on practice area and experience.",
  },
  "education-teaching": {
    subcategory: "Education and teaching",
    whatItIs: "an education role that teaches, trains or leads learning institutions.",
    duties: ["Plan and deliver lessons or training.", "Assess learning and give feedback.", "Maintain safe, inclusive classrooms.", "Communicate with students, parents and colleagues."],
    eligibility: "Bachelor's degree plus B.Ed/D.El.Ed for school teaching; CTET/State TET for government schools; PG/NET/PhD for college teaching.",
    route: ["Class 12 → bachelor's degree in your subject.", "B.Ed or D.El.Ed for school teaching.", "Clear CTET/State TET or institution selection.", "For college teaching: PG, NET/PhD and recruitment."],
    exams: ["CTET", "State TET", "UGC NET", "Institution recruitment tests"],
    skills: ["Subject knowledge", "Lesson planning", "Classroom management", "Assessment", "Communication"],
    start: ["Teach a small group to build confidence.", "Learn child/adult learning principles.", "Prepare for TET/NET.", "Build lesson plans and teaching samples."],
    progression: ["Teacher → senior teacher → head of department.", "Principal, trainer or curriculum designer.", "College teaching and research."],
    linkKeys: ["ncte", "cbse", "ugc", "ncs"],
    sectors: ["Government", "Private sector", "Non-profit / NGO", "Self-employed"],
    types: ["Permanent", "Contractual", "Part-time"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Linked to enrolment, policy and institution growth.",
  },
  "banking-finance": {
    subcategory: "Banking and finance",
    whatItIs: "a financial role that manages money, accounts, credit, audit, tax or insurance.",
    duties: ["Maintain accurate financial records.", "Apply accounting, tax and regulatory rules.", "Analyse financial information and report findings.", "Protect customer funds and confidentiality."],
    eligibility: "Bachelor's degree in commerce/finance for most roles; professional qualifications (CA, CS, CMA) for specialised posts; bank exams for public banks.",
    route: ["Class 12 → B.Com/BBA/BA Economics.", "Prepare for IBPS/SBI/RBI or professional exams.", "Build spreadsheet and accounting software skills.", "Enter through bank recruitment, accounting firms or finance teams."],
    exams: ["IBPS PO/Clerk", "SBI PO/Clerk", "RBI Grade B", "CA/CS/CMA", "SSC (tax/audit posts)"],
    skills: ["Accounting", "Spreadsheets", "Financial analysis", "Regulatory awareness", "Attention to detail"],
    start: ["Learn double-entry accounting properly.", "Master Excel and one accounting package.", "Prepare for the relevant exam.", "Intern with a firm or bank."],
    progression: ["Clerk/associate → officer → manager.", "Specialist: audit, tax, credit, treasury.", "CFO, partner or own practice."],
    linkKeys: ["ibps", "sbi", "rbi", "icai", "ncs"],
    sectors: ["Government", "Public sector", "Private sector", "Self-employed"],
    types: ["Permanent", "Contractual"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Linked to financial inclusion, regulation and markets.",
  },
  "science-research": {
    subcategory: "Science and research",
    whatItIs: "a research or scientific-services role that generates and applies knowledge through experiments, fieldwork or analysis.",
    duties: ["Design and conduct experiments or studies.", "Collect, clean and analyse data.", "Follow safety, ethics and reproducibility standards.", "Publish or report findings."],
    eligibility: "Bachelor's/Master's/PhD in the relevant science; technical posts may require diplomas.",
    route: ["Class 12 PCM/PCB → B.Sc in the subject.", "M.Sc and research experience.", "Clear CSIR/UGC NET, GATE or institutional entrance for research posts.", "Enter through labs, universities, DRDO/ISRO/CSIR or industry R&D."],
    exams: ["CUET/state entrance", "CSIR-UGC NET", "GATE", "Institution PhD entrance"],
    skills: ["Scientific method", "Laboratory or field technique", "Statistics and data analysis", "Scientific writing", "Safety"],
    start: ["Join a research lab as an intern early.", "Learn one analysis tool (R/Python).", "Read papers in your field.", "Build a record of projects and posters."],
    progression: ["Project assistant → research scholar → scientist.", "Principal investigator or lab head.", "Industry R&D, policy or science communication."],
    linkKeys: ["csir", "drdo", "isro", "ugc", "ncs"],
    sectors: ["Government", "Private sector", "Non-profit / NGO"],
    types: ["Permanent", "Contractual", "Fellowship"],
    level: "Specialist",
    pathway: "Postgraduate",
    growth: "Depends on research funding and scientific priorities.",
  },
  "design-arts-architecture": {
    subcategory: "Design and architecture",
    whatItIs: "a design or architecture role that shapes spaces, images and experiences for people and clients.",
    duties: ["Understand the brief, users and constraints.", "Develop concepts, drawings and prototypes.", "Use design software and iterate on feedback.", "Coordinate with engineers, printers, builders or clients."],
    eligibility: "Architecture requires a recognised B.Arch and Council of Architecture registration; other design roles value a portfolio and relevant training.",
    route: ["Class 12 → any stream (Maths for architecture).", "B.Arch, design degree or diploma, or a strong portfolio route.", "Intern with a studio or architect.", "Build a portfolio and enter through placements or freelance work."],
    exams: ["NATA/JEE Paper 2 (architecture)", "NID/UCEED/CEED (design)", "Portfolio reviews"],
    skills: ["Design thinking", "Sketching and visualisation", "AutoCAD/Revit/Adobe tools", "Material knowledge", "Client communication"],
    start: ["Learn to sketch and observe.", "Master one design tool.", "Build a portfolio of 5–8 projects.", "Intern in a studio."],
    progression: ["Junior designer → designer → senior/lead.", "Architect or design lead.", "Own studio or consultancy."],
    linkKeys: ["ncs", "aicte"],
    sectors: ["Private sector", "Self-employed", "Government"],
    types: ["Permanent", "Contractual", "Freelance"],
    level: "Professional",
    pathway: "Undergraduate",
    growth: "Linked to construction, media and consumer markets.",
  },
  "sports-fitness": {
    subcategory: "Sports and fitness",
    whatItIs: "a fitness or sports role that improves health, performance and physical skill.",
    duties: ["Assess fitness or performance.", "Design safe, progressive training.", "Coach technique and prevent injury.", "Track progress and adjust programmes."],
    eligibility: "Recognised certification for fitness roles; coaching diplomas/degrees and sports credentials for coaching posts.",
    route: ["Class 12 → any stream.", "Certification or degree in physical education/sports science.", "Practical coaching experience.", "Enter through gyms, academies, schools or self-employment."],
    exams: ["Certification exams", "Sports authority/coaching selection", "Institution entrance"],
    skills: ["Anatomy and physiology", "Programme design", "Coaching", "Safety and first aid", "Motivation"],
    start: ["Train yourself consistently.", "Get certified and first-aid trained.", "Coach small groups.", "Record client progress with consent."],
    progression: ["Trainer → senior trainer/coach.", "Academy or sports programme lead.", "Own studio or online coaching business."],
    linkKeys: ["nsdc", "skillIndia", "sai"],
    sectors: ["Private sector", "Government", "Self-employed"],
    types: ["Permanent", "Part-time", "Self-employment"],
    level: "Skilled",
    pathway: "Professional certification",
    growth: "Linked to health awareness and sports investment.",
  },
  "skilled-trades": {
    subcategory: "Skilled trades",
    whatItIs: "a skilled trade role that builds, installs, repairs or maintains physical systems.",
    duties: ["Use trade tools safely and correctly.", "Read drawings or job instructions.", "Diagnose faults and carry out quality work.", "Follow safety, measurement and test standards."],
    eligibility: "Usually Class 10 plus ITI/NSQF certification; some trades require a state licence.",
    route: ["Class 10 → ITI in the relevant trade.", "Apprenticeship with an employer.", "Get the required licence or certification.", "Enter through contractors, industry or self-employment."],
    exams: ["ITI admission", "Apprenticeship selection", "Trade and licence tests"],
    skills: ["Trade technique", "Tool and material knowledge", "Measurement", "Safety", "Fault diagnosis"],
    start: ["Complete ITI and practise daily.", "Work under an experienced tradesperson.", "Get licensed where required.", "Keep photos and records of your work."],
    progression: ["Helper → tradesperson → supervisor.", "Contractor or small business owner.", "Specialist in a high-demand trade."],
    linkKeys: ["nsdc", "skillIndia", "apprenticeship"],
    sectors: ["Private sector", "Self-employed", "Government"],
    types: ["Permanent", "Daily wage", "Self-employment"],
    level: "Skilled",
    pathway: "ITI",
    growth: "Steady demand in construction, maintenance and industry.",
  },
  "business-entrepreneurship": {
    subcategory: "Business",
    whatItIs: "a business model rather than a job. See the Business Explorer for the full roadmap.",
    duties: ["Identify a customer problem.", "Validate demand before investing.", "Build operations, pricing and a team.", "Manage cash, compliance and risk."],
    eligibility: "No formal eligibility for most businesses; regulated sectors require licences and registrations.",
    route: ["Choose a customer problem you understand.", "Research demand and competitors.", "Start small and test with real customers.", "Register the business and comply with tax and sector rules."],
    exams: ["No entrance exam", "Sector licences and registrations"],
    skills: ["Customer research", "Selling", "Cash management", "Operations", "Resilience"],
    start: ["Talk to 20 potential customers.", "Sell before you build.", "Keep costs minimal.", "Track cash weekly."],
    progression: ["Side project → small business → scaled business.", "Franchise, export or new locations.", "Diversify or exit."],
    linkKeys: ["startupIndia", "udyam", "msme", "mca", "gst"],
    sectors: ["Entrepreneurship", "Self-employed"],
    types: ["Self-employment"],
    level: "Managerial",
    pathway: "Experience-based entry",
    growth: "Depends on market, execution and capital.",
  },
  "other-specialised": {
    subcategory: "Specialised industry",
    whatItIs: "a specialised industry role with its own technical, regulatory or craft requirements.",
    duties: ["Apply specialised technical or regulatory knowledge.", "Follow industry safety and quality standards.", "Maintain equipment, records or compliance.", "Coordinate with specialists and clients."],
    eligibility: "Industry-specific diplomas/degrees, licences or certifications. Check the regulator for the exact requirement.",
    route: ["Class 10/12 → relevant diploma or degree.", "Industry certification and supervised experience.", "Enter through specialist employers or regulatory recruitment.", "Build a record of projects and compliance."],
    exams: ["Industry entrance tests", "Regulator licensing examinations"],
    skills: ["Technical specialism", "Regulatory awareness", "Safety", "Documentation", "Problem solving"],
    start: ["Research the regulator and entry requirements.", "Get the foundational qualification.", "Seek supervised industry experience.", "Join a professional association."],
    progression: ["Trainee → specialist → senior specialist.", "Management or regulatory roles.", "Consultancy or own specialist firm."],
    linkKeys: ["ncs", "nco"],
    sectors: ["Private sector", "Government", "Public sector"],
    types: ["Permanent", "Contractual"],
    level: "Specialist",
    pathway: "Undergraduate",
    growth: "Varies by industry and regulation.",
  },
};

const RELATED_BUSINESSES: Partial<Record<SectorId, string[]>> = {
  "civil-engineering": ["Construction Businesses", "Civil Engineering Consultancies", "Real Estate Businesses"],
  "electrical-power": ["Electrical Contracting Businesses", "Renewable Energy Businesses", "Solar Installation Businesses"],
  "mechanical-manufacturing": ["Manufacturing Units", "Repair Shops", "Automobile Workshops"],
  "software-it-ai": ["Software Companies", "AI Automation Agencies", "IT Services Companies"],
  "medicine-healthcare": ["Diagnostic Centres", "Medical Shops", "Healthcare Consulting"],
  "transport-driving": ["Transport Businesses", "Automobile Workshops"],
  "logistics-supply-chain": ["Logistics Consulting", "Transport Businesses"],
  "retail-sales": ["Retail Shops", "Grocery Stores", "E-commerce Businesses"],
  "agriculture-rural": ["Agriculture Businesses", "Dairy Businesses", "Agritech Businesses"],
  "hospitality-food": ["Restaurants", "Hotels", "Salons", "Event Management Businesses"],
  "media-film": ["Film Production Houses", "Video Production Agencies", "Animation Studios"],
  "music-dance": ["Dance Studio", "Recording Studio", "Independent Music Label"],
  "social-media-creator": ["Content Creation Businesses", "Influencer Agencies", "Video Production Agencies"],
  "journalism-communication": ["Content Creation Businesses", "Public Relations Agencies"],
  "law-judiciary": ["Legal Firms", "Consultancy Businesses"],
  "education-teaching": ["Coaching Centres", "Online Education Businesses"],
  "banking-finance": ["Accounting Firms", "Fintech Startups"],
  "science-research": ["Environmental Startups", "Food Technology Businesses"],
  "design-arts-architecture": ["Architecture Firms", "Creative Design Studios"],
  "sports-fitness": ["Home Services", "Training Centres"],
  "skilled-trades": ["Repair Shops", "Electrical Contracting Businesses", "Facility Management"],
  "other-specialised": ["Consultancy Businesses", "Environmental Startups"],
};

function titleKey(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function infer(title: string, sector: SectorId, p: Profile) {
  const t = title.toLowerCase();
  const out: Partial<Occupation> = {};
  const is = (re: RegExp) => re.test(t);

  if (is(/engineer|engineering/) && !is(/service engineer|sales engineer/)) {
    out.educationPathway = "Undergraduate";
    out.skillLevel = "Professional";
    out.eligibility = "Class 12 with Physics, Chemistry and Mathematics for a degree, or Class 10 for a diploma route. Government posts have their own exam and eligibility rules.";
    out.educationRoute = [
      "Class 10 → Science with Mathematics.",
      "Class 12 PCM → B.E./B.Tech (4 years) or diploma (3 years) with lateral entry.",
      "Complete internships and a project portfolio.",
      "Enter through campus/private hiring, GATE/PSU or SSC JE/State PSC for government.",
    ];
    out.entranceExams = ["JEE Main/Advanced or state CET", "GATE (PG/PSU)", "SSC JE / State PSC (government)"];
  } else if (is(/technician|mechanic|electrician|fitter|welder|machinist|operator|fabricator|plumber|carpenter|painter|draftsman/)) {
    out.educationPathway = "ITI";
    out.skillLevel = "Skilled";
    out.eligibility = "Usually Class 10 plus an ITI/NSQF certificate in the relevant trade; some posts require a state licence or trade test.";
    out.educationRoute = [
      "Class 10 → ITI in the relevant trade (1–2 years).",
      "Complete an apprenticeship or supervised workshop training.",
      "Obtain any required trade licence or certification.",
      "Enter through industry, contractors or self-employment.",
    ];
    out.entranceExams = ["ITI admission", "Apprenticeship selection", "Employer trade test"];
  } else if (is(/driver/)) {
    out.educationPathway = "Class 10";
    out.skillLevel = "Skilled";
    out.eligibility = "A valid licence in the correct vehicle category, the statutory age for that category, a transport badge where required, and the employer's medical standards.";
    out.educationRoute = [
      "Class 10 (Class 12 helps for some employers).",
      "Learner's licence → supervised driving → permanent licence.",
      "Heavy/commercial category and transport badge where required.",
      "Apply to transport corporations, private operators or logistics firms.",
    ];
    out.entranceExams = ["RTO driving test", "Transport badge test", "Employer driving test"];
  } else if (is(/doctor|surgeon|cardiologist|neurologist|dermatologist|paediatrician|gynaecologist|radiologist|psychiatrist|anaesthesiologist|oncologist|ophthalmologist|gastroenterologist|nephrologist|dentist|orthodontist/)) {
    out.educationPathway = "Postgraduate";
    out.skillLevel = "Specialist";
    out.eligibility = "Class 12 with Physics, Chemistry and Biology; MBBS/BDS from a recognised institution; registration with the National Medical Commission or Dental Council.";
    out.educationRoute = [
      "Class 10 → Science with Biology.",
      "Class 12 PCB → NEET UG.",
      "MBBS/BDS (5.5 years including internship) and council registration.",
      "NEET PG/specialty entrance for postgraduate specialisation.",
    ];
    out.entranceExams = ["NEET UG", "NEET PG", "Specialty entrance tests"];
  } else if (is(/nurse|nursing/)) {
    out.educationPathway = "Undergraduate";
    out.skillLevel = "Professional";
    out.eligibility = "Class 12 with Physics, Chemistry and Biology; B.Sc Nursing or GNM from a recognised institution; State Nursing Council registration.";
    out.educationRoute = ["Class 12 PCB.", "B.Sc Nursing (4 years) or GNM (3 years).", "State Nursing Council registration.", "Hospital recruitment and specialisation."];
    out.entranceExams = ["NEET UG (some seats)", "State nursing entrance", "Institution selection"];
  } else if (is(/pharmacist|pharmacy/)) {
    out.educationPathway = "Diploma";
    out.skillLevel = "Professional";
    out.eligibility = "Class 12 with Chemistry and Biology/Mathematics; D.Pharm or B.Pharm; State Pharmacy Council registration.";
    out.educationRoute = ["Class 12 with Chemistry and Biology.", "D.Pharm (2 years) or B.Pharm (4 years).", "State Pharmacy Council registration.", "Hospital, community or industry pharmacy."];
    out.entranceExams = ["State pharmacy entrance", "GPAT (PG)", "Institution selection"];
  } else if (is(/professor|teacher|lecturer|principal|teaching/)) {
    out.educationPathway = "Postgraduate";
    out.skillLevel = "Professional";
    out.eligibility = "Bachelor's degree plus B.Ed/D.El.Ed for school teaching; PG with NET/PhD for college teaching; CTET/State TET for government schools.";
    out.educationRoute = ["Class 12 → bachelor's degree in the subject.", "B.Ed/D.El.Ed for school teaching, or PG for college.", "Clear CTET/State TET/UGC NET.", "Apply through official recruitment."];
    out.entranceExams = ["CTET", "State TET", "UGC NET", "Institution tests"];
  } else if (is(/clerk|assistant|stenographer|data entry|office assistant/)) {
    out.educationPathway = "Class 12";
    out.skillLevel = "Entry-level";
    out.eligibility = "Class 12 or graduation as notified, typing/skill test where required, and the recruiting authority's age limits.";
    out.educationRoute = ["Class 10 → Class 12 (graduation for higher posts).", "Learn typing, computer basics and office software.", "Prepare for SSC/State PSC/departmental exams.", "Clear the written and skill tests."];
    out.entranceExams = ["SSC CHSL/CGL", "State PSC/Staff Selection", "Departmental typing test"];
  } else if (is(/constable|sub-inspector|police|rpf|soldier|army|navy|air force|coast guard/)) {
    out.educationPathway = "Class 12";
    out.skillLevel = "Skilled";
    out.eligibility = "Class 10/12 or the notified degree, within the age limit, plus physical measurement, physical efficiency and medical standards.";
    out.educationRoute = ["Class 10 → Class 12.", "Prepare the written exam and physical standards.", "Clear PET/PMT, medical and training.", "Join the force and complete basic training."];
    out.entranceExams = ["State police/CAPF recruitment", "SSC GD", "NDA/CDS/Agniveer (defence)"];
  } else if (is(/singer|vocalist|dancer|choreographer|musician|composer|music|dance/)) {
    out.educationPathway = "Portfolio-based entry";
    out.skillLevel = "Skilled";
    out.eligibility = "No degree required. Sustained training under a guru/academy, technical command and a performance portfolio are the real requirements.";
    out.educationRoute = ["Train consistently in the chosen style.", "Build technique and repertoire.", "Perform and record your work.", "Enter through auditions, teaching or freelance bookings."];
    out.entranceExams = ["No standard exam", "Auditions and portfolio reviews", "AIR auditions for broadcast work"];
  } else if (is(/creator|influencer|streamer|podcaster|youtuber/)) {
    out.educationPathway = "Portfolio-based entry";
    out.skillLevel = "Skilled";
    out.eligibility = "No formal qualification. A clear niche, consistent output and audience trust matter; platform monetisation thresholds apply.";
    out.educationRoute = ["No degree required.", "Learn content, editing and platform analytics.", "Publish consistently in a niche.", "Build a media kit and collaborations."];
    out.entranceExams = ["No entrance exam", "Platform monetisation thresholds"];
  } else if (is(/officer|inspector|director|manager|administrator/)) {
    out.educationPathway = "Undergraduate";
    out.skillLevel = "Managerial";
    out.eligibility = "A bachelor's degree (or the notified qualification), relevant experience for management roles, and the recruiting authority's exam where applicable.";
    out.educationRoute = ["Class 12 → bachelor's degree.", "Gain relevant experience or clear the recruitment exam.", "Build people and process management skills.", "Progress through supervisory roles."];
    out.entranceExams = ["UPSC/SSC/State PSC (government)", "Employer assessment centres"];
  } else if (is(/analyst|data/)) {
    out.educationPathway = "Undergraduate";
    out.skillLevel = "Professional";
    out.eligibility = "Bachelor's degree in a relevant field; analytical tools and a portfolio of work are increasingly important.";
    out.educationRoute = ["Class 12 → any stream (maths/statistics helps).", "Bachelor's degree in the relevant field.", "Learn spreadsheets, SQL and a visualisation tool.", "Build a portfolio and apply for analyst roles."];
    out.entranceExams = ["Employer aptitude tests", "Certification (optional)"];
  }

  if (sector === "software-it-ai" && /ai|prompt|llm|machine learning|nlp|computer vision|generative/.test(t)) {
    out.emerging = true;
    out.educationPathway = "Portfolio-based entry";
    out.salaryNote = "Emerging role; no established salary standard. Verify the employer's requirements and offer.";
  }

  return out;
}

const ALIAS_SPECIAL: Record<string, string[]> = {
  "090": ["ALP"],
  "092": ["Railway Technician Grade III"],
  "093": ["Railway JE", "JE"],
  "109": ["RPF Constable"],
  "125": ["UPSC Civil Services"],
  "144": ["Indian Administrative Service"],
  "145": ["Indian Police Service"],
  "146": ["Indian Foreign Service"],
  "147": ["Indian Revenue Service"],
  "255": ["Physician", "MBBS doctor"],
  "296": ["prompt maker", "prompt designer"],
  "304": ["error corrector", "error checker", "AI evaluator"],
  "320": ["QA engineer", "tester"],
  "1221": ["singer", "playback artist"],
  "1223": ["Carnatic singer"],
  "1222": ["Hindustani singer"],
  "1275": ["dance master", "film dance director"],
  "1296": ["dance trainer"],
  "1310": ["street dancer"],
  "334": ["YouTuber"],
  "332": ["influencer"],
};

function aliasesFor(serial: string, title: string, mergedTitles: string[]) {
  const set = new Set<string>();
  const add = (s: string) => {
    const v = s.trim();
    if (v && v.toLowerCase() !== title.toLowerCase()) set.add(v);
  };
  add(titleKey(title).replace(/-/g, " "));
  for (const a of ALIAS_SPECIAL[serial] ?? []) add(a);
  for (const m of mergedTitles) add(m);
  return [...set];
}

function buildOne(rec: BaseRecord): Occupation {
  const sectorId = SECTOR_OVERRIDES[rec.serial] ?? rec.sector;
  const sector = SECTOR_MAP[sectorId];
  const profile = P[sectorId];
  const detail: Detail = DETAILS[rec.serial] ?? {};
  const mergedTitles = RECONCILIATIONS.filter((r) => r.into === rec.serial).map((r) => {
    const b = BASE.find((x) => x.serial === r.merged);
    return b?.title ?? "";
  }).filter(Boolean);

  const inferred = infer(rec.title, sectorId, profile);
  const sub = profile.subcategory.trim();
  const summary =
    detail.summary ??
    (sub.toLowerCase() === sector.name.toLowerCase()
      ? `${rec.title} is a role in ${sector.name}. ${sector.description}`
      : `${rec.title} is a ${sub.toLowerCase()} role in ${sector.name}. ${sector.description}`);

  const responsibilities =
    detail.responsibilities ?? [
      ...profile.duties.slice(0, 3).map((d) => d.replace(/^[A-Z]/, (c) => c.toLowerCase())),
      `Work within the rules, safety standards and quality expectations of ${sector.shortName.toLowerCase()} employers.`,
    ];

  const occupation: Occupation = {
    id: `occ-${rec.serial}`,
    serial: rec.serial,
    title: rec.title,
    aliases: aliasesFor(rec.serial, rec.title, mergedTitles),
    sector: sectorId,
    sectorName: sector.name,
    subcategory: detail.subcategory ?? profile.subcategory,
    summary,
    whatItIs: detail.whatItIs ?? `${rec.title} is ${profile.whatItIs} ${profile.duties[0]}`,
    responsibilities,
    eligibility: detail.eligibility ?? inferred.eligibility ?? profile.eligibility,
    educationRoute: detail.educationRoute ?? inferred.educationRoute ?? profile.route,
    entranceExams: detail.entranceExams ?? inferred.entranceExams ?? profile.exams,
    skills: detail.skills ?? profile.skills,
    howToStart: detail.howToStart ?? profile.start,
    progression: detail.progression ?? profile.progression,
    relatedCareers: detail.relatedCareers ?? [],
    relatedBusinesses: detail.relatedBusinesses ?? RELATED_BUSINESSES[sectorId] ?? [],
    officialLinks: detail.officialLinks ?? links(...profile.linkKeys),
    employmentSectors: detail.employmentSectors ?? profile.sectors,
    employmentTypes: detail.employmentTypes ?? profile.types,
    skillLevel: detail.skillLevel ?? inferred.skillLevel ?? profile.level,
    educationPathway: detail.educationPathway ?? inferred.educationPathway ?? profile.pathway,
    salaryNote:
      detail.salaryNote ??
      "Pay varies by employer, location and experience. No single figure is reliable; check the official notification or the employer's offer.",
    growth: detail.growth ?? profile.growth,
    nco: "—",
    ncs: "Search on National Career Service",
    verification: detail.verification ?? "Catalogue entry – verify before acting",
    lastVerified: "2026-12-03",
    coverage: detail.coverage ?? "Catalogue entry",
    emerging: detail.emerging ?? inferred.emerging,
  };

  // Fill generated related careers from the same sector when none supplied.
  if (occupation.relatedCareers.length === 0) {
    occupation.relatedCareers = [];
  }
  return occupation;
}

const ALL = BASE.map(buildOne);
const MERGED_SET = new Set(MERGED.keys());

export const OCCUPATIONS: Occupation[] = ALL.filter((o) => !MERGED_SET.has(o.serial));

// Fill related careers for generated records with nearby records in the same sector.
const bySector = new Map<SectorId, Occupation[]>();
for (const o of OCCUPATIONS) {
  const arr = bySector.get(o.sector) ?? [];
  arr.push(o);
  bySector.set(o.sector, arr);
}
for (const o of OCCUPATIONS) {
  if (o.relatedCareers.length === 0) {
    const peers = bySector.get(o.sector) ?? [];
    const idx = peers.findIndex((p) => p.serial === o.serial);
    const picks = [peers[idx - 1], peers[idx + 1], peers[idx + 2]].filter(Boolean) as Occupation[];
    o.relatedCareers = picks.slice(0, 3).map((p) => p.title);
  }
}

export const OCCUPATION_BY_SERIAL: Record<string, Occupation> = Object.fromEntries(
  OCCUPATIONS.map((o) => [o.serial, o])
);

export const OCCUPATION_BY_ID: Record<string, Occupation> = Object.fromEntries(
  OCCUPATIONS.map((o) => [o.id, o])
);

const TITLE_INDEX = new Map<string, Occupation>();
for (const o of OCCUPATIONS) {
  TITLE_INDEX.set(o.title.toLowerCase(), o);
  for (const a of o.aliases) {
    const k = a.toLowerCase();
    if (!TITLE_INDEX.has(k)) TITLE_INDEX.set(k, o);
  }
}

export function resolveCareer(titleOrSerial: string): Occupation | undefined {
  if (OCCUPATION_BY_SERIAL[titleOrSerial]) return OCCUPATION_BY_SERIAL[titleOrSerial];
  const mergedInto = MERGED.get(titleOrSerial);
  if (mergedInto) return OCCUPATION_BY_SERIAL[mergedInto];
  return TITLE_INDEX.get(titleOrSerial.toLowerCase());
}

export function careersInSector(sectorId: SectorId): Occupation[] {
  const s = SECTOR_MAP[sectorId];
  if (!s) return [];
  const extra = new Set(s.extraSerials);
  return OCCUPATIONS.filter(
    (o) => o.sector === sectorId || extra.has(o.serial)
  );
}

export function primaryCareersInSector(sectorId: SectorId): Occupation[] {
  return OCCUPATIONS.filter((o) => o.sector === sectorId);
}

const STOP_WORDS = new Set(["job", "jobs", "career", "careers", "work", "works", "role", "roles", "vacancy", "vacancies", "post", "posts"]);

export function searchOccupations(query: string, limit = 40): Occupation[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const all = q.split(/\s+/).filter(Boolean);
  const meaningful = all.filter((t) => !STOP_WORDS.has(t));
  const tokens = meaningful.length ? meaningful : all;
  const scored = OCCUPATIONS.map((o) => {
    const hay = [o.title, o.summary, o.subcategory, o.sectorName, ...o.aliases, o.serial].join(" ").toLowerCase();
    let score = 0;
    if (o.title.toLowerCase() === q) score += 100;
    if (o.title.toLowerCase().includes(q)) score += 40;
    for (const t of tokens) {
      if (o.title.toLowerCase().includes(t)) score += 15;
      if (o.aliases.some((a) => a.toLowerCase().includes(t))) score += 8;
      if (hay.includes(t)) score += 2;
    }
    return { o, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.o.serial.localeCompare(b.o.serial))
    .slice(0, limit);
  return scored.map((x) => x.o);
}

export const CATALOG_STATS = {
  total: OCCUPATIONS.length,
  detailed: OCCUPATIONS.filter((o) => o.coverage === "Detailed profile").length,
  catalogue: OCCUPATIONS.filter((o) => o.coverage === "Catalogue entry").length,
  reconciled: RECONCILIATIONS.length,
  sectors: SECTORS.length,
  music: OCCUPATIONS.filter((o) => o.sector === "music-dance").length,
  government: OCCUPATIONS.filter((o) => o.sector === "government").length,
};
