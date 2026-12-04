import { Link } from "wouter";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { OFFICIAL_PORTALS } from "@/data/jobs";
import { LINKS } from "@/data/sources";
import { SourceBadge } from "@/components/Badges";
import type { SourceQuality } from "@/data/types";

const SCHEMES = [
  LINKS.startupIndia,
  LINKS.udyam,
  LINKS.msme,
  LINKS.mca,
  LINKS.gst,
  LINKS.apprenticeship,
  LINKS.skillIndia,
  LINKS.nsdc,
];

const LEGEND: { label: SourceQuality; body: string }[] = [
  { label: "Official government source", body: "A government department, commission or regulator publishes it." },
  { label: "Official employer source", body: "The employer's own careers page or notice." },
  { label: "Verified training provider", body: "A recognised training or skilling institution." },
  { label: "Established job platform", body: "A widely used commercial job board, not a government source." },
  { label: "Unverified external source", body: "Not independently confirmed; treat with caution." },
];

export default function Opportunities() {
  return (
    <div className="container py-10">
      <p className="eyebrow">Opportunities</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">Official portals, schemes and source quality</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Career OS links to official recruitment, skilling, apprenticeship and business-support portals. We do not fabricate
        openings. Use these links to check current notifications, eligibility and deadlines directly at the source.
      </p>

      <div className="mt-5 flex gap-3 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-4 text-sm leading-relaxed text-[#E8C87E]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Never pay an agent for a government job, and never share original documents before an official interview.
          Genuine recruitment is merit-based and paid only through the official portal.
        </p>
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold">Recruitment and career portals</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold">Business and skilling schemes</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SCHEMES.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="atlas-card flex items-center justify-between gap-2 p-4">
              <span>
                <span className="block text-sm font-bold">{p.label}</span>
                <span className="mt-1 block"><SourceBadge source={p.source} /></span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#D97A4E]" />
            </a>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-xl font-semibold">Source-quality labels</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LEGEND.map((l) => (
            <div key={l.label} className="rounded-lg border border-border p-3">
              <SourceBadge source={l.label} />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{l.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/jobs" className="rounded-full bg-[#D97A4E] px-5 py-2.5 text-sm font-bold text-[#172233]">All Jobs portal</Link>
        <Link href="/government" className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold">Government careers</Link>
        <Link href="/businesses" className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold">Business Explorer</Link>
      </div>
    </div>
  );
}
