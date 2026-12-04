import type { Link } from "./types";

const G = "Official government source" as const;
const E = "Official employer source" as const;
const T = "Verified training provider" as const;

export const LINKS = {
  upsc: { label: "UPSC — Union Public Service Commission", url: "https://upsc.gov.in/", source: G },
  ssc: { label: "SSC — Staff Selection Commission", url: "https://ssc.gov.in/", source: G },
  ncs: { label: "National Career Service", url: "https://www.ncs.gov.in/", source: G },
  nco: { label: "NCO-2015 occupation classification", url: "https://dge.gov.in/nco-2015", source: G },
  nqr: { label: "National Qualification Register", url: "https://nqr.gov.in/", source: G },
  nsdc: { label: "NSDC — National Skill Development Corporation", url: "https://nsdcindia.org/", source: G },
  skillIndia: { label: "Skill India Digital Hub", url: "https://www.skillindiadigital.gov.in/", source: G },
  apprenticeship: { label: "Apprenticeship India", url: "https://www.apprenticeshipindia.gov.in/", source: G },
  eshram: { label: "e-Shram", url: "https://eshram.gov.in/", source: G },
  employmentNews: { label: "Employment News", url: "https://www.employmentnews.gov.in/", source: G },
  indianRailways: { label: "Indian Railways", url: "https://indianrailways.gov.in/", source: G },
  rrb: { label: "Railway Recruitment Boards — RRB Apply", url: "https://www.rrbapply.gov.in/", source: G },
  rpf: { label: "Railway Protection Force", url: "https://rpf.indianrailways.gov.in/", source: G },
  ibps: { label: "IBPS — Institute of Banking Personnel Selection", url: "https://www.ibps.in/", source: G },
  sbi: { label: "SBI Careers", url: "https://sbi.co.in/web/careers", source: E },
  rbi: { label: "Reserve Bank of India", url: "https://www.rbi.org.in/", source: G },
  drdo: { label: "DRDO Careers", url: "https://drdo.gov.in/drdo/careers", source: G },
  isro: { label: "ISRO Careers", url: "https://www.isro.gov.in/Careers.html", source: G },
  csir: { label: "CSIR Careers", url: "https://www.csir.res.in/careers", source: G },
  aicte: { label: "AICTE", url: "https://www.aicte-india.org/", source: G },
  ugc: { label: "UGC", url: "https://www.ugc.gov.in/", source: G },
  cbse: { label: "CBSE Academic", url: "https://cbseacademic.nic.in/", source: G },
  neet: { label: "NEET — National Testing Agency", url: "https://neet.nta.nic.in/", source: G },
  nmc: { label: "National Medical Commission", url: "https://www.nmc.org.in/", source: G },
  inc: { label: "Indian Nursing Council", url: "https://www.indiannursingcouncil.org/", source: G },
  pci: { label: "Pharmacy Council of India", url: "https://www.pci.nic.in/", source: G },
  bci: { label: "Bar Council of India", url: "https://www.barcouncilofindia.org/", source: G },
  ncte: { label: "NCTE — National Council for Teacher Education", url: "https://ncte.gov.in/", source: G },
  icai: { label: "ICAI — Institute of Chartered Accountants of India", url: "https://www.icai.org/", source: G },
  dgca: { label: "DGCA — Directorate General of Civil Aviation", url: "https://www.dgca.gov.in/", source: G },
  dgShipping: { label: "Directorate General of Shipping", url: "https://dgshipping.gov.in/", source: G },
  dot: { label: "Department of Telecommunications", url: "https://dot.gov.in/", source: G },
  mines: { label: "Ministry of Mines", url: "https://mines.gov.in/", source: G },
  coal: { label: "Ministry of Coal", url: "https://coal.gov.in/", source: G },
  textiles: { label: "Ministry of Textiles", url: "https://texmin.nic.in/", source: G },
  asi: { label: "Archaeological Survey of India", url: "https://asi.nic.in/", source: G },
  culture: { label: "Ministry of Culture", url: "https://www.indiaculture.gov.in/", source: G },
  sai: { label: "Sports Authority of India", url: "https://sportsauthorityofindia.nic.in/", source: G },
  mesc: { label: "Media and Entertainment Skills Council", url: "https://www.mescindia.org/", source: G },
  mescQP: { label: "MESC Qualification Packs", url: "https://mescindia.org/qualification-packs", source: G },
  sangeetNatak: { label: "Sangeet Natak Akademi", url: "https://sangeetnatak.gov.in/", source: G },
  prasarBharati: { label: "Prasar Bharati / AIR music audition", url: "https://prasarbharati.gov.in/en/music-audition/", source: G },
  startupIndia: { label: "Startup India", url: "https://www.startupindia.gov.in/", source: G },
  udyam: { label: "Udyam Registration", url: "https://udyamregistration.gov.in/", source: G },
  msme: { label: "Ministry of MSME", url: "https://msme.gov.in/", source: G },
  mca: { label: "Ministry of Corporate Affairs", url: "https://www.mca.gov.in/", source: G },
  gst: { label: "GST Portal", url: "https://www.gst.gov.in/", source: G },
  nbt: { label: "National Book Trust (translation resources)", url: "https://www.nbtindia.gov.in/", source: G },
} satisfies Record<string, Link>;

export type LinkKey = keyof typeof LINKS;

export function links(...keys: LinkKey[]): Link[] {
  return keys.map((k) => LINKS[k]);
}

export const BUSINESS_SCHEMES: Link[] = [
  LINKS.startupIndia,
  LINKS.udyam,
  LINKS.msme,
  LINKS.mca,
  LINKS.gst,
];
