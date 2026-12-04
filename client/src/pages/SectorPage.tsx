import { useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, Search, Info, ArrowUpRight } from "lucide-react";
import { SectorIcon } from "@/components/Icon";
import { OccupationCard, BusinessCard } from "@/components/Cards";
import { SECTOR_MAP } from "@/data/sectors";
import { careersInSector } from "@/data/catalog";
import { BUSINESSES } from "@/data/businesses";
import NotFound from "./NotFound";

export default function SectorPage() {
  const { id } = useParams<{ id: string }>();
  const sector = id ? SECTOR_MAP[id] : undefined;
  const [q, setQ] = useState("");
  const [sub, setSub] = useState("all");

  const careers = useMemo(() => (sector ? careersInSector(sector.id) : []), [sector]);

  const subs = useMemo(() => {
    const set = new Set(careers.map((c) => c.subcategory));
    return ["all", ...Array.from(set)];
  }, [careers]);

  const filtered = useMemo(() => {
    return careers.filter((c) => {
      if (sub !== "all" && c.subcategory !== sub) return false;
      if (q.trim()) {
        const s = q.toLowerCase();
        return (
          c.title.toLowerCase().includes(s) ||
          c.aliases.some((a) => a.toLowerCase().includes(s)) ||
          c.summary.toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [careers, sub, q]);

  if (!sector) return <NotFound />;

  const isBusiness = sector.id === "business-entrepreneurship";

  return (
    <div className="container py-8">
      <Link href="/home" className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-3.5 w-3.5" /> All sectors
      </Link>

      <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-border bg-card/70 p-6 sm:p-8 md:flex-row md:items-start">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
          style={{ background: `${sector.accent}18`, color: sector.accent }}
        >
          <SectorIcon name={sector.icon} className="h-8 w-8" />
        </span>
        <div className="flex-1">
          <p className="eyebrow">Sector · {isBusiness ? "Business models" : `${careers.length} catalogue records`}</p>
          <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">{sector.name}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{sector.description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {sector.subcategories.map((s) => (
              <span key={s} className="rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {sector.pathwayNote && (
        <div className="mt-5 flex gap-3 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-4 text-sm leading-relaxed text-[#E8C87E]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{sector.pathwayNote}</p>
        </div>
      )}

      {isBusiness ? (
        <>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold">Business models</h2>
              <p className="text-sm text-muted-foreground">
                Businesses use B-prefix IDs and never share job serials. Open a card for the 14-point start-up roadmap.
              </p>
            </div>
            <Link href="/businesses" className="link-underline text-sm font-bold text-primary">
              Open the Business Explorer →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {BUSINESSES.map((b) => <BusinessCard key={b.id} business={b} />)}
          </div>
        </>
      ) : (
        <>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-display text-2xl font-semibold">
              Careers in this sector <span className="text-base font-normal text-muted-foreground">({filtered.length})</span>
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search this sector…"
                className="w-full rounded-full border border-border bg-card py-2 pl-9 pr-3 text-sm outline-none focus:border-primary/60"
              />
            </div>
          </div>

          {subs.length > 2 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {subs.map((s) => (
                <button
                  key={s}
                  onClick={() => setSub(s)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    sub === s
                      ? "border-[#D97A4E] bg-[#D97A4E] text-[#172233]"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {s === "all" ? "All" : s}
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <p className="mt-8 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              No career in this sector matches "{q}".
            </p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((o) => <OccupationCard key={o.serial} occupation={o} />)}
            </div>
          )}

          <div className="mt-10 rounded-xl border border-border bg-secondary/40 p-5">
            <p className="text-sm font-bold">Looking for something not listed?</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              The catalogue is a living map. If an occupation is missing, search the full catalogue or check the coverage
              audit — missing entries are reported transparently, never replaced with empty pages.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link href="/explore" className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                Search all occupations <ArrowUpRight className="h-3 w-3" />
              </Link>
              <Link href="/coverage" className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                View coverage audit <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
