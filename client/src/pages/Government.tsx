import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Landmark, Info, ExternalLink, Building2, MapPin } from "lucide-react";
import { OccupationCard } from "@/components/Cards";
import { OCCUPATIONS, OCCUPATION_BY_SERIAL } from "@/data/catalog";
import { SourceBadge } from "@/components/Badges";
import { OFFICIAL_PORTALS } from "@/data/jobs";

const GROUPS = [
  { id: "central", label: "Central Government", range: [125, 143], note: "Central ministries, departments, secretariat and allied posts." },
  { id: "gazetted", label: "Gazetted posts", range: [144, 155], note: "Gazetted status varies by service, cadre and post. It is shown as a group heading only, not stamped on every record." },
  { id: "non-gazetted", label: "Non-Gazetted posts", range: [156, 172], note: "Non-gazetted classification must be verified from the recruitment rules for the specific post." },
  { id: "state", label: "State Government", range: [173, 188], note: "State PSCs, departments, police, judiciary and local services." },
];

const LOCAL_PATHWAYS = [
  "Municipal Corporation and Municipality recruitment",
  "Gram Panchayat and district administration posts",
  "Urban Development and Public Works Department",
  "Water Supply, Sanitation and Public Health departments",
  "Local Tax Department",
  "Fire and Emergency Services",
];

const PSU_PATHWAYS = [
  "Public Sector Undertakings (PSUs) and their career pages",
  "Government banks and insurance companies",
  "Infrastructure and energy companies",
  "Mining and government-owned utilities",
  "Government research institutions",
  "Government-owned transport and utility organisations",
  "Contractual, temporary, outsourced, permanent, apprenticeship and deputation routes",
];

export default function Government() {
  const [group, setGroup] = useState("central");

  const list = useMemo(() => {
    const g = GROUPS.find((x) => x.id === group);
    if (!g) return [];
    return OCCUPATIONS.filter((o) => {
      const n = parseInt(o.serial, 10);
      return n >= g.range[0] && n <= g.range[1];
    }).sort((a, b) => a.serial.localeCompare(b.serial));
  }, [group]);

  const active = GROUPS.find((g) => g.id === group);

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/70 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Government careers</p>
          <h1 className="mt-1 font-display text-4xl font-semibold">Public service, clearly mapped</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Central, state, local and public-sector employment. Gazetted or non-gazetted status is never applied
            automatically — it varies by service, cadre and post, and is shown only where it can be verified from
            official recruitment rules.
          </p>
        </div>
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#E0B44C]/15 text-[#E0B44C]">
          <Landmark className="h-8 w-8" />
        </span>
      </div>

      <div className="mt-5 flex gap-3 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-4 text-sm leading-relaxed text-[#E8C87E]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Group A, B and C are not the same as gazetted or non-gazetted. Never assume every Group B post is gazetted.
          Check the specific recruitment rules and the current notification before relying on a classification.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {GROUPS.map((g) => (
          <button
            key={g.id}
            onClick={() => setGroup(g.id)}
            className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
              group === g.id ? "border-[#E0B44C] bg-[#E0B44C] text-[#172233]" : "border-border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {active && (
        <div className="mt-4 rounded-lg border border-dashed border-border bg-secondary/30 px-4 py-3 text-xs text-muted-foreground">
          {active.note}
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((o) => <OccupationCard key={o.serial} occupation={o} />)}
      </div>

      {list.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No numbered records in this group yet.
        </p>
      )}

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#E0B44C]" />
            <h2 className="font-display text-xl font-semibold">Local government pathways</h2>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Local bodies recruit through their own notices and state staffing boards. These are pathways, not numbered
            job records.
          </p>
          <ul className="mt-3 space-y-2">
            {LOCAL_PATHWAYS.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97A4E]" /> {p}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5 text-[#E0B44C]" />
            <h2 className="font-display text-xl font-semibold">Public sector pathways</h2>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            PSUs, government banks, insurance, energy, mining, research and utility organisations recruit through their
            own processes.
          </p>
          <ul className="mt-3 space-y-2">
            {PSU_PATHWAYS.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97A4E]" /> {p}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold">Official recruitment portals</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICIAL_PORTALS.slice(0, 9).map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="atlas-card flex items-center justify-between gap-3 p-4">
              <span>
                <span className="block text-sm font-bold">{p.name}</span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">{p.category}</span>
                <span className="mt-1.5 block"><SourceBadge source={p.source} /></span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#D97A4E]" />
            </a>
          ))}
        </div>
        <Link href="/jobs" className="mt-4 inline-block text-sm font-bold text-primary link-underline">
          Open the full All Jobs portal →
        </Link>
      </section>
    </div>
  );
}
