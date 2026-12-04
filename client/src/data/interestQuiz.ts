import { OCCUPATIONS } from "./catalog";
import type { Occupation } from "./types";
import type { DiscoverAnswers } from "./discover";

export interface QuizOption {
  label: string;
  sectors: string[];
}

export interface QuizQuestion {
  id: string;
  title: string;
  hint: string;
  multi?: boolean;
  options: QuizOption[];
}

export interface InterestQuestion {
  serial: string;
  title: string;
  summary: string;
  sector: string;
  sectorName: string;
}

export type QuizItem =
  | { kind: "q"; id: string; q: QuizQuestion }
  | { kind: "o"; id: string; o: InterestQuestion };

const o = (label: string, ...sectors: string[]): QuizOption => ({ label, sectors });
const q = (id: string, title: string, hint: string, options: QuizOption[], multi = false): QuizQuestion => ({
  id,
  title,
  hint,
  options,
  multi,
});

/* ---------- Class 10: which stream after 10th ---------- */
const C10: QuizQuestion[] = [
  q("c10-subjects", "Which subjects do you genuinely enjoy?", "Pick the one you would happily study even without marks at stake.", [
    o("Maths and Science", "science-research", "software-it-ai", "mechanical-manufacturing", "electrical-power"),
    o("Biology and the human body", "medicine-healthcare", "agriculture-rural"),
    o("Social studies and current affairs", "law-judiciary", "government", "politics-public-life"),
    o("Languages, drawing, music", "journalism-communication", "design-arts-architecture", "media-film"),
    o("Commerce and business news", "banking-finance", "business-entrepreneurship"),
  ]),
  q("c10-activity", "Which school activity did you enjoy most?", "Think of the class where time passed fastest.", [
    o("Science lab experiments", "science-research", "medicine-healthcare"),
    o("Debates, elocution, MUN", "law-judiciary", "journalism-communication", "politics-public-life"),
    o("Drawing, design, crafts", "design-arts-architecture", "media-film"),
    o("Computers and coding club", "software-it-ai"),
    o("Sports and physical training", "sports-fitness", "police-defence"),
  ]),
  q("c10-after12", "What do you picture yourself doing after Class 12?", "It is fine to be unsure — choose the closest feeling.", [
    o("Engineering or technology", "software-it-ai", "mechanical-manufacturing", "electrical-power", "civil-engineering"),
    o("Doctor, nurse or healthcare", "medicine-healthcare"),
    o("CA, banking or business", "banking-finance", "business-entrepreneurship"),
    o("Law, civil services or defence", "law-judiciary", "government", "police-defence"),
    o("Design, film or media", "design-arts-architecture", "media-film", "journalism-communication"),
    o("Still exploring", "education-teaching", "science-research"),
  ]),
  q("c10-stream", "If you had to pick an intermediate stream today, which feels closest?", "No pressure — this only shapes your suggestions, you can change it later.", [
    o("MPC (Maths, Physics, Chemistry)", "software-it-ai", "mechanical-manufacturing", "electrical-power", "civil-engineering"),
    o("BiPC (Biology, Physics, Chemistry)", "medicine-healthcare", "agriculture-rural", "science-research"),
    o("Commerce (MEC / CEC)", "banking-finance", "business-entrepreneurship", "retail-sales"),
    o("Arts / Humanities", "law-judiciary", "journalism-communication", "design-arts-architecture", "education-teaching"),
    o("Polytechnic / ITI / vocational", "skilled-trades", "mechanical-manufacturing", "hospitality-food"),
  ]),
  q("c10-problem", "Which problem would you most like to solve?", "Choose the one that sounds satisfying, not the easiest.", [
    o("Build an app or website", "software-it-ai"),
    o("Repair or design a machine", "mechanical-manufacturing", "electrical-power"),
    o("Help a patient feel better", "medicine-healthcare"),
    o("Make a business profitable", "banking-finance", "business-entrepreneurship"),
    o("Design a poster, film or game", "design-arts-architecture", "media-film"),
  ]),
  q("c10-place", "Where would you like to spend your working day?", "Picture the place, not the job title.", [
    o("In front of a computer", "software-it-ai", "banking-finance", "design-arts-architecture"),
    o("In a hospital or clinic", "medicine-healthcare"),
    o("On a site, factory or field", "civil-engineering", "mechanical-manufacturing", "agriculture-rural"),
    o("In an office with people and files", "government", "law-judiciary", "education-teaching"),
    o("On stage, set or studio", "media-film", "music-dance", "journalism-communication"),
  ]),
  q("c10-extra", "Which subject would you study beyond the syllabus?", "Pick your curiosity, not your marks.", [
    o("Space, physics, inventions", "science-research"),
    o("Computers and AI", "software-it-ai"),
    o("Money, stocks, startups", "banking-finance", "business-entrepreneurship"),
    o("History, politics, law", "politics-public-life", "law-judiciary"),
    o("Art, films, photography", "design-arts-architecture", "media-film"),
  ]),
  q("c10-route", "After 12th, which route sounds right?", "All four are respectable paths.", [
    o("A 4-year degree (BTech/BSc/BCom/BA)", "science-research", "software-it-ai", "banking-finance"),
    o("A professional course (NEET, CA, law, NDA)", "medicine-healthcare", "banking-finance", "law-judiciary", "police-defence"),
    o("A diploma or skill certification", "skilled-trades", "hospitality-food", "mechanical-manufacturing"),
    o("Not sure yet — keep options open", "education-teaching"),
  ]),
  q("c10-learn", "How do you learn something new fastest?", "Be honest about what actually works for you.", [
    o("By doing it with my hands", "skilled-trades", "mechanical-manufacturing", "civil-engineering"),
    o("By reading and making notes", "law-judiciary", "science-research", "education-teaching"),
    o("By watching videos and copying", "design-arts-architecture", "media-film", "software-it-ai"),
    o("By discussing it with friends", "journalism-communication", "business-entrepreneurship"),
  ]),
  q("c10-work", "How do you like to work?", "This affects the kind of workplace that will suit you.", [
    o("Alone, at my own pace", "software-it-ai", "science-research", "design-arts-architecture"),
    o("In a small team", "business-entrepreneurship", "medicine-healthcare"),
    o("In a large, structured organisation", "government", "banking-finance", "police-defence"),
    o("Leading others", "business-entrepreneurship", "politics-public-life", "police-defence"),
  ]),
  q("c10-goal", "What does a good career mean to you right now?", "Pick what matters most today.", [
    o("A stable government job", "government", "railways-metro", "police-defence"),
    o("A high-paying private job", "software-it-ai", "banking-finance"),
    o("My own business one day", "business-entrepreneurship", "retail-sales"),
    o("Work that helps people", "medicine-healthcare", "education-teaching", "social-media-creator"),
  ]),
  q("c10-effort", "When a subject gets hard, what do you usually do?", "No judgement — this shows your working style.", [
    o("Practise until I get it", "science-research", "software-it-ai", "banking-finance"),
    o("Ask a teacher or friend", "education-teaching", "medicine-healthcare"),
    o("Find a different explanation online", "software-it-ai", "media-film"),
    o("Leave it and focus on what I am good at", "design-arts-architecture", "sports-fitness"),
  ]),
];

