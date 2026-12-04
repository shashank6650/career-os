import { Link, useParams, Redirect } from "wouter";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  GitCompareArrows,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Clock,
  GraduationCap,
  Briefcase,
  Layers,
  Info,
} from "lucide-react";
import { SerialBadge, CoverageBadge, SourceBadge } from "@/components/Badges";
import { SuggestUpdate } from "@/components/SuggestUpdate";
import { OCCUPATION_BY_SERIAL, resolveCareer, RECONCILIATIONS } from "@/data/catalog";
import { SECTOR_MAP } from "@/data/sectors";
import { useMarg } from "@/contexts/MargContext";
import NotFound from "./NotFound";

function Section({ title, children, eyebrow }: { title: string; children: React.ReactNode; eyebrow?: string }) {
  return (
    <section className="mt-8">
      {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-2 text-sm leading-relaxed">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5c6b4a]" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CareerPage() {
  const { serial } = useParams<{ serial: string }>();
  const occupation = serial ? OCCUPATION_BY_SERIAL[serial] : undefined;
  const merged = serial ? RECONCILIATIONS.find((r) => r.merged === serial) : undefined;
  const { toggleSave, isSaved } = useMarg();

  if (!occupation) {
    if (merged) return <Redirect to={`/career/${merged.into}`} />;
    return <NotFound />;
  }

  const sector = SECTOR_MAP[occupation.sector];
  const key = `career:${occupation.serial}`;
  const saved = isSaved(key);

  return (
    <div className="container py-8">
      <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        <Link href="/home" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href={`/sector/${occupation.sector}`} className="hover:text-primary">{occupation.sectorName}</Link>
        <span>/</span>
        <span className="font-semibold text-foreground">{occupation.title}</span>
      </div>

      <header className="mt-4 rounded-2xl border border-border bg-card/70 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <SerialBadge serial={occupation.serial} />
          <Link
            href={`/sector/${occupation.sector}`}
            className="rounded-full border px-2.5 py-1 text-[11px] font-bold"
            style={{ borderColor: `${sector.accent}55`, color: sector.accent, background: `${sector.accent}0f` }}
          >
            {occupation.sectorName}
          </Link>
          <CoverageBadge coverage={occupation.coverage} />
          {occupation.emerging && (
            <span className="rounded-full border border-[#C9A6E0]/40 bg-[#241B33] px-2.5 py-1 text-[11px] font-bold text-[#C9A6E0]">
              Emerging role
            </span>
          )}
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight">{occupation.title}</h1>
        {occupation.aliases.length > 0 && (
          <p className="mt-2 text-sm text-muted-foreground">
            Also known as: {occupation.aliases.slice(0, 8).join(" · ")}
          </p>
        )}
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed">{occupation.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() =>
              toggleSave({
                key,
                type: "career",
                id: occupation.serial,
                title: occupation.title,
                href: `/career/${occupation.serial}`,
              })
            }
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
              saved ? "bg-[#5c6b4a] text-[#172233]" : "border border-border bg-card hover:border-primary/50"
            }`}
          >
            {saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
            {saved ? "Saved to My Plan" : "Save to My Plan"}
          </button>
          <Link
            href={`/compare?a=${occupation.serial}`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold hover:border-primary/50"
          >
            <GitCompareArrows className="h-3.5 w-3.5" /> Compare this career
          </Link>
        </div>
      </header>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.65fr_1fr]">
        <div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { icon: Layers, label: "Skill level", value: occupation.skillLevel },
              { icon: GraduationCap, label: "Education", value: occupation.educationPathway },
              { icon: Briefcase, label: "Arrangement", value: occupation.employmentTypes.slice(0, 2).join(", ") },
              { icon: Clock, label: "Last verified", value: occupation.lastVerified },
              { icon: Info, label: "NCO-2015", value: occupation.nco },
              { icon: ExternalLink, label: "NCS", value: occupation.ncs },
            ].map((f) => (
              <div key={f.label} className="rounded-xl border border-border bg-card p-3">
                <f.icon className="h-4 w-4 text-[#D97A4E]" />
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{f.label}</p>
                <p className="mt-0.5 text-[13px] font-semibold leading-snug">{f.value}</p>
              </div>
            ))}
          </div>

          <Section title="What this work is really like">
            <p className="prose-marg text-sm leading-relaxed text-foreground/90">{occupation.whatItIs}</p>
          </Section>

          <Section title="What you would do" eyebrow="Day to day">
            <Bullets items={occupation.responsibilities} />
          </Section>

          <Section title="Eligibility" eyebrow="Who can enter">
            <div className="rounded-xl border border-border bg-secondary/40 p-4 text-sm leading-relaxed">
              {occupation.eligibility}
            </div>
          </Section>

          <Section title="Suggested path after Class 10" eyebrow="Step by step">
            <div className="route-line space-y-4 pl-0">
              {occupation.educationRoute.map((step, i) => (
                <div key={i} className="relative flex gap-4">
                  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D97A4E]/40 bg-card text-xs font-bold text-[#D97A4E]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 rounded-xl border border-border bg-card p-4">
                    <p className="text-sm leading-relaxed">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Entrance exams and entry routes">
            <div className="flex flex-wrap gap-2">
              {occupation.entranceExams.map((e) => (
                <span key={e} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold">
                  {e}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Skills to build">
            <div className="flex flex-wrap gap-2">
              {occupation.skills.map((s) => (
                <span key={s} className="rounded-lg border border-[#5c6b4a]/30 bg-[#5c6b4a]/8 px-3 py-1.5 text-xs font-medium">
                  {s}
                </span>
              ))}
            </div>
          </Section>

          <Section title="How to start now" eyebrow="First practical steps">
            <Bullets items={occupation.howToStart} />
          </Section>

          <Section title="Progression" eyebrow="Where it can lead">
            <div className="space-y-2">
              {occupation.progression.map((p, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-2.5 text-sm">
                  <span className="font-display text-lg font-semibold text-[#D97A4E]">{i + 1}</span>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Related careers">
            <div className="flex flex-wrap gap-2">
              {occupation.relatedCareers.map((title) => {
                const rel = resolveCareer(title);
                return rel ? (
                  <Link key={title} href={`/career/${rel.serial}`} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary/50 hover:text-primary">
                    {rel.serial} · {rel.title}
                  </Link>
                ) : (
                  <span key={title} className="rounded-full border border-dashed border-border px-3 py-1.5 text-xs text-muted-foreground">
                    {title}
                  </span>
                );
              })}
            </div>
          </Section>

          {occupation.relatedBusinesses.length > 0 && (
            <Section title="Related businesses">
              <div className="flex flex-wrap gap-2">
                {occupation.relatedBusinesses.map((b) => (
                  <Link key={b} href={`/businesses?q=${encodeURIComponent(b)}`} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary/50 hover:text-primary">
                    {b}
                  </Link>
                ))}
              </div>
            </Section>
          )}

          <Section title="Official links">
            <div className="space-y-2">
              {occupation.officialLinks.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-3.5 hover:border-primary/50">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <ExternalLink className="h-4 w-4 text-[#D97A4E]" /> {l.label}
                  </span>
                  <SourceBadge source={l.source} />
                </a>
              ))}
            </div>
          </Section>
        </div>

        <aside>
          <div className="sticky top-24 space-y-4">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Employment sectors</dt>
                <dd className="mt-0.5">{occupation.employmentSectors.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Work arrangements</dt>
                <dd className="mt-0.5">{occupation.employmentTypes.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Typical growth</dt>
                <dd className="mt-0.5">{occupation.growth}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Earnings</dt>
                <dd className="mt-0.5 text-xs leading-relaxed">{occupation.salaryNote}</dd>
              </div>
            </dl>

            {occupation.coverage === "Catalogue entry" && (
              <div className="mt-4 flex gap-2 rounded-lg border border-[#c99a3f]/40 bg-[#172233] p-3 text-[11px] leading-relaxed text-[#E8C87E]">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>This is a catalogue entry. Eligibility, fees and dates must be verified on the official source before acting.</span>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <p className="text-sm font-bold">Not sure yet?</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Take the 25-question quiz to see three careers that match your interests.
            </p>
            <Link href="/quiz" className="mt-3 inline-flex rounded-full bg-[#D97A4E] px-4 py-2 text-xs font-bold text-[#121A26] hover:bg-[#E48D63]">
              Open Career OS Compass
            </Link>
          </div>
          <SuggestUpdate context={`Career ${occupation.serial} · ${occupation.title}`} />
          </div>
        </aside>
      </div>
    </div>
  );
}
