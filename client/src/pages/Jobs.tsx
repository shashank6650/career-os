import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Search, ExternalLink, Info, ShieldCheck, Briefcase } from "lucide-react";
import { PATHWAYS, OFFICIAL_PORTALS, JOB_PLATFORMS } from "@/data/jobs";
import { SECTORS } from "@/data/sectors";
import { SourceBadge } from "@/components/Badges";
import type { SectorId } from "@/data/types";

const QUALS = ["All qualifications", "Class 10", "Class 12", "ITI", "Diploma", "Graduation", "Postgraduate", "Professional"];
const TYPES = ["All types", "Permanent", "Contractual", "Apprenticeship"];
const ORGS = ["All employment types", "Government", "Public sector", "Private sector"];

export default function Jobs() {
  const [tab, setTab] = useState<"pathways" | "portals" | "platforms">("pathways");
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("all");
  const [qual, setQual] = useState("All qualifications");
  const [type, setType] = useState("All types");
  const [org, setOrg] = useState("All employment types");

  const filtered = useMemo(() => {
    return PATHWAYS.filter((p) => {
      if (sector !== "all" && p.sector !== (sector as SectorId)) return false;
      if (qual !== "All qualifications" && p.qualification !== qual) return false;
      if (type !== "All types" && p.employmentType !== type) return false;
      if (org !== "All employment types" && p.sectorType !== org) return false;
      if (q.trim()) {
        const s = q.toLowerCase();
        return (
          p.title.toLowerCase().includes(s) ||
          p.organization.toLowerCase().includes(s) ||
          p.postFamily.toLowerCase().includes(s) ||
          p.locations.toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [q, sector, qual, type, org]);

  return (
    <div className="container py-10">
      <p className="eyebrow">All jobs portal</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">Real routes, honest sources</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Career OS keeps three things separate: career information, official live vacancy notifications, and general job
        portals. We never invent openings. This page lists recruitment pathways and links to the official portals where
        current vacancies are published.
      </p>

      <div className="mt-5 flex gap-3 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-4 text-sm leading-relaxed text-[#E8C87E]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>No live vacancies are embedded.</strong> A recruitment pathway is not a vacancy. When direct
          integration is unavailable, Career OS links to the official recruitment portal — always check the latest
          notification, eligibility and dates there before applying.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {[
          ["pathways", "Recruitment pathways"],
          ["portals", "Official vacancy portals"],
          ["platforms", "General job platforms"],
        ].map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k as typeof tab)}
            className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
              tab === k ? "border-[#D97A4E] bg-[#D97A4E] text-[#172233]" : "border-border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "pathways" && (
        <>
          <div className="mt-5 grid gap-3 lg:grid-cols-4">
            <div className="relative lg:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search exams, organisations, posts…"
                className="w-full rounded-lg border border-border bg-card py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary/60"
              />
            </div>
            <select value={sector} onChange={(e) => setSector(e.target.value)} className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm">
              <option value="all">All sectors</option>
              {SECTORS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select value={org} onChange={(e) => setOrg(e.target.value)} className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm">
              {ORGS.map((o) => <option key={o}>{o}</option>)}
            </select>
            <select value={qual} onChange={(e) => setQual(e.target.value)} className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm">
              {QUALS.map((o) => <option key={o}>{o}</option>)}
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm">
              {TYPES.map((o) => <option key={o}>{o}</option>)}
            </select>
            <p className="flex items-center text-sm text-muted-foreground">
              <strong className="mr-1 text-foreground">{filtered.length}</strong> pathways
            </p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {filtered.map((p) => (
              <article key={p.id} className="atlas-card flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{p.organization}</p>
                    <h2 className="mt-1 font-display text-xl font-semibold">{p.title}</h2>
                    <p className="text-sm text-muted-foreground">{p.postFamily}</p>
                  </div>
                  <SourceBadge source={p.source} />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[p.qualification, p.employmentType, p.locations, p.sectorType].map((t) => (
                    <span key={t} className="rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <dl className="mt-4 space-y-2 text-xs leading-relaxed">
                  <div>
                    <dt className="font-bold uppercase tracking-wide text-muted-foreground">Eligibility</dt>
                    <dd>{p.eligibility}</dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wide text-muted-foreground">Stages</dt>
                    <dd>{p.stages}</dd>
                  </div>
                </dl>
                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <p className="text-[11px] text-muted-foreground">{p.note}</p>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#D97A4E] px-3.5 py-2 text-xs font-bold text-[#172233]">
                    Official portal <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-8 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              No pathway matches these filters. Clear a filter or search a broader term.
            </p>
          )}
        </>
      )}

      {tab === "portals" && (
        <div className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_PORTALS.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="atlas-card flex items-start justify-between gap-3 p-4">
                <span>
                  <span className="block font-display text-lg font-semibold">{p.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{p.category}</span>
                  <span className="mt-2 block"><SourceBadge source={p.source} /></span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#D97A4E]" />
              </a>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            These are official portals, not endorsements. Vacancies appear there on the organisation's own schedule.
          </p>
        </div>
      )}

      {tab === "platforms" && (
        <div className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {JOB_PLATFORMS.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="atlas-card flex items-start justify-between gap-3 p-5">
                <span>
                  <span className="flex items-center gap-2 font-display text-lg font-semibold">
                    <Briefcase className="h-4 w-4 text-[#D97A4E]" /> {p.name}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">{p.note}</span>
                  <span className="mt-2 block"><SourceBadge source={p.source} /></span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#D97A4E]" />
              </a>
            ))}
          </div>
          <div className="mt-5 flex gap-3 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-4 text-xs leading-relaxed text-[#E8C87E]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Be cautious with any site that asks for money, promises guaranteed selection, or requests original
              documents before an official interview. Genuine government recruitment is merit-based and paid only
              through the official portal.
            </p>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Looking for a specific sector?{" "}
            <Link href="/explore" className="link-underline font-bold text-primary">Explore careers</Link> or{" "}
            <Link href="/government" className="link-underline font-bold text-primary">Government careers</Link>.
          </p>
        </div>
      )}
    </div>
  );
}