/* ---------- Class 12: MPC ---------- */
const C12_MPC: QuizQuestion[] = [
  q("mpc-course", "Which course are you aiming for after 12th?", "This is the biggest fork after MPC.", [
    o("BTech / BE", "software-it-ai", "mechanical-manufacturing", "electrical-power", "civil-engineering"),
    o("BSc in physics, chemistry or maths", "science-research"),
    o("MBBS / BDS / allied health", "medicine-healthcare"),
    o("NDA, defence or police", "police-defence", "government"),
    o("CA / BBA / economics", "banking-finance", "business-entrepreneurship"),
    o("Law or design", "law-judiciary", "design-arts-architecture"),
  ]),
  q("mpc-branch", "If engineering, which branch attracts you?", "Pick the closest — branch change is possible later.", [
    o("Computer science / AI / data", "software-it-ai"),
    o("Electronics / ECE / VLSI", "electrical-power"),
    o("Mechanical / robotics / automotive", "mechanical-manufacturing"),
    o("Civil / construction / environment", "civil-engineering"),
    o("Chemical / biotech / energy", "science-research", "electrical-power"),
    o("Not decided yet", "software-it-ai", "mechanical-manufacturing"),
  ]),
  q("mpc-subject", "Which subject do you enjoy most right now?", "Enjoyment predicts persistence better than marks.", [
    o("Mathematics", "software-it-ai", "science-research", "banking-finance"),
    o("Physics", "science-research", "electrical-power", "mechanical-manufacturing"),
    o("Chemistry", "science-research", "medicine-healthcare"),
    o("Computer science (if offered)", "software-it-ai"),
  ]),
  q("mpc-problem", "Which problem would you like to work on for years?", "Long-term interest beats short-term excitement.", [
    o("Software, apps, AI", "software-it-ai"),
    o("Machines, robots, vehicles", "mechanical-manufacturing"),
    o("Power, circuits, chips", "electrical-power"),
    o("Buildings, roads, water", "civil-engineering"),
    o("Research and discovery", "science-research"),
  ]),
  q("mpc-coding", "How do you feel about coding?", "Most MPC careers now touch code in some way.", [
    o("I already code and enjoy it", "software-it-ai"),
    o("Curious, never tried", "software-it-ai", "science-research"),
    o("I prefer machines over code", "mechanical-manufacturing", "electrical-power"),
    o("I would rather avoid it", "civil-engineering", "banking-finance"),
  ]),
  q("mpc-exam", "Which preparation are you willing to commit to?", "This decides your next 2–4 years.", [
    o("JEE / state CET for engineering", "software-it-ai", "mechanical-manufacturing", "electrical-power", "civil-engineering"),
    o("NEET for medicine", "medicine-healthcare"),
    o("NDA / defence exams", "police-defence"),
    o("CA / CUET / university entrance", "banking-finance", "business-entrepreneurship"),
  ]),
  q("mpc-study", "Would you rather do a 4-year degree or a shorter professional course?", "Both are valid; pick your temperament.", [
    o("4-year BTech/BSc with internships", "software-it-ai", "mechanical-manufacturing"),
    o("Professional course like CA or law", "banking-finance", "law-judiciary"),
    o("Diploma then job", "skilled-trades", "mechanical-manufacturing"),
    o("Unsure, decide after entrance results", "science-research"),
  ]),
  q("mpc-further", "Do you see higher studies in your future?", "Masters, MBA or research.", [
    o("Yes, MS or M.Tech abroad/India", "science-research", "software-it-ai"),
    o("Yes, MBA later", "banking-finance", "business-entrepreneurship"),
    o("Maybe, depends on job", "software-it-ai", "mechanical-manufacturing"),
    o("No, I want to start working early", "skilled-trades", "retail-sales"),
  ]),
  q("mpc-work", "How do you like to work?", "Team size changes job satisfaction a lot.", [
    o("Alone on deep problems", "software-it-ai", "science-research"),
    o("Small project team", "software-it-ai", "mechanical-manufacturing"),
    o("Large organisation with structure", "government", "railways-metro", "electrical-power"),
    o("Leading a team", "business-entrepreneurship", "civil-engineering"),
  ]),
  q("mpc-place", "Where do you want to work?", "City, plant, site or field.", [
    o("Tech office / remote", "software-it-ai"),
    o("Factory or plant", "mechanical-manufacturing", "electrical-power"),
    o("Construction site or infrastructure", "civil-engineering"),
    o("Research lab", "science-research"),
  ]),
  q("mpc-goal", "What matters most in your first job?", "Be honest about your priority.", [
    o("High salary", "software-it-ai", "banking-finance"),
    o("Job security", "government", "railways-metro", "police-defence"),
    o("Learning and growth", "software-it-ai", "science-research"),
    o("Impact on society", "medicine-healthcare", "civil-engineering", "education-teaching"),
  ]),
  q("mpc-effort", "How do you handle a long preparation period?", "JEE/NEET demand years of routine.", [
    o("I can stick to a daily routine", "science-research", "medicine-healthcare"),
    o("I need short milestones", "software-it-ai", "banking-finance"),
    o("I study best in bursts", "design-arts-architecture", "media-film"),
    o("I am still building the habit", "education-teaching"),
  ]),
];

