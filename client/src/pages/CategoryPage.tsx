import { useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { Search, ArrowRight, Route } from "lucide-react";
import { OccupationCard } from "@/components/Cards";
import { careersInSector } from "@/data/catalog";
import { SECTOR_MAP } from "@/data/sectors";
import { ROADMAP_BY_ID } from "@/data/roadmaps";
import type { SectorId } from "@/data/types";
import NotFound from "./NotFound";

interface Category {
  title: string;
  eyebrow: string;
  intro: string;
  sectors: SectorId[];
  range?: [number, number];
  roadmapId?: string;
  note?: string;
}

const CATEGORIES: Record<string, Category> = {
  railway: {
    title: "Railway Careers",
    eyebrow: "Indian Railways and metro",
    intro:
      "Technical, non-technical, engineering, administrative, operational, medical and security careers across Indian Railways and metro rail systems. Recruitment routes include RRB, RRC and individual metro operators.",
    sectors: ["railways-metro"],
    roadmapId: "railway-jobs",
    note: "Railway posts have strict age, medical and trade requirements. Always read the current RRB/RRC notification.",
  },
  engineering: {
    title: "Engineering Jobs",
    eyebrow: "Civil, electrical and mechanical",
    intro:
      "Engineering and technical careers across infrastructure, power, manufacturing, design, maintenance and government engineering services. Degree, diploma and ITI routes all have a place.",
    sectors: ["civil-engineering", "electrical-power", "mechanical-manufacturing"],
    roadmapId: "civil-engineering",
  },
  medical: {
    title: "Medical Careers",
    eyebrow: "Clinical and allied health",
    intro:
      "Doctors, nurses, pharmacists, therapists, technicians, administrators and health researchers. Clinical roles are regulated; always check council recognition and registration requirements.",
    sectors: ["medicine-healthcare"],
    roadmapId: "doctor",
    note: "MBBS/BDS, nursing and pharmacy are regulated professions. Verify the institution and council before enrolling.",
  },
  transport: {
    title: "Transport and Driving Jobs",
    eyebrow: "Buses, trucks, taxis and fleets",
    intro:
      "Passenger and goods driving, conductors, depot staff, fleet managers and vehicle-service roles. Licence category, age and transport badge rules apply.",
    sectors: ["transport-driving"],
    roadmapId: "bus-driver",
  },
  ai: {
    title: "Emerging AI Careers",
    eyebrow: "Prompt work, evaluation and automation",
    intro:
      "Prompt engineering, AI workflow design, evaluation, training, annotation, model testing and AI product roles. Many titles are emerging and employer-specific; not every role has an established qualification or salary standard.",
    sectors: ["software-it-ai"],
    range: [296, 331],
    roadmapId: "ai-prompt",
    note: "Emerging roles may exist without NCO or NSDC codes. Career OS never invents an official code.",
  },
  creator: {
    title: "Influencer and Creator Careers",
    eyebrow: "Social media and the creator economy",
    intro:
      "Creators, influencers, streamers, podcasters, social-media managers, editors and creator businesses. Audience growth, income and sponsorships are uncertain and never guaranteed.",
    sectors: ["social-media-creator"],
  },
  "music-dance": {
    title: "Singing, Music, Choreography and Dance Careers",
    eyebrow: "Performing arts",
    intro:
      "Vocalists, instrumentalists, composers, producers, choreographers, dancers and music-and-dance industry roles. No degree is required; training, practice and a performance portfolio are the real entry routes.",
    sectors: ["music-dance"],
    note: "Auditions, talent and social reach do not guarantee paid work. Verify private courses and informal titles before treating them as recognised.",
  },
  skilled: {
    title: "Skilled and Vocational Jobs",
    eyebrow: "Trades that build and repair",
    intro:
      "Electricians, fitters, welders, machinists, mechanics, construction supervisors and maintenance technicians. ITI, apprenticeship and NSQF routes lead to skilled work and self-employment.",
    sectors: ["skilled-trades"],
    note: "Some trades need a state licence. Check the electrical inspectorate or the relevant regulator before contracting.",
  },
};

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const cat = slug ? CATEGORIES[slug] : undefined;
  const [q, setQ] = useState("");

  const careers = useMemo(() => {
    if (!cat) return [];
    const seen = new Set<string>();
    const all = cat.sectors.flatMap((s) => careersInSector(s));
    return all.filter((o) => {
      if (seen.has(o.serial)) return false;
      seen.add(o.serial);
      if (cat.range) {
        const n = parseInt(o.serial, 10);
        if (n < cat.range[0] || n > cat.range[1]) return false;
      }
      if (q.trim()) {
        const s = q.toLowerCase();
        return o.title.toLowerCase().includes(s) || o.aliases.some((a) => a.toLowerCase().includes(s));
      }
      return true;
    });
  }, [cat, q]);

  if (!cat) return <NotFound />;
  const roadmap = cat.roadmapId ? ROADMAP_BY_ID[cat.roadmapId] : undefined;

  return (
    <div className="container py-10">
      <p className="eyebrow">{cat.eyebrow}</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">{cat.title}</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{cat.intro}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {cat.sectors.map((s) => (
          <Link key={s} href={`/sector/${s}`} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary/50">
            {SECTOR_MAP[s].name}
          </Link>
        ))}
      </div>

      {cat.note && (
        <div className="mt-4 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-4 text-xs leading-relaxed text-[#E8C87E]">
          {cat.note}
        </div>
      )}

      {roadmap && (
        <Link href={`/roadmaps#${roadmap.id}`} className="atlas-card mt-5 flex items-center justify-between gap-4 p-5">
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5c6b4a]/15 text-[#5c6b4a]">
              <Route className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Featured roadmap</span>
              <span className="block font-display text-lg font-semibold">{roadmap.title}</span>
              <span className="block text-xs text-muted-foreground">{roadmap.subtitle}</span>
            </span>
          </span>
          <ArrowRight className="h-5 w-5 text-[#D97A4E]" />
        </Link>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-2xl font-semibold">
          {careers.length} career{careers.length === 1 ? "" : "s"}
        </h2>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search this category…"
            className="w-full rounded-full border border-border bg-card py-2 pl-9 pr-3 text-sm outline-none focus:border-primary/60"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {careers.map((o) => <OccupationCard key={o.serial} occupation={o} />)}
      </div>

      {careers.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No career matches "{q}" in this category.
        </p>
      )}
    </div>
  );
}
