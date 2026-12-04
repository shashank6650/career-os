import { useMemo, useState } from "react";
import { useSearch } from "wouter";
import { Search, Briefcase } from "lucide-react";
import { BusinessCard } from "@/components/Cards";
import { BUSINESSES, BUSINESS_GROUPS } from "@/data/businesses";

export default function Businesses() {
  const search = useSearch();
  const [q, setQ] = useState(new URLSearchParams(search).get("q") ?? "");
  const [group, setGroup] = useState("All");

  const filtered = useMemo(() => {
    return BUSINESSES.filter((b) => {
      if (group !== "All" && b.group !== group) return false;
      if (q.trim()) {
        const s = q.toLowerCase();
        return b.title.toLowerCase().includes(s) || b.summary.toLowerCase().includes(s) || b.group.toLowerCase().includes(s);
      }
      return true;
    });
  }, [q, group]);

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/70 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Start a business · explore your possibilities</p>
          <h1 className="mt-1 font-display text-4xl font-semibold">Business Explorer</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {BUSINESSES.length} business models, each with its own B-prefix ID and a 14-point roadmap covering customers,
            revenue, skills, licences, operations, risks, growth and government schemes. Business models are not job
            titles and never share job serials.
          </p>
        </div>
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#c99a3f]/18 text-[#E0B44C]">
          <Briefcase className="h-8 w-8" />
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a business idea — grocery, AI agency, dance studio, cloud kitchen…"
            className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none focus:border-primary/60"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">{filtered.length}</strong> of {BUSINESSES.length}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["All", ...BUSINESS_GROUPS].map((g) => (
          <button
            key={g}
            onClick={() => setGroup(g)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              group === g ? "border-[#D97A4E] bg-[#D97A4E] text-[#172233]" : "border-border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          No business model matches "{q}". Try a broader idea or clear the group filter.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((b) => <BusinessCard key={b.id} business={b} />)}
        </div>
      )}

      <div className="mt-10 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-5 text-sm leading-relaxed text-[#E8C87E]">
        <p className="font-bold">A note on money and risk</p>
        <p className="mt-1 text-xs">
          Career OS does not publish invented fixed investment amounts or profit promises. Costs depend on city, size,
          equipment and working capital. Use dated, location-specific quotes and a written cash-flow plan. Legal, tax and
          sector compliance requirements should be confirmed with the official portal or a qualified professional.
        </p>
      </div>
    </div>
  );
}
