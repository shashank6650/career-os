import { useEffect, useMemo, useState } from "react";
import { useSearch } from "wouter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { OccupationCard } from "@/components/Cards";
import { OCCUPATIONS, searchOccupations } from "@/data/catalog";
import { SECTORS } from "@/data/sectors";
import type { SectorId } from "@/data/types";

const LEVELS = ["All levels", "Entry-level", "Basic-skilled", "Semi-skilled", "Skilled", "Highly skilled", "Specialist", "Professional", "Managerial"];
const PATHWAYS = ["All pathways", "Class 10", "Class 12", "ITI", "Diploma", "Undergraduate", "Postgraduate", "Doctoral", "Professional certification", "Apprenticeship", "Portfolio-based entry", "Experience-based entry"];

export default function Explore() {
  const search = useSearch();
  const initialQ = useMemo(() => new URLSearchParams(search).get("q") ?? "", [search]);
  const [q, setQ] = useState(initialQ);
  const [sector, setSector] = useState<string>("all");
  const [level, setLevel] = useState("All levels");
  const [pathway, setPathway] = useState("All pathways");
  const [visible, setVisible] = useState(24);

  useEffect(() => {
    setQ(initialQ);
    setVisible(24);
  }, [initialQ]);

  const base = useMemo(() => {
    if (q.trim()) return searchOccupations(q, 1000);
    return OCCUPATIONS;
  }, [q]);

  const filtered = useMemo(() => {
    return base.filter((o) => {
      if (sector !== "all" && o.sector !== (sector as SectorId)) return false;
      if (level !== "All levels" && o.skillLevel !== level) return false;
      if (pathway !== "All pathways" && o.educationPathway !== pathway) return false;
      return true;
    });
  }, [base, sector, level, pathway]);

  const shown = filtered.slice(0, visible);
  const activeFilters = (sector !== "all" ? 1 : 0) + (level !== "All levels" ? 1 : 0) + (pathway !== "All pathways" ? 1 : 0);

  function reset() {
    setSector("all");
    setLevel("All levels");
    setPathway("All pathways");
  }

  return (
    <div className="container py-10">
      <p className="eyebrow">All occupations</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">Search the whole map</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Every job, post and role in the catalogue, with its own serial number. Search by title, alias, sector or exam —
        try "bus job", "driver", "prompt maker", "error checker", "Railway JE" or "AI evaluator".
      </p>

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setVisible(24);
          }}
          placeholder="Search occupations…"
          className="w-full rounded-full border border-border bg-card py-3.5 pl-11 pr-12 text-sm shadow-sm outline-none focus:border-primary/60"
        />
        {q && (
          <button
            onClick={() => setQ("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-secondary"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Sector</span>
          <select
            value={sector}
            onChange={(e) => {
              setSector(e.target.value);
              setVisible(24);
            }}
            className="w-full appearance-none rounded-lg border border-border bg-card py-2 pl-3 pr-9 text-sm outline-none focus:border-primary/60"
          >
            <option value="all">All sectors</option>
            {SECTORS.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Skill level</span>
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full appearance-none rounded-lg border border-border bg-card py-2 pl-3 pr-9 text-sm outline-none focus:border-primary/60">
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Education pathway</span>
          <select value={pathway} onChange={(e) => setPathway(e.target.value)} className="w-full appearance-none rounded-lg border border-border bg-card py-2 pl-3 pr-9 text-sm outline-none focus:border-primary/60">
            {PATHWAYS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <SlidersHorizontal className="h-4 w-4" />
          <strong className="text-foreground">{filtered.length}</strong> occupation{filtered.length === 1 ? "" : "s"}
          {q && <> matching "{q}"</>}
        </p>
        {activeFilters > 0 && (
          <button onClick={reset} className="text-xs font-bold text-primary link-underline">
            Clear {activeFilters} filter{activeFilters > 1 ? "s" : ""}
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-border p-10 text-center">
          <p className="font-display text-xl font-semibold">No match yet</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a broader word, a related job title, or clear the filters. If an occupation is missing, it is not hidden —
            it may still be awaiting its catalogue serial.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((o) => <OccupationCard key={o.serial} occupation={o} />)}
        </div>
      )}

      {visible < filtered.length && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setVisible((v) => v + 24)}
            className="rounded-full border border-border bg-card px-6 py-2.5 text-sm font-bold hover:border-primary/50"
          >
            Show more ({filtered.length - visible} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