/* ---------- Class 12: BiPC ---------- */
const C12_BIPC: QuizQuestion[] = [
  q("bipc-course", "Which course are you aiming for after 12th?", "BiPC opens more doors than only MBBS.", [
    o("MBBS / BDS", "medicine-healthcare"),
    o("BPharm / PharmD", "medicine-healthcare", "science-research"),
    o("BSc nursing / physiotherapy / allied health", "medicine-healthcare"),
    o("Biotechnology / microbiology / genetics", "science-research"),
    o("Agriculture / veterinary / forestry", "agriculture-rural"),
    o("Not sure yet", "medicine-healthcare", "science-research"),
  ]),
  q("bipc-neet", "How are you approaching NEET?", "Preparation style shapes the advice we give.", [
    o("Full focus on NEET this year", "medicine-healthcare"),
    o("NEET plus backup degree", "medicine-healthcare", "science-research"),
    o("Not writing NEET", "science-research", "agriculture-rural"),
    o("Undecided", "medicine-healthcare"),
  ]),
  q("bipc-subject", "Which subject do you enjoy most?", "Interest predicts how well you will survive the course.", [
    o("Biology", "medicine-healthcare", "agriculture-rural"),
    o("Chemistry", "science-research", "medicine-healthcare"),
    o("Physics", "science-research", "electrical-power"),
    o("English and communication", "journalism-communication", "education-teaching"),
  ]),
  q("bipc-place", "Where would you like to work?", "Hospital, lab, field or classroom.", [
    o("Hospital or clinic", "medicine-healthcare"),
    o("Research laboratory", "science-research"),
    o("Farm, forest or field", "agriculture-rural"),
    o("Pharmacy or industry", "medicine-healthcare", "science-research"),
  ]),
  q("bipc-people", "How do you feel about working closely with patients?", "Healthcare is as much people work as science.", [
    o("I would love it", "medicine-healthcare"),
    o("Fine, but not all day", "medicine-healthcare", "science-research"),
    o("I prefer lab work", "science-research"),
    o("I would rather work with animals or plants", "agriculture-rural"),
  ]),
  q("bipc-problem", "Which problem would you like to solve?", "Choose what you would read about for fun.", [
    o("Cure diseases", "medicine-healthcare", "science-research"),
    o("Improve crops and food", "agriculture-rural", "science-research"),
    o("Make medicines and vaccines", "medicine-healthcare", "science-research"),
    o("Help people recover and move", "medicine-healthcare", "sports-fitness"),
  ]),
  q("bipc-further", "Do you plan higher studies?", "MSc, MD, MPH or research.", [
    o("Yes, MD/MS after MBBS", "medicine-healthcare"),
    o("Yes, MSc or PhD", "science-research"),
    o("Maybe, after a few years of work", "medicine-healthcare", "education-teaching"),
    o("No, I want to start working", "medicine-healthcare", "hospitality-food"),
  ]),
  q("bipc-route", "If NEET does not work out this year, what next?", "A plan B reduces stress a lot.", [
    o("Take a drop year and retry", "medicine-healthcare"),
    o("Join BSc / BPharm and continue", "science-research", "medicine-healthcare"),
    o("Switch to allied health or nursing", "medicine-healthcare"),
    o("Explore agriculture or biotech", "agriculture-rural", "science-research"),
  ]),
  q("bipc-work", "How do you like to work?", "Healthcare teams are usually large.", [
    o("In a large hospital team", "medicine-healthcare"),
    o("In a small clinic", "medicine-healthcare"),
    o("Alone in a lab", "science-research"),
    o("In the field, outdoors", "agriculture-rural"),
  ]),
  q("bipc-goal", "What matters most to you?", "Your priority shapes which course suits you.", [
    o("Saving lives directly", "medicine-healthcare"),
    o("Stable government job", "government", "railways-metro"),
    o("Research and discovery", "science-research"),
    o("Respect in society", "medicine-healthcare", "education-teaching"),
  ]),
  q("bipc-stress", "How do you cope with long, high-pressure study?", "Medical study is a marathon.", [
    o("I pace myself and stay consistent", "medicine-healthcare"),
    o("I need breaks and support", "education-teaching", "science-research"),
    o("I work best under deadline pressure", "medicine-healthcare", "journalism-communication"),
    o("I am still learning to manage it", "education-teaching"),
  ]),
  q("bipc-alt", "Which non-medical science path also appeals?", "Backups are not failures.", [
    o("Biotechnology", "science-research"),
    o("Environmental science", "agriculture-rural", "science-research"),
    o("Food technology", "hospitality-food", "science-research"),
    o("Forensic science", "law-judiciary", "science-research"),
  ]),
];

