import { useMemo, useState } from "react";
import { Link, useSearch } from "wouter";
import { GitCompareArrows, ArrowLeftRight } from "lucide-react";
import { OCCUPATIONS, OCCUPATION_BY_SERIAL } from "@/data/catalog";
import { SECTOR_MAP } from "@/data/sectors";

const PRESETS: [string, string, string][] = [
  ["001", "060", "Civil Engineer vs Mechanical Engineer"],
  ["144", "145", "IAS vs IPS"],
  ["255", "275", "Doctor vs Nurse"],
  ["090", "093", "ALP vs Railway JE"],
  ["220", "243", "Bus Driver vs Fleet Manager"],
  ["296", "320", "Prompt Engineer vs QA Engineer"],
  ["1221", "1275", "Playback Singer vs Film Choreographer"],
  ["001", "354", "Employment vs self-employment"],
];

const SORTED = [...OCCUPATIONS].sort((a, b) => a.serial.localeCompare(b.serial));

export default function Compare() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const [a, setA] = useState(params.get("a") ?? "001");
  const [b, setB] = useState(params.get("b") ?? "060");

  const left = OCCUPATION_BY_SERIAL[a];
  const right = OCCUPATION_BY_SERIAL[b];

  const rows = useMemo(() => {
    if (!left || !right) return [];
    return [
      ["Serial", left.serial, right.serial],
      ["Sector", left.sectorName, right.sectorName],
      ["Skill level", left.skillLevel, right.skillLevel],
      ["Education pathway", left.educationPathway, right.educationPathway],
      ["Eligibility", left.eligibility, right.eligibility],
      ["Entrance exams", left.entranceExams.join(", "), right.entranceExams.join(", ")],
      ["Core skills", left.skills.slice(0, 5).join(", "), right.skills.slice(0, 5).join(", ")],
      ["Employment sectors", left.employmentSectors.join(", "), right.employmentSectors.join(", ")],
      ["Work arrangements", left.employmentTypes.join(", "), right.employmentTypes.join(", ")],
      ["Earnings information", left.salaryNote, right.salaryNote],
      ["Growth", left.growth, right.growth],
      ["Work environment", SECTOR_MAP[left.sector].description, SECTOR_MAP[right.sector].description],
      ["Typical risks", "Verify eligibility, medical standards and competition before committing.", "Verify eligibility, medical standards and competition before committing."],
      ["First practical action", left.howToStart[0], right.howToStart[0]],
    ];
  }, [left, right]);

  function swap() {
    setA(b);
    setB(a);
  }

  return (
    <div className="container py-10">
      <p className="eyebrow">Compare</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">Put two paths side by side</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Compare education, skills, entry time, employment, earnings information, stability, competition, growth, work
        environment, risks and the first practical action. No misleading rankings or guaranteed outcomes.
      </p>

      <div className="mt-6 grid items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
        <select value={a} onChange={(e) => setA(e.target.value)} className="w-full rounded-lg border border-border bg-card px-3 py-3 text-sm font-semibold">
          {SORTED.map((o) => <option key={o.serial} value={o.serial}>{o.serial} · {o.title}</option>)}
        </select>
        <button onClick={swap} className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card" aria-label="Swap">
          <ArrowLeftRight className="h-4 w-4" />
        </button>
        <select value={b} onChange={(e) => setB(e.target.value)} className="w-full rounded-lg border border-border bg-card px-3 py-3 text-sm font-semibold">
          {SORTED.map((o) => <option key={o.serial} value={o.serial}>{o.serial} · {o.title}</option>)}
        </select>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map(([x, y, label]) => (
          <button key={label} onClick={() => { setA(x); setB(y); }} className="rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-semibold hover:border-primary/50">
            {label}
          </button>
        ))}
      </div>

      {left && right ? (
        <>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[left, right].map((o) => (
              <Link key={o.serial} href={`/career/${o.serial}`} className="atlas-card p-5">
                <span className="serial-badge">{o.serial}</span>
                <h2 className="mt-2 font-display text-2xl font-semibold">{o.title}</h2>
                <p className="text-xs text-muted-foreground">{o.sectorName} · {o.skillLevel}</p>
              </Link>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/60">
                <tr>
                  <th className="w-40 p-3 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Dimension</th>
                  <th className="p-3 font-display text-base">{left.title}</th>
                  <th className="p-3 font-display text-base">{right.title}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, l, r], i) => (
                  <tr key={label} className={i % 2 ? "bg-card/60" : "bg-card"}>
                    <td className="p-3 align-top text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{label}</td>
                    <td className="p-3 align-top text-[13px] leading-relaxed">{l}</td>
                    <td className="p-3 align-top text-[13px] leading-relaxed">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          <GitCompareArrows className="mx-auto mb-2 h-6 w-6" /> Choose two occupations to compare.
        </p>
      )}
    </div>
  );
}
