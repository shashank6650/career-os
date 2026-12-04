import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Sparkles, Compass, ArrowRight } from "lucide-react";
import { SectorCard } from "@/components/Cards";
import { SECTORS } from "@/data/sectors";
import { careersInSector, CATALOG_STATS, searchOccupations } from "@/data/catalog";
import { BUSINESS_STATS } from "@/data/businesses";
import { useMarg } from "@/contexts/MargContext";

export default function Home() {
  const { user } = useMarg();
  const [, navigate] = useLocation();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");

  const results = useMemo(() => (q.trim() ? searchOccupations(q, 6) : []), [q]);

  const visible = useMemo(() => {
    if (!filter.trim()) return SECTORS;
    const f = filter.toLowerCase();
    return SECTORS.filter(
      (s) => s.name.toLowerCase().includes(f) || s.description.toLowerCase().includes(f)
    );
  }, [filter]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    navigate(`/explore?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card/70 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="eyebrow">Your map of work</p>
          <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
            {user ? `Where do you want to go, ${user.name.split(" ")[0]}?` : "Where do you want to go?"}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Pick a sector to see every career inside it, or search for a job title, exam, industry or skill. Every
            occupation carries its own serial number.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-border bg-secondary/60 px-3 py-1.5 font-semibold">
            {SECTORS.length} sectors
          </span>
          <span className="rounded-full border border-border bg-secondary/60 px-3 py-1.5 font-semibold">
            {CATALOG_STATS.total} occupations
          </span>
          <span className="rounded-full border border-border bg-secondary/60 px-3 py-1.5 font-semibold">
            {BUSINESS_STATS.total} businesses
          </span>
        </div>
      </div>

      <div className="relative mt-6 max-w-2xl">
        <form onSubmit={submit}>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder='Try "bus driver", "prompt maker", "Railway JE", "civil engineering government job"'
            className="w-full rounded-full border border-border bg-card py-3.5 pl-11 pr-28 text-sm shadow-sm outline-none focus:border-primary/60"
            aria-label="Search occupations"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-[#D97A4E] px-4 py-2 text-xs font-bold text-[#172233]"
          >
            Search
          </button>
        </form>
        {results.length > 0 && (
          <div className="absolute z-20 mt-2 w-full rounded-xl border border-border bg-card p-2 shadow-xl">
            {results.map((o) => (
              <Link
                key={o.serial}
                href={`/career/${o.serial}`}
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-secondary"
              >
                <span className="serial-badge">{o.serial}</span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{o.title}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">{o.sectorName}</span>
                </span>
              </Link>
            ))}
            <button
              onClick={submit}
              className="mt-1 w-full rounded-lg px-3 py-2 text-left text-xs font-bold text-primary hover:bg-secondary"
            >
              See all results for "{q}" →
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-2xl font-semibold">Choose a sector</h2>
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter sectors…"
          className="w-full rounded-full border border-border bg-card px-4 py-2 text-sm outline-none focus:border-primary/60 sm:w-64"
        />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((s) => (
          <SectorCard
            key={s.id}
            sector={s}
            count={s.id === "business-entrepreneurship" ? BUSINESS_STATS.total : careersInSector(s.id).length}
          />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No sector matches "{filter}". Clear the filter to see all {SECTORS.length} sectors.
        </p>
      )}

      <section className="mt-12 overflow-hidden rounded-2xl border border-[#D97A4E]/25 bg-[#D97A4E] px-6 py-10 text-[#172233] sm:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6d9b8]">Career OS Compass</p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight">
              Confused? Take the Career Quiz.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#f8e6d2]">
              25 questions on interests, strengths, work style and preferences. Get three career suggestions with reasons,
              each linked to its full path. Recommendations come only from your answers and do not guarantee outcomes.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#172233] px-6 py-3 text-sm font-bold text-[#D97A4E] transition hover:bg-[#f6d9b8]"
            >
              <Sparkles className="h-4 w-4" /> Start the quiz
            </Link>
            <Link href="/roadmaps" className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#f8e6d2] hover:text-white">
              Or browse roadmaps <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        <Link href="/explore" className="atlas-card flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5c6b4a]/15 text-[#5c6b4a]">
            <Compass className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-display text-lg font-semibold">All Occupations</span>
            <span className="block text-xs text-muted-foreground">Search the full numbered catalogue</span>
          </span>
        </Link>
        <Link href="/jobs" className="atlas-card flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D97A4E]/12 text-[#D97A4E]">
            <Search className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-display text-lg font-semibold">All Jobs Portal</span>
            <span className="block text-xs text-muted-foreground">Recruitment pathways and official portals</span>
          </span>
        </Link>
        <Link href="/coverage" className="atlas-card flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c99a3f]/18 text-[#E0B44C]">
            <Sparkles className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-display text-lg font-semibold">Coverage Audit</span>
            <span className="block text-xs text-muted-foreground">What is verified, detailed and still pending</span>
          </span>
        </Link>
      </section>
    </div>
  );
}