/* ---------- Class 12: Commerce ---------- */
const C12_COM: QuizQuestion[] = [
  q("com-course", "Which course are you aiming for after 12th?", "Commerce is wider than CA alone.", [
    o("BCom / BBA / BMS", "business-entrepreneurship", "banking-finance"),
    o("CA / CS / CMA", "banking-finance"),
    o("Economics / statistics", "banking-finance", "science-research"),
    o("Law (CLAT)", "law-judiciary"),
    o("Hotel management / retail", "hospitality-food", "retail-sales"),
  ]),
  q("com-subject", "Which subject do you enjoy most?", "Accounting, economics or business studies.", [
    o("Accountancy", "banking-finance"),
    o("Economics", "banking-finance", "government"),
    o("Business studies", "business-entrepreneurship", "retail-sales"),
    o("Maths / statistics", "banking-finance", "science-research"),
  ]),
  q("com-work", "What kind of work excites you?", "Numbers, people or markets.", [
    o("Analysing numbers and reports", "banking-finance"),
    o("Selling and convincing people", "retail-sales", "business-entrepreneurship"),
    o("Running my own shop or brand", "business-entrepreneurship", "retail-sales"),
    o("Managing people and operations", "logistics-supply-chain", "business-entrepreneurship"),
  ]),
  q("com-maths", "How comfortable are you with maths?", "It decides between analytics and general management.", [
    o("Very comfortable", "banking-finance", "science-research"),
    o("Comfortable with practice", "banking-finance", "business-entrepreneurship"),
    o("I prefer theory and concepts", "law-judiciary", "education-teaching"),
    o("I avoid maths", "hospitality-food", "retail-sales"),
  ]),
  q("com-path", "Which path feels right?", "Professional exams need years of discipline.", [
    o("CA / CS / CMA articleship", "banking-finance"),
    o("BBA then MBA", "business-entrepreneurship", "banking-finance"),
    o("BCom plus government exams", "government", "banking-finance"),
    o("Start working early", "retail-sales", "hospitality-food"),
  ]),
  q("com-plan", "Do you see an MBA in your future?", "It changes which first job is worth taking.", [
    o("Yes, after 2–3 years of work", "business-entrepreneurship", "banking-finance"),
    o("Yes, right after graduation", "banking-finance"),
    o("Maybe", "business-entrepreneurship"),
    o("No, I prefer practical work", "retail-sales", "hospitality-food"),
  ]),
  q("com-govt", "Would you like a government job?", "Banking, SSC, railways and more.", [
    o("Yes, banking (IBPS/RBI)", "banking-finance", "government"),
    o("Yes, SSC / state PSC", "government"),
    o("No, private sector", "banking-finance", "business-entrepreneurship"),
    o("I want to run my own business", "business-entrepreneurship", "retail-sales"),
  ]),
  q("com-tech", "How do you feel about Excel, data and software?", "Modern finance runs on tools.", [
    o("I like data and dashboards", "banking-finance", "software-it-ai"),
    o("I can learn tools as needed", "banking-finance", "business-entrepreneurship"),
    o("I prefer people over screens", "retail-sales", "hospitality-food"),
    o("I want to code", "software-it-ai"),
  ]),
  q("com-risk", "How do you feel about risk?", "Business and markets reward calculated risk.", [
    o("I enjoy calculated risks", "business-entrepreneurship", "banking-finance"),
    o("I prefer stable salaries", "government", "banking-finance"),
    o("I like regulated, rule-based work", "law-judiciary", "government"),
    o("I want to create something of my own", "business-entrepreneurship"),
  ]),
  q("com-place", "Where would you like to work?", "Office, bank branch, store or field.", [
    o("Corporate office", "banking-finance", "business-entrepreneurship"),
    o("Bank branch", "banking-finance"),
    o("Store or sales floor", "retail-sales"),
    o("Hotel, travel or events", "hospitality-food"),
  ]),
  q("com-learn", "How do you learn best?", "Exams or practical exposure.", [
    o("Structured classes and notes", "banking-finance", "education-teaching"),
    o("Case studies and discussions", "business-entrepreneurship", "law-judiciary"),
    o("Internships and real work", "retail-sales", "hospitality-food"),
    o("Online courses at my pace", "software-it-ai", "banking-finance"),
  ]),
  q("com-goal", "What does success look like in 10 years?", "Pick the picture that motivates you.", [
    o("Senior manager in a company", "business-entrepreneurship", "banking-finance"),
    o("Chartered accountant with own practice", "banking-finance"),
    o("Government officer", "government"),
    o("Founder of my own business", "business-entrepreneurship", "retail-sales"),
  ]),
];

/* ---------- Class 12: Arts ---------- */
const C12_ARTS: QuizQuestion[] = [
  q("arts-course", "Which course are you aiming for after 12th?", "Arts opens law, media, design, civil services and more.", [
    o("BA in political science, history or sociology", "politics-public-life", "education-teaching"),
    o("Law (BA LLB / CLAT)", "law-judiciary"),
    o("Journalism / mass communication", "journalism-communication", "media-film"),
    o("Design / fine arts / architecture", "design-arts-architecture"),
    o("Psychology / social work", "medicine-healthcare", "education-teaching"),
    o("Hotel management / travel", "hospitality-food"),
  ]),
  q("arts-subject", "Which subject do you enjoy most?", "Pick what you read without being told.", [
    o("History and politics", "politics-public-life", "government"),
    o("Literature and languages", "journalism-communication", "education-teaching"),
    o("Psychology", "medicine-healthcare", "education-teaching"),
    o("Economics", "banking-finance", "government"),
  ]),
  q("arts-activity", "Which activity gives you energy?", "Your hobby often predicts your career.", [
    o("Debating and arguing a case", "law-judiciary", "politics-public-life"),
    o("Writing, filming, editing", "journalism-communication", "media-film"),
    o("Drawing, designing, making", "design-arts-architecture"),
    o("Teaching or explaining", "education-teaching"),
    o("Organising events and people", "hospitality-food", "business-entrepreneurship"),
  ]),
  q("arts-upsc", "Are civil services on your mind?", "UPSC/state PSC is a long commitment.", [
    o("Yes, UPSC is my goal", "government", "politics-public-life"),
    o("Yes, state PSC or SSC", "government"),
    o("Maybe later, after a degree", "law-judiciary", "education-teaching"),
    o("No, I prefer other paths", "media-film", "design-arts-architecture"),
  ]),
  q("arts-place", "Where would you like to work?", "Court, newsroom, studio, classroom or NGO.", [
    o("Courtroom or law firm", "law-judiciary"),
    o("Newsroom or content studio", "journalism-communication", "media-film"),
    o("Design studio or agency", "design-arts-architecture"),
    o("School, college or NGO", "education-teaching", "social-media-creator"),
  ]),
  q("arts-people", "How do you feel about working with people's problems?", "Law, psychology and social work are people-heavy.", [
    o("I want to help directly", "medicine-healthcare", "education-teaching"),
    o("I can, with boundaries", "law-judiciary", "social-media-creator"),
    o("I prefer ideas and research", "politics-public-life", "science-research"),
    o("I prefer creative work alone", "design-arts-architecture", "media-film"),
  ]),
  q("arts-further", "Do you plan higher studies?", "MA, LLM, MBA or civil service prep.", [
    o("Yes, MA / MPhil / PhD", "education-teaching", "science-research"),
    o("Yes, LLM or specialised law", "law-judiciary"),
    o("Yes, MBA or media diploma", "business-entrepreneurship", "media-film"),
    o("No, I want to work after graduation", "journalism-communication", "hospitality-food"),
  ]),
  q("arts-govt", "Would you like a government job?", "Teaching, civil services, railways, defence.", [
    o("Yes, teaching (TET/BEd route)", "education-teaching", "government"),
    o("Yes, civil services", "government", "politics-public-life"),
    o("No, private sector", "media-film", "design-arts-architecture"),
    o("I want freelance or own work", "social-media-creator", "design-arts-architecture"),
  ]),
  q("arts-work", "How do you like to work?", "Big institutions vs independent work.", [
    o("In a structured institution", "government", "law-judiciary"),
    o("In a creative team", "media-film", "design-arts-architecture"),
    o("Independently, freelance", "social-media-creator", "journalism-communication"),
    o("With children or students", "education-teaching"),
  ]),
  q("arts-risk", "How do you feel about an uncertain income?", "Creative careers fluctuate.", [
    o("I can handle it for creative freedom", "media-film", "design-arts-architecture", "social-media-creator"),
    o("I want a fixed salary", "government", "education-teaching"),
    o("I want a mix of both", "journalism-communication", "law-judiciary"),
    o("I have not thought about it", "hospitality-food"),
  ]),
  q("arts-goal", "What would make you proud in 10 years?", "Choose the achievement that feels personal.", [
    o("Winning a case or reforming a law", "law-judiciary", "politics-public-life"),
    o("A published book, film or show", "media-film", "journalism-communication"),
    o("A design brand of my own", "design-arts-architecture", "business-entrepreneurship"),
    o("Thousands of students taught", "education-teaching"),
  ]),
  q("arts-tech", "How do you feel about digital tools and AI?", "Media, law and design all use them now.", [
    o("I use them daily and enjoy it", "social-media-creator", "software-it-ai"),
    o("Willing to learn", "journalism-communication", "design-arts-architecture"),
    o("Prefer traditional methods", "law-judiciary", "education-teaching"),
    o("I want to build them", "software-it-ai"),
  ]),
];

