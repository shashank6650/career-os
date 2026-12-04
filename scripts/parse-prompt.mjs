import fs from "node:fs";

const raw = fs.readFileSync("/home/ubuntu/upload/pasted_content.txt", "utf8");
const lines = raw.split(/\r?\n/);

const SECTION_TO_SECTOR = {
  A: "civil-engineering",
  B: "electrical-power",
  C: "mechanical-manufacturing",
  D: "railways-metro",
  E: "government",
  F: "police-defence",
  G: "transport-driving",
  H: "medicine-healthcare",
  I: "software-it-ai",
  J: "social-media-creator",
  K: "logistics-supply-chain",
  L: "retail-sales",
  M: "agriculture-rural",
  N: "hospitality-food",
  O: "other-specialised",
  P: "music-dance",
};

const records = [];
let currentSection = null;
let currentSectionTitle = null;
let inBusiness = false;
let businessGroup = null;
const businesses = [];

for (const line of lines) {
  const t = line.trim();
  if (/^Traditional$/.test(t)) businessGroup = "Traditional";
  if (/^Technology and digital$/.test(t)) businessGroup = "Technology and digital";
  if (/^Media and creative$/.test(t)) businessGroup = "Media and creative";
  if (/^Professional and service$/.test(t)) businessGroup = "Professional and service";
  if (/^New-age and other$/.test(t)) businessGroup = "New-age and other";
  if (/^Music and dance businesses/i.test(t)) businessGroup = "Music and dance";

  const sec = t.match(/^---\s*([A-P])\.\s*(.+?)\s*---$/);
  if (sec) {
    currentSection = sec[1];
    currentSectionTitle = sec[2];
    inBusiness = false;
    continue;
  }
  if (/START A BUSINESS/i.test(t)) { inBusiness = true; continue; }
  if (/^PART 5\./.test(t)) { inBusiness = true; }
  if (/^PART 6\./.test(t)) { inBusiness = false; }

  const bm = t.match(/^(B\d{3})\.\s+(.+)$/);
  if (bm) {
    businesses.push({ id: bm[1], title: bm[2].trim(), group: businessGroup });
    continue;
  }

  const m = t.match(/^(\d{3,4})\.\s+(.+)$/);
  if (m) {
    const num = parseInt(m[1], 10);
    records.push({
      serial: m[1],
      title: m[2].trim(),
      section: currentSection,
      sectionTitle: currentSectionTitle,
      sector: SECTION_TO_SECTOR[currentSection] ?? "other-specialised",
    });
  }
}

// de-duplicate serials
const seen = new Map();
const dupes = [];
for (const r of records) {
  if (seen.has(r.serial)) { dupes.push(r); continue; }
  seen.set(r.serial, r);
}

const out = {
  occupations: [...seen.values()],
  businesses,
  duplicateSerials: dupes,
  sections: Object.fromEntries(
    Object.entries(SECTION_TO_SECTOR).map(([k, v]) => [k, v])
  ),
};

fs.writeFileSync("/home/ubuntu/marg/scripts/parsed.json", JSON.stringify(out, null, 2));

const counts = {};
for (const r of out.occupations) counts[r.sector] = (counts[r.sector] || 0) + 1;
console.log("occupations:", out.occupations.length);
console.log("businesses:", businesses.length);
console.log("dupes:", dupes.length, dupes.map(d => d.serial + " " + d.title));
console.log(counts);
console.log("first:", out.occupations.slice(0, 3));
console.log("last:", out.occupations.slice(-3));
console.log("business first/last:", businesses[0], businesses[businesses.length-1]);
