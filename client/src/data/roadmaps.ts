import { links, type LinkKey } from "./sources";
import type { Link } from "./types";

export interface RoadmapStep {
  phase: string;
  title: string;
  detail: string;
  branches?: string[];
}

export interface Roadmap {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  careers: string[];
  steps: RoadmapStep[];
  links: Link[];
}

export const ROADMAPS: Roadmap[] = [
  {
    id: "civil-engineering",
    title: "Civil Engineering",
    subtitle: "From Class 10 to a site, design office or consultancy.",
    duration: "4–6 years after Class 12",
    careers: ["Civil Engineer", "Site Engineer", "Structural Engineer", "Quantity Surveyor"],
    steps: [
      { phase: "Class 10", title: "Choose the science stream", detail: "Take Physics, Chemistry and Mathematics if available. Keep your maths strong; engineering entrance tests reward it." },
      { phase: "Class 11–12", title: "Prepare for entrance", detail: "Study PCM for JEE Main/Advanced or your state CET. Build a backup plan with diploma admission." },
      { phase: "After Class 12", title: "Degree or diploma", detail: "B.E./B.Tech Civil (4 years) or a 3-year diploma with lateral entry. A diploma is a faster route to site work.", branches: ["B.E./B.Tech (4 years)", "Diploma + lateral entry (3+3 years)"] },
      { phase: "During study", title: "Build practical proof", detail: "Do one design internship and one site internship. Learn AutoCAD and one analysis tool. Join a bridge/road/concrete project team." },
      { phase: "First job", title: "Enter as a graduate trainee", detail: "Private contractors and consultancies hire through campus and referrals. Government routes include SSC JE, State PSC Assistant Engineer and GATE for PSUs." },
      { phase: "Specialise", title: "Choose structural, geotechnical, transport or water", detail: "An M.Tech or focused project experience opens specialist design roles. Site engineers can move into project management." },
      { phase: "Grow", title: "Employment or consultancy", detail: "Progress to project manager or principal engineer, or build a consultancy/contracting business after sufficient experience and licences." },
    ],
    links: links("ssc", "ncs", "nco"),
  },
  {
    id: "railway-jobs",
    title: "Railway Jobs",
    subtitle: "Technical, operational and administrative routes into Indian Railways.",
    duration: "1–4 years of preparation",
    careers: ["Assistant Loco Pilot", "Railway Technician", "Railway Junior Engineer", "Station Master", "RPF Constable"],
    steps: [
      { phase: "Understand", title: "Choose a post family", detail: "Railway posts fall into technical (ALP, technician, JE), non-technical (NTPC: station master, clerk, goods guard), and security (RPF). Each has its own exam." },
      { phase: "Eligibility", title: "Match your qualification", detail: "ALP and NTPC need Class 12; technician needs ITI; JE needs diploma/degree. Check the exact notification — age and medical standards are strict." },
      { phase: "Prepare", title: "Study the notified syllabus", detail: "CBT 1 and CBT 2 cover maths, general intelligence, general awareness and trade/technical basics. ALP adds the CBAT aptitude test." },
      { phase: "Apply", title: "Use only official portals", detail: "Apply through RRB Apply (rrbapply.gov.in) or the Railway Recruitment Cell. Never pay an agent." },
      { phase: "Clear stages", title: "CBT → trade/aptitude → medical", detail: "Document verification and the railway medical examination are hard gates. Protect your vision, hearing and fitness." },
      { phase: "Train", title: "Complete induction", detail: "Training at a zonal institute or training centre. ALP candidates learn locomotive systems and operating rules." },
      { phase: "Progress", title: "Departmental exams", detail: "Promotions to SSE, Loco Pilot or inspector come through departmental exams, vacancies and seniority." },
    ],
    links: links("rrb", "indianRailways", "rpf"),
  },
  {
    id: "doctor",
    title: "Doctor",
    subtitle: "The regulated pathway from Class 12 to clinical practice.",
    duration: "5.5 years + specialisation",
    careers: ["General Physician", "Surgeon", "Paediatrician", "Cardiologist"],
    steps: [
      { phase: "Class 10", title: "Build the science base", detail: "Take Biology, Chemistry and Physics. NEET rewards NCERT-level understanding, not rote memorisation." },
      { phase: "Class 11–12", title: "Prepare for NEET UG", detail: "Complete NCERT thoroughly, practise MCQs and take timed mocks. Keep a backup plan (allied health, nursing, pharmacy, biotechnology)." },
      { phase: "After Class 12", title: "Clear NEET UG and join MBBS", detail: "MBBS is 5.5 years including a compulsory rotating internship. Admission is through NEET counselling." },
      { phase: "During MBBS", title: "Learn clinically", detail: "Rotate through medicine, surgery, paediatrics, obstetrics and community medicine. Take histories, observe procedures and keep a reflective log." },
      { phase: "Register", title: "NMC/State Medical Council registration", detail: "Registration is mandatory to practise. Keep it current." },
      { phase: "Specialise", title: "NEET PG or practice", detail: "MD/MS/MCh/Diploma routes lead to specialist practice. General practice is possible after MBBS, but specialist careers need PG." },
      { phase: "Grow", title: "Consultant, academic or health leader", detail: "Hospital leadership, research, teaching and private practice are possible after experience." },
    ],
    links: links("neet", "nmc"),
  },
  {
    id: "bus-driver",
    title: "Bus Driver",
    subtitle: "Licence, training and recruitment into passenger transport.",
    duration: "6–18 months",
    careers: ["State Road Transport Corporation Bus Driver", "Heavy Vehicle Driver", "Private Bus Driver", "Fleet Manager"],
    steps: [
      { phase: "Eligibility", title: "Age and education", detail: "Class 10 is typical. A light motor vehicle licence is possible at 18; a transport vehicle licence requires a higher age (check your state's current rule)." },
      { phase: "Learn", title: "Learner's licence and training", detail: "Get a learner's licence, complete supervised driving, then pass the RTO driving test. Join a recognised heavy-vehicle driving school." },
      { phase: "Licence", title: "Heavy vehicle licence and badge", detail: "Obtain the HMV/HTV licence and the transport badge. Medical fitness and a clean record matter." },
      { phase: "Experience", title: "Drive light commercial or school routes", detail: "Build accident-free experience and route familiarity." },
      { phase: "Apply", title: "SRTC or private operator recruitment", detail: "State transport corporations advertise driver posts with written/trade and driving tests. Private operators hire through depots and referrals." },
      { phase: "Progress", title: "Senior driver, instructor or depot role", detail: "A clean safety record and licence upgrades open supervisory, training and fleet roles." },
    ],
    links: links("ncs"),
  },
  {
    id: "ai-prompt",
    title: "AI Prompt Engineering",
    subtitle: "A portfolio-first route into emerging AI work.",
    duration: "3–12 months of focused practice",
    careers: ["Prompt Engineer", "AI Workflow Designer", "AI Automation Specialist", "LLM Evaluator"],
    steps: [
      { phase: "Fundamentals", title: "Understand how models work", detail: "Learn tokens, context windows, sampling, tools, hallucinations and evaluation. You do not need a maths degree, but you must understand limits." },
      { phase: "Prompt design", title: "Practise structured prompting", detail: "Write instructions with role, context, constraints, examples and output format. Test variations and record what changes." },
      { phase: "Workflows", title: "Connect models to tools", detail: "Learn one automation platform (n8n, Make, Zapier) and basic API calls. Build a workflow that saves real time." },
      { phase: "Portfolio", title: "Publish 5–10 case studies", detail: "For each: task, prompt, output, measurement and lesson. Show before/after results honestly." },
      { phase: "Enter", title: "Freelance, junior role or internal transfer", detail: "Start with small paid pilots. Many prompt engineers move from support, writing, research or software roles." },
      { phase: "Specialise", title: "Choose a domain", detail: "Legal, medical, education, e-commerce or finance domain knowledge makes prompts more valuable than generic prompt tricks." },
    ],
    links: links("ncs"),
  },
  {
    id: "business",
    title: "Start a Business",
    subtitle: "Validate demand, start small, and scale only what works.",
    duration: "3–12 months to launch",
    careers: ["Business Development Executive", "Retail Store Manager", "Restaurant Manager"],
    steps: [
      { phase: "Problem", title: "Find a real customer problem", detail: "Talk to at least 20 potential customers. Write down what they already spend money or time on." },
      { phase: "Validate", title: "Test demand before investing", detail: "Sell a small batch, run a pilot or take pre-orders. If nobody pays, change the offer — not the logo." },
      { phase: "Model", title: "Work out unit economics", detail: "Price, direct cost, overheads, break-even and cash cycle. Keep a spreadsheet and update it weekly." },
      { phase: "Comply", title: "Register and licence", detail: "Choose proprietorship, partnership, LLP or company. Get GST, Udyam and sector licences (FSSAI, drug, clinical establishment, etc.) as applicable." },
      { phase: "Start small", title: "Launch a minimum viable version", detail: "One product, one location or one service line. Measure customers, repeat rate and cash." },
      { phase: "Scale", title: "Expand only proven parts", detail: "Add capacity, staff or locations after unit economics work. Consider Startup India, MSME schemes and incubators." },
    ],
    links: links("startupIndia", "udyam", "msme", "mca", "gst"),
  },
];

export const ROADMAP_BY_ID: Record<string, Roadmap> = Object.fromEntries(
  ROADMAPS.map((r) => [r.id, r])
);