/* ---------- Class 12: Vocational ---------- */
const C12_VOC: QuizQuestion[] = [
  q("voc-trade", "Which trade or skill area interests you most?", "Vocational paths lead to jobs fast.", [
    o("Electrical / electronics", "electrical-power", "skilled-trades"),
    o("Automobile / mechanical", "mechanical-manufacturing", "skilled-trades"),
    o("Computer and IT support", "software-it-ai"),
    o("Hospitality, food and travel", "hospitality-food"),
    o("Beauty, retail and sales", "retail-sales", "skilled-trades"),
    o("Healthcare technician", "medicine-healthcare"),
  ]),
  q("voc-route", "What do you want after 12th?", "Diploma, ITI, apprenticeship or degree.", [
    o("Diploma / polytechnic", "skilled-trades", "mechanical-manufacturing"),
    o("ITI with apprenticeship", "skilled-trades"),
    o("A degree (BBA/BCom/BA)", "business-entrepreneurship", "banking-finance"),
    o("Direct job or family business", "retail-sales", "business-entrepreneurship"),
  ]),
  q("voc-hands", "Do you prefer learning by doing?", "Most vocational work is hands-on.", [
    o("Yes, entirely hands-on", "skilled-trades", "mechanical-manufacturing"),
    o("Mostly practical with some theory", "electrical-power", "hospitality-food"),
    o("Half theory, half practice", "software-it-ai", "medicine-healthcare"),
    o("Mostly theory and planning", "government", "banking-finance"),
  ]),
  q("voc-place", "Where would you like to work?", "Workshop, site, office or customer-facing.", [
    o("Workshop or factory floor", "mechanical-manufacturing", "skilled-trades"),
    o("Construction or infrastructure site", "civil-engineering", "electrical-power"),
    o("Hotel, kitchen or travel desk", "hospitality-food"),
    o("Shop, showroom or call centre", "retail-sales"),
  ]),
  q("voc-own", "Would you like to run your own business one day?", "Many vocational careers lead to self-employment.", [
    o("Yes, my own workshop or shop", "business-entrepreneurship", "skilled-trades"),
    o("Yes, but after some years of experience", "retail-sales", "business-entrepreneurship"),
    o("No, I prefer a salaried job", "government", "mechanical-manufacturing"),
    o("Maybe, if I find the right partner", "hospitality-food"),
  ]),
  q("voc-govt", "Is a government job important to you?", "Railways, PSUs, defence and state services hire technicians.", [
    o("Yes, railways or PSU technician", "railways-metro", "government"),
    o("Yes, defence or police", "police-defence"),
    o("No, private industry", "mechanical-manufacturing", "electrical-power"),
    o("Open to both", "skilled-trades"),
  ]),
  q("voc-tech", "How do you feel about learning new technology?", "Machines and tools change fast.", [
    o("I pick up new tools quickly", "software-it-ai", "electrical-power"),
    o("I prefer proven, familiar methods", "skilled-trades"),
    o("I want to learn digital skills too", "software-it-ai", "retail-sales"),
    o("I would like to teach others", "education-teaching"),
  ]),
  q("voc-people", "How do you like dealing with customers?", "Service work is people work.", [
    o("I enjoy it", "hospitality-food", "retail-sales"),
    o("It is fine", "retail-sales", "transport-driving"),
    o("I prefer working on machines", "mechanical-manufacturing", "skilled-trades"),
    o("I prefer working alone", "logistics-supply-chain", "transport-driving"),
  ]),
  q("voc-stamina", "How do you feel about physical work?", "Many trades require standing, lifting and travel.", [
    o("I like active, physical work", "skilled-trades", "mechanical-manufacturing"),
    o("Fine in moderation", "electrical-power", "civil-engineering"),
    o("I prefer desk or counter work", "retail-sales", "software-it-ai"),
    o("I want driving or field work", "transport-driving", "logistics-supply-chain"),
  ]),
  q("voc-goal", "What matters most in your first job?", "Salary, security, learning or location.", [
    o("Good starting salary", "mechanical-manufacturing", "software-it-ai"),
    o("Job security", "government", "railways-metro"),
    o("Skill growth", "electrical-power", "skilled-trades"),
    o("Staying close to home", "retail-sales", "hospitality-food"),
  ]),
  q("voc-further", "Would you consider further study later?", "Diploma holders can do BTech (lateral).", [
    o("Yes, BTech lateral entry", "mechanical-manufacturing", "electrical-power"),
    o("Yes, certifications in my trade", "skilled-trades"),
    o("Maybe, if my employer supports it", "logistics-supply-chain"),
    o("No, work experience is enough", "retail-sales"),
  ]),
  q("voc-learn", "How do you learn a new skill fastest?", "Choose your real style.", [
    o("Watching an expert, then copying", "skilled-trades"),
    o("Trial and error on the job", "mechanical-manufacturing"),
    o("Structured training with certificates", "electrical-power", "medicine-healthcare"),
    o("Short videos and online courses", "software-it-ai", "hospitality-food"),
  ]),
];

