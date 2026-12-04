import { Link } from "wouter";
import { Bookmark, BookmarkCheck, ExternalLink } from "lucide-react";
import { ROADMAPS } from "@/data/roadmaps";
import { SourceBadge } from "@/components/Badges";
import { useMarg } from "@/contexts/MargContext";

export default function Roadmaps() {
  const { toggleSave, isSaved } = useMarg();

  return (
    <div className="container py-10">
      <p className="eyebrow">Roadmaps</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">From where you are to where you want to be</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Beginner-to-professional roadmaps for major occupations. Every career is different — not every path needs a
        degree. These roadmaps are guides, not guarantees of admission or employment.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {ROADMAPS.map((r) => (
          <a key={r.id} href={`#${r.id}`} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary/50">
            {r.title}
          </a>
        ))}
      </div>

      <div className="mt-8 space-y-10">
        {ROADMAPS.map((r) => {
          const key = `roadmap:${r.id}`;
          const saved = isSaved(key);
          return (
            <section key={r.id} id={r.id} className="scroll-mt-24 rounded-2xl border border-border bg-card/70 p-5 sm:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="eyebrow">{r.duration}</p>
                  <h2 className="mt-1 font-display text-3xl font-semibold">{r.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{r.subtitle}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {r.careers.map((c) => (
                      <Link key={c} href={`/explore?q=${encodeURIComponent(c)}`} className="rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-[11px] font-semibold hover:border-primary/40">
                        {c}
                      </Link>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => toggleSave({ key, type: "roadmap", id: r.id, title: r.title, href: `/roadmaps#${r.id}` })}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                    saved ? "bg-[#5c6b4a] text-[#172233]" : "border border-border bg-card"
                  }`}
                >
                  {saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                  {saved ? "Saved" : "Save roadmap"}
                </button>
              </div>

              <div className="route-line mt-6 space-y-4">
                {r.steps.map((s, i) => (
                  <div key={i} className="relative flex gap-4">
                    <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D97A4E]/40 bg-card text-xs font-bold text-[#D97A4E]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 rounded-xl border border-border bg-card p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{s.phase}</p>
                      <h3 className="mt-0.5 font-display text-lg font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                      {s.branches && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {s.branches.map((b) => (
                            <span key={b} className="rounded-full border border-[#5c6b4a]/30 bg-[#5c6b4a]/8 px-2.5 py-1 text-[11px] font-semibold">{b}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {r.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary/50">
                    <ExternalLink className="h-3 w-3 text-[#D97A4E]" /> {l.label}
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
