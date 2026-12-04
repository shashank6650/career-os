import { Link } from "wouter";
import { CheckCircle2, AlertTriangle, RefreshCw, Layers, BookOpen, Landmark, Briefcase } from "lucide-react";
import { OCCUPATIONS, CATALOG_STATS, RECONCILIATIONS, primaryCareersInSector } from "@/data/catalog";
import { BUSINESSES, BUSINESS_STATS } from "@/data/businesses";
import { SECTORS } from "@/data/sectors";
import { OFFICIAL_PORTALS } from "@/data/jobs";
import { LINKS } from "@/data/sources";

export default function Coverage() {
  const stats = [
    { icon: Layers, label: "Occupation families (sectors)", value: SECTORS.length },
    { icon: BookOpen, label: "Occupations imported", value: CATALOG_STATS.total },
    { icon: CheckCircle2, label: "Detailed profiles", value: CATALOG_STATS.detailed },
    { icon: AlertTriangle, label: "Catalogue entries needing verification", value: CATALOG_STATS.catalogue },
    { icon: Briefcase, label: "Business models", value: BUSINESS_STATS.total },
    { icon: Landmark, label: "Linked official portals", value: OFFICIAL_PORTALS.length + Object.keys(LINKS).length },
    { icon: RefreshCw, label: "Reconciled duplicates", value: RECONCILIATIONS.length },
    { icon: Layers, label: "Searchable job titles", value: OCCUPATIONS.length },
  ];

  return (
    <div className="container py-10">
      <p className="eyebrow">Coverage audit</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">What is on the map, and what is still being mapped</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        No fake statistics. This audit reports exactly what the catalogue contains, what is detailed, what still needs
        verification, and which duplicates were reconciled. NCO-2015 and the National Career Service are used as coverage
        benchmarks, supplemented by NSDC, Skill India and sector bodies.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4">
            <s.icon className="h-5 w-5 text-[#D97A4E]" />
            <p className="mt-2 font-display text-3xl font-semibold">{s.value}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold">Coverage by sector</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-secondary/60">
              <tr>
                <th className="p-3 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Sector</th>
                <th className="p-3 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Records</th>
                <th className="p-3 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Detailed</th>
                <th className="p-3 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Catalogue</th>
                <th className="p-3 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {SECTORS.map((s, i) => {
                const primary = primaryCareersInSector(s.id);
                const detailed = primary.filter((o) => o.coverage === "Detailed profile").length;
                const catalogue = primary.length - detailed;
                return (
                  <tr key={s.id} className={i % 2 ? "bg-card/60" : "bg-card"}>
                    <td className="p-3 font-semibold">
                      <Link href={`/sector/${s.id}`} className="hover:text-primary">{s.name}</Link>
                    </td>
                    <td className="p-3">{primary.length}</td>
                    <td className="p-3 text-[#7FD1A8]">{detailed}</td>
                    <td className="p-3 text-[#E0B44C]">{catalogue}</td>
                    <td className="p-3 text-xs text-muted-foreground">
                      {primary.length === 0 ? "Pathway-only sector" : catalogue === 0 ? "Detailed coverage" : "Detailed + catalogue"}
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-[#131C2B]/60 font-bold">
                <td className="p-3">Total</td>
                <td className="p-3">{OCCUPATIONS.length}</td>
                <td className="p-3">{CATALOG_STATS.detailed}</td>
                <td className="p-3">{CATALOG_STATS.catalogue}</td>
                <td className="p-3 text-xs">—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-xl font-semibold">Reconciled duplicates</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Where the same role appeared twice, one record is kept and the other title is added as an alias. No record is
            renumbered.
          </p>
          <ul className="mt-3 space-y-2">
            {RECONCILIATIONS.map((r) => (
              <li key={r.merged} className="rounded-lg border border-border px-3 py-2 text-xs">
                <span className="font-bold">{r.merged} → {r.into}</span>
                <span className="block text-muted-foreground">{r.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-xl font-semibold">Honest status</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed">
            <p>
              <strong>Detailed profiles</strong> are hand-written for priority occupations and include responsibilities,
              eligibility, a step-by-step route, exams, skills, progression, related careers and official links.
            </p>
            <p>
              <strong>Catalogue entries</strong> have a usable searchable page with sector-aware guidance, but their
              eligibility, salary and dates still need verification against the official source before acting. They are
              labelled, never presented as fully verified.
            </p>
            <p>
              <strong>Pathway-only sectors</strong> (politics, law, business, specialised industries) explain entry routes
              and cross-link numbered occupations. Elected offices are public mandates, not jobs, and do not receive job
              serials.
            </p>
            <p>
              No lorem ipsum, no empty detail pages, no invented official codes. Emerging roles may exist without NCO or
              NSDC codes; Career OS leaves those fields blank rather than inventing them.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-8 flex gap-3 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-4 text-xs leading-relaxed text-[#E8C87E]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Full content for thousands of occupations cannot be produced and verified in one phase. Career OS builds the scalable
          catalogue first, populates detailed and verified data, and reports the remaining coverage here transparently.
        </p>
      </div>
    </div>
  );
}