/* ---------- BTech ---------- */
const BTECH: QuizQuestion[] = [
  q("bt-lang", "Which programming languages have you actually used?", "Select every one, even at basic level.", [
    o("Python", "software-it-ai", "science-research"),
    o("Java", "software-it-ai"),
    o("C / C++", "software-it-ai", "mechanical-manufacturing", "electrical-power"),
    o("JavaScript / TypeScript", "software-it-ai"),
    o("SQL", "banking-finance", "software-it-ai"),
    o("MATLAB / Simulink", "electrical-power", "mechanical-manufacturing"),
    o("R / data tools", "science-research", "banking-finance"),
    o("None yet", "mechanical-manufacturing", "civil-engineering"),
  ], true),
  q("bt-stack", "Which tools or frameworks have you touched in projects?", "Select all that apply.", [
    o("React / Node / web stack", "software-it-ai"),
    o("Spring / .NET / backend", "software-it-ai"),
    o("Android / Flutter", "software-it-ai"),
    o("TensorFlow / PyTorch / ML", "software-it-ai", "science-research"),
    o("AWS / Azure / GCP", "software-it-ai"),
    o("Docker / Kubernetes / Linux", "software-it-ai"),
    o("Excel / Power BI / Tableau", "banking-finance"),
    o("CAD / SolidWorks / ANSYS", "mechanical-manufacturing", "civil-engineering"),
    o("None yet", "mechanical-manufacturing", "civil-engineering", "electrical-power"),
  ], true),
  q("bt-domain", "Which domain would you like to work in?", "Pick the closest.", [
    o("Web / mobile development", "software-it-ai"),
    o("AI / machine learning / data", "software-it-ai", "science-research"),
    o("Cybersecurity / cloud / DevOps", "software-it-ai"),
    o("Embedded / VLSI / electronics", "electrical-power"),
    o("Robotics / manufacturing / automotive", "mechanical-manufacturing"),
    o("Construction / infrastructure", "civil-engineering"),
    o("Core electrical / power systems", "electrical-power"),
  ]),
  q("bt-role", "What should your first job be?", "Role matters more than company brand early on.", [
    o("Software developer", "software-it-ai"),
    o("Data analyst / scientist", "software-it-ai", "banking-finance"),
    o("Core engineer in my branch", "mechanical-manufacturing", "civil-engineering", "electrical-power"),
    o("Product / business analyst", "business-entrepreneurship", "banking-finance"),
    o("Government (GATE / PSU / SSC)", "government", "railways-metro"),
    o("Higher studies (MS / MBA)", "science-research", "business-entrepreneurship"),
  ]),
  q("bt-dsa", "How is your DSA and problem solving?", "Be honest — it decides interview readiness.", [
    o("Comfortable with medium problems", "software-it-ai"),
    o("Basic, still practising", "software-it-ai"),
    o("I prefer system/project work over DSA", "software-it-ai", "electrical-power"),
    o("I focus on core branch subjects", "mechanical-manufacturing", "civil-engineering"),
  ]),
  q("bt-intern", "What is your internship or project experience?", "Experience changes the jobs you can target.", [
    o("Completed an internship", "software-it-ai", "mechanical-manufacturing"),
    o("Only college projects", "software-it-ai", "civil-engineering"),
    o("Freelance or open-source work", "software-it-ai", "design-arts-architecture"),
    o("None yet", "mechanical-manufacturing", "electrical-power", "civil-engineering"),
  ]),
  q("bt-nextlang", "Which language or skill would you invest in next?", "Adding one strong skill beats five shallow ones.", [
    o("Advanced Python / data", "software-it-ai", "science-research"),
    o("Java / backend systems", "software-it-ai"),
    o("Cloud (AWS/Azure) certification", "software-it-ai"),
    o("Verilog / embedded C", "electrical-power"),
    o("CAD / simulation tools", "mechanical-manufacturing", "civil-engineering"),
    o("SQL / Power BI / finance tools", "banking-finance"),
  ]),
  q("bt-higher", "Are you planning higher studies?", "MS, M.Tech, MBA or none.", [
    o("MS abroad", "science-research", "software-it-ai"),
    o("M.Tech / GATE in India", "mechanical-manufacturing", "electrical-power", "civil-engineering"),
    o("MBA after work experience", "business-entrepreneurship", "banking-finance"),
    o("No, I want a job first", "software-it-ai"),
  ]),
  q("bt-employer", "Which employer type suits you?", "Startup speed vs corporate structure.", [
    o("Startup", "software-it-ai", "business-entrepreneurship"),
    o("Product company (MNC)", "software-it-ai"),
    o("Service company", "software-it-ai", "logistics-supply-chain"),
    o("PSU / government", "government", "railways-metro"),
    o("Core industry / manufacturing", "mechanical-manufacturing", "electrical-power", "civil-engineering"),
  ]),
  q("bt-place", "Where do you want to work?", "Metro, hometown, abroad or remote.", [
    o("Metro city", "software-it-ai", "banking-finance"),
    o("Close to home", "government", "retail-sales"),
    o("Abroad", "software-it-ai", "science-research"),
    o("Remote / hybrid", "software-it-ai", "design-arts-architecture"),
  ]),
  q("bt-team", "How do you like to work?", "Team structure affects growth.", [
    o("Small agile team", "software-it-ai"),
    o("Large structured organisation", "government", "banking-finance"),
    o("Independent contributor", "software-it-ai", "science-research"),
    o("Leading a small team", "business-entrepreneurship"),
  ]),
  q("bt-goal", "What matters most in your first offer?", "Salary, learning, brand or stability.", [
    o("High salary", "software-it-ai", "banking-finance"),
    o("Learning and mentorship", "software-it-ai", "science-research"),
    o("Brand name on the resume", "banking-finance", "business-entrepreneurship"),
    o("Job security", "government", "railways-metro"),
  ]),
];

