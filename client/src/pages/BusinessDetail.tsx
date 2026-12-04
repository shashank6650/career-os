import { Link, useParams } from "wouter";
import { ArrowLeft, Bookmark, BookmarkCheck, ExternalLink, Users, Coins, GraduationCap, Wrench, ShieldCheck, TrendingUp, AlertTriangle, Store, Briefcase, Layers, Sprout, FileCheck2, Settings2, Rocket } from "lucide-react";
import { SerialBadge, SourceBadge } from "@/components/Badges";
import { BUSINESS_BY_ID } from "@/data/businesses";
import { useMarg } from "@/contexts/MargContext";
import NotFound from "./NotFound";

const SECTIONS = [
  { n: 1, key: "what", title: "What the business does", icon: Store },
  { n: 2, key: "customers", title: "Who the customers are", icon: Users },
  { n: 3, key: "revenue", title: "Revenue sources", icon: Coins },
  { n: 4, key: "skills", title: "Skills required", icon: Wrench },
  { n: 5, key: "education", title: "Helpful education or experience", icon: GraduationCap },
  { n: 6, key: "entry", title: "How a beginner enters", icon: Rocket },
  { n: 7, key: "resources", title: "Resources and equipment", icon: Layers },
  { n: 8, key: "licences", title: "Licences and registrations", icon: FileCheck2 },
  { n: 9, key: "operations", title: "Operational requirements", icon: Settings2 },
  { n: 10, key: "risks", title: "Common risks", icon: AlertTriangle },
  { n: 11, key: "growth", title: "Growth opportunities", icon: TrendingUp },
  { n: 12, key: "employment", title: "Employment it can create", icon: Briefcase },
  { n: 13, key: "smallScale", title: "Low-investment or small-scale version", icon: Sprout },
  { n: 14, key: "schemes", title: "Government schemes and official resources", icon: ShieldCheck },
] as const;

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-2 text-sm leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97A4E]" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default function BusinessDetail() {
  const { id } = useParams<{ id: string }>();
  const business = id ? BUSINESS_BY_ID[id.toUpperCase()] ?? BUSINESS_BY_ID[id] : undefined;
  const { toggleSave, isSaved } = useMarg();

  if (!business) return <NotFound />;

  const key = `business:${business.id}`;
  const saved = isSaved(key);

  return (
    <div className="container py-8">
      <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        <Link href="/home" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/businesses" className="hover:text-primary">Business Explorer</Link>
        <span>/</span>
        <span className="font-semibold text-foreground">{business.title}</span>
      </div>

      <header className="mt-4 rounded-2xl border border-border bg-card/70 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <SerialBadge serial={business.id.replace("B", "")} prefix="B" />
          <span className="rounded-full border border-[#c99a3f]/40 bg-[#172233] px-2.5 py-1 text-[11px] font-bold text-[#E0B44C]">
            {business.group}
          </span>
          <span className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
            {business.coverage}
          </span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold">{business.title}</h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed">{business.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() =>
              toggleSave({
                key,
                type: "business",
                id: business.id,
                title: business.title,
                href: `/business/${business.id}`,
              })
            }
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
              saved ? "bg-[#5c6b4a] text-[#172233]" : "border border-border bg-card"
            }`}
          >
            {saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
            {saved ? "Saved to My Plan" : "Save to My Plan"}
          </button>
          <Link href="/businesses" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold">
            <ArrowLeft className="h-3.5 w-3.5" /> All business models
          </Link>
        </div>
      </header>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {SECTIONS.map((s) => {
          const Icon = s.icon;
          return (
            <section key={s.key} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D97A4E]/10 text-[#D97A4E]">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  Step {String(s.n).padStart(2, "0")}
                </p>
              </div>
              <h2 className="mt-2 font-display text-lg font-semibold">{s.title}</h2>
              <div className="mt-2">
                {s.key === "what" ? (
                  <p className="text-sm leading-relaxed text-foreground/90">{business.summary}</p>
                ) : s.key === "customers" || s.key === "education" || s.key === "employment" || s.key === "smallScale" ? (
                  <p className="text-sm leading-relaxed text-foreground/90">{business[s.key]}</p>
                ) : s.key === "schemes" ? (
                  <div className="space-y-2">
                    {business.schemes.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:border-primary/50">
                        <span className="flex items-center gap-1.5"><ExternalLink className="h-3.5 w-3.5 text-[#D97A4E]" /> {l.label}</span>
                        <SourceBadge source={l.source} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <List items={business[s.key as keyof typeof business] as string[]} />
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3 rounded-xl border border-[#c99a3f]/40 bg-[#172233] p-5 text-sm leading-relaxed text-[#E8C87E]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="font-bold">Investment and compliance note</p>
          <p className="mt-1 text-xs">{business.investmentNote}</p>
        </div>
      </div>
    </div>
  );
}