/* ---------- Graduate ---------- */
const GRAD: QuizQuestion[] = [
  q("gr-lang", "Which programming or technical skills do you actually have?", "Select every skill you could use on day one.", [
    o("Python", "software-it-ai", "science-research"),
    o("Java / C# / C++", "software-it-ai"),
    o("JavaScript / web development", "software-it-ai"),
    o("SQL / databases", "banking-finance", "software-it-ai"),
    o("Excel / Power BI / Tableau", "banking-finance"),
    o("Cloud (AWS/Azure/GCP)", "software-it-ai"),
    o("Machine learning", "software-it-ai", "science-research"),
    o("Digital marketing / SEO", "media-film", "business-entrepreneurship"),
    o("Accounting / Tally / GST", "banking-finance"),
    o("None yet", "government", "retail-sales"),
  ], true),
  q("gr-nextskill", "Which skill would you learn next to get hired faster?", "Pick one you can finish in 3–6 months.", [
    o("Full-stack web development", "software-it-ai"),
    o("Data analytics (SQL + Power BI)", "software-it-ai", "banking-finance"),
    o("Cloud or cybersecurity certification", "software-it-ai"),
    o("Digital marketing", "media-film", "business-entrepreneurship"),
    o("Finance / banking certification", "banking-finance"),
    o("Government exam preparation", "government", "railways-metro"),
  ]),
  q("gr-status", "What is your current situation?", "It shapes how we prioritise your plan.", [
    o("Final year, placements ongoing", "software-it-ai"),
    o("Graduated, job hunting", "software-it-ai", "banking-finance"),
    o("Working, want to switch", "software-it-ai", "business-entrepreneurship"),
    o("Preparing for government exams", "government", "police-defence"),
  ]),
  q("gr-role", "Which role are you targeting?", "Be specific — it changes the skills to build.", [
    o("Software developer", "software-it-ai"),
    o("Data analyst / scientist", "software-it-ai", "banking-finance"),
    o("Business / finance analyst", "banking-finance", "business-entrepreneurship"),
    o("Marketing / content", "media-film", "journalism-communication"),
    o("Government officer", "government", "railways-metro"),
    o("Core engineering role", "mechanical-manufacturing", "civil-engineering", "electrical-power"),
  ]),
  q("gr-exp", "What experience do you already have?", "Internships, projects, freelance, none.", [
    o("Internship in a company", "software-it-ai", "banking-finance"),
    o("Freelance or client work", "design-arts-architecture", "software-it-ai"),
    o("Only academic projects", "software-it-ai", "science-research"),
    o("None yet", "government", "retail-sales"),
  ]),
  q("gr-aptitude", "How prepared are you for aptitude and interviews?", "Most fresher jobs test this first.", [
    o("Confident with aptitude tests", "software-it-ai", "banking-finance"),
    o("Basic, need practice", "banking-finance", "retail-sales"),
    o("Strong communication, weak aptitude", "media-film", "business-entrepreneurship"),
    o("Strong aptitude, weak communication", "software-it-ai", "science-research"),
  ]),
  q("gr-higher", "Are you considering higher studies?", "Masters or MBA.", [
    o("MS abroad", "science-research", "software-it-ai"),
    o("M.Tech / ME in India", "mechanical-manufacturing", "electrical-power"),
    o("MBA", "business-entrepreneurship", "banking-finance"),
    o("No, I want a job now", "software-it-ai"),
  ]),
  q("gr-govt", "Is a government job part of your plan?", "SSC, banking, railways, state PSC, defence.", [
    o("Yes, my main focus", "government", "railways-metro"),
    o("Yes, alongside private applications", "banking-finance", "government"),
    o("No, private sector only", "software-it-ai", "business-entrepreneurship"),
    o("Open to both", "banking-finance"),
  ]),
  q("gr-place", "Where do you want to work?", "City, hometown, abroad or remote.", [
    o("Metro city", "software-it-ai", "banking-finance"),
    o("Close to home", "government", "education-teaching"),
    o("Abroad", "software-it-ai", "science-research"),
    o("Remote / freelance", "software-it-ai", "design-arts-architecture"),
  ]),
  q("gr-employer", "Which employer type suits you?", "Startup, MNC, PSU or own business.", [
    o("Startup", "software-it-ai", "business-entrepreneurship"),
    o("MNC", "software-it-ai", "banking-finance"),
    o("PSU / government", "government", "railways-metro"),
    o("Own business", "business-entrepreneurship", "retail-sales"),
  ]),
  q("gr-domain", "Which industry interests you most?", "Pick the field you would enjoy for 5 years.", [
    o("IT and software", "software-it-ai"),
    o("Banking and finance", "banking-finance"),
    o("Healthcare", "medicine-healthcare"),
    o("Manufacturing and core", "mechanical-manufacturing", "civil-engineering"),
    o("Media, design and marketing", "media-film", "design-arts-architecture"),
    o("Government and public service", "government", "politics-public-life"),
  ]),
  q("gr-goal", "What does a good first job mean to you?", "Salary, learning, stability or purpose.", [
    o("High salary", "software-it-ai", "banking-finance"),
    o("Learning and growth", "software-it-ai", "science-research"),
    o("Stability", "government", "railways-metro"),
    o("Work that helps people", "medicine-healthcare", "education-teaching"),
  ]),
];

export const QUIZ_SETS: Record<string, QuizQuestion[]> = {
  class10: C10,
  class12: C10,
  general: C10,
  mpc: C12_MPC,
  bipc: C12_BIPC,
  commerce: C12_COM,
  arts: C12_ARTS,
  vocational: C12_VOC,
  cse: BTECH,
  ece: BTECH,
  mech: BTECH,
  civil: BTECH,
  btech: BTECH,
  graduate: GRAD,
};

const SETS: Record<string, string[]> = {
  class10: ["science-research", "software-it-ai", "medicine-healthcare", "banking-finance", "design-arts-architecture", "government", "law-judiciary", "mechanical-manufacturing", "education-teaching", "media-film"],
  general: ["software-it-ai", "medicine-healthcare", "banking-finance", "mechanical-manufacturing", "design-arts-architecture", "law-judiciary", "education-teaching", "government", "science-research", "business-entrepreneurship", "media-film", "hospitality-food"],
  mpc: ["software-it-ai", "electrical-power", "mechanical-manufacturing", "civil-engineering", "science-research"],
  bipc: ["medicine-healthcare", "science-research", "agriculture-rural"],
  commerce: ["banking-finance", "business-entrepreneurship", "retail-sales"],
  arts: ["law-judiciary", "design-arts-architecture", "journalism-communication", "education-teaching", "politics-public-life"],
  vocational: ["skilled-trades", "mechanical-manufacturing", "hospitality-food", "retail-sales", "software-it-ai"],
  class12: ["science-research", "software-it-ai", "banking-finance", "business-entrepreneurship", "medicine-healthcare", "law-judiciary", "design-arts-architecture", "journalism-communication"],
  cse: ["software-it-ai", "science-research"],
  ece: ["electrical-power", "software-it-ai"],
  mech: ["mechanical-manufacturing", "electrical-power"],
  civil: ["civil-engineering"],
  graduate: ["software-it-ai", "banking-finance", "business-entrepreneurship", "medicine-healthcare", "education-teaching", "government", "design-arts-architecture", "law-judiciary"],
};

export function quizKey(a: DiscoverAnswers): string {
  if (a.level.startsWith("btech")) {
    const b = `${a.branch} ${a.branchCustom}`.toLowerCase();
    if (b.includes("computer") || b.includes("information technology") || b.includes("data") || b.includes("artificial")) return "cse";
    if (b.includes("electronics") || b.includes("electrical")) return "ece";
    if (b.includes("mechanical") || b.includes("chemical")) return "mech";
    if (b.includes("civil")) return "civil";
    return "cse";
  }
  if (a.level === "graduate") {
    const qq = `${a.qualification} ${a.qualCustom} ${a.specialization}`.toLowerCase();
    if (qq.includes("bcom") || qq.includes("bba") || qq.includes("mba") || qq.includes("commerce") || qq.includes("finance")) return "commerce";
    if (qq.includes("ba") || qq.includes("arts") || qq.includes("law")) return "arts";
    if (qq.includes("bsc") || qq.includes("bpharm") || qq.includes("mbbs") || qq.includes("science")) return "bipc";
    return "graduate";
  }
  if (a.level === "bsc") return "bipc";
  if (a.level === "bcom") return "commerce";
  if (a.level === "ba") return "arts";
  if (a.level === "diploma") return "vocational";
  if (a.level === "class12") {
    if (a.course === "MPC") return "mpc";
    if (a.course === "BiPC") return "bipc";
    if (a.course === "Commerce") return "commerce";
    if (a.course === "Arts / Humanities") return "arts";
    if (a.course) return "vocational";
    return "class12";
  }
  return a.level ? "class10" : "general";
}

function occupationQuestions(a: DiscoverAnswers, count: number): InterestQuestion[] {
  const key = quizKey(a);
  const sectors = SETS[key] ?? SETS.class10;
  const bySector = sectors.map((id) =>
    OCCUPATIONS.filter((oc) => oc.sector === id).sort(
      (x, y) =>
        (y.coverage === "Detailed profile" ? 1 : 0) - (x.coverage === "Detailed profile" ? 1 : 0) ||
        x.serial.localeCompare(y.serial),
    ),
  );
  const picked: Occupation[] = [];
  const seen = new Set<string>();
  let round = 0;
  while (picked.length < count && round < 40) {
    for (const list of bySector) {
      const oc = list[round];
      if (oc && !seen.has(oc.serial)) {
        seen.add(oc.serial);
        picked.push(oc);
        if (picked.length >= count) break;
      }
    }
    round += 1;
  }
  return picked.map((oc) => ({
    serial: oc.serial,
    title: oc.title,
    summary: oc.summary,
    sector: oc.sector,
    sectorName: oc.sectorName,
  }));
}

export function questionsFor(a: DiscoverAnswers): QuizItem[] {
  const curated = QUIZ_SETS[quizKey(a)] ?? C10;
  const occupations = occupationQuestions(a, 25 - curated.length);
  return [
    ...curated.map((qq) => ({ kind: "q" as const, id: qq.id, q: qq })),
    ...occupations.map((oc) => ({ kind: "o" as const, id: oc.serial, o: oc })),
  ];
}

export function sectorPicks(a: DiscoverAnswers): Record<string, string[]> {
  const curated = QUIZ_SETS[quizKey(a)] ?? C10;
  const out: Record<string, string[]> = {};
  for (const qq of curated) {
    const pick = a.picks?.[qq.id];
    if (pick === undefined) continue;
    const chosen = Array.isArray(pick) ? pick : [pick];
    for (const idx of chosen) {
      const opt = qq.options[idx];
      if (!opt) continue;
      for (const s of opt.sectors) {
        out[s] = out[s] ?? [];
        if (!out[s].includes(opt.label)) out[s].push(opt.label);
      }
    }
  }
  return out;
}

export function sectorScores(a: DiscoverAnswers): Record<string, number> {
  const curated = QUIZ_SETS[quizKey(a)] ?? C10;
  const out: Record<string, number> = {};
  for (const qq of curated) {
    const pick = a.picks?.[qq.id];
    if (pick === undefined) continue;
    const chosen = Array.isArray(pick) ? pick : [pick];
    for (const idx of chosen) {
      const opt = qq.options[idx];
      if (!opt) continue;
      for (const s of opt.sectors) out[s] = (out[s] ?? 0) + (qq.multi ? 1.5 : 2);
    }
  }
  return out;
}
