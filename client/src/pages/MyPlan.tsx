import { useRef, useState } from "react";
import { Link } from "wouter";
import { Bookmark, Trash2, Compass, Briefcase, Route, ExternalLink, Download, Upload } from "lucide-react";
import { useMarg } from "@/contexts/MargContext";

const ICONS = { career: Bookmark, business: Briefcase, roadmap: Route, opportunity: ExternalLink };

export default function MyPlan() {
  const { saved, quizResult, toggleSave, isSaved, clearSaved } = useMarg();
  const fileRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState("");
  const groups = {
    career: saved.filter((s) => s.type === "career"),
    business: saved.filter((s) => s.type === "business"),
    roadmap: saved.filter((s) => s.type === "roadmap"),
    opportunity: saved.filter((s) => s.type === "opportunity"),
  };

  const exportPlan = () => {
    const payload = { app: "Career OS", version: 1, exportedAt: new Date().toISOString(), saved, quizResult };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "marg-plan.json";
    a.click();
    URL.revokeObjectURL(url);
    setNotice("Plan exported as marg-plan.json.");
  };

  const importPlan = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text()) as { saved?: unknown };
      if (!Array.isArray(parsed.saved)) throw new Error("missing saved");
      let added = 0;
      for (const raw of parsed.saved) {
        const item = raw as { key?: string; type?: string; id?: string; title?: string; href?: string; note?: string };
        if (!item.key || !item.title || !item.href || !item.type) continue;
        if (!["career", "business", "roadmap", "opportunity"].includes(item.type)) continue;
        if (isSaved(item.key)) continue;
        toggleSave({
          key: item.key,
          type: item.type as "career" | "business" | "roadmap" | "opportunity",
          id: item.id ?? item.key,
          title: item.title,
          href: item.href,
          note: item.note,
        });
        added += 1;
      }
      setNotice(`Imported ${added} new item${added === 1 ? "" : "s"}. Existing saves were kept.`);
    } catch {
      setNotice("That file could not be read as a Career OS plan.");
    }
  };

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">My plan</p>
          <h1 className="mt-1 font-display text-4xl font-semibold">Your saved map</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Careers, businesses and roadmaps you save are kept in this browser. Export a JSON copy to move your plan
            to another device — no account needed.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportPlan}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold hover:border-primary/50"
          >
            <Download className="h-3.5 w-3.5" /> Export Plan (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold hover:border-primary/50"
          >
            <Upload className="h-3.5 w-3.5" /> Import Plan
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importPlan(f);
              e.target.value = "";
            }}
          />
          {saved.length > 0 && (
            <button onClick={clearSaved} className="inline-flex items-center gap-1 rounded-full border border-destructive/30 px-4 py-2 text-xs font-bold text-destructive">
              <Trash2 className="h-3.5 w-3.5" /> Clear all
            </button>
          )}
        </div>
      </div>

      {notice && (
        <p className="mt-4 rounded-lg border border-[#5c6b4a]/30 bg-[#5c6b4a]/8 px-4 py-2 text-xs font-semibold text-[#41502f]">
          {notice}
        </p>
      )}

      {quizResult && quizResult.items.length > 0 && (
        <section className="mt-6 rounded-xl border border-[#5c6b4a]/30 bg-[#5c6b4a]/8 p-5">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-[#5c6b4a]" />
            <h2 className="font-display text-xl font-semibold">Your Career OS Compass result</h2>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {quizResult.items.map((it) => (
              <Link key={it.occupation.serial} href={`/career/${it.occupation.serial}`} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary/50">
                {it.occupation.serial} · {it.occupation.title}
              </Link>
            ))}
          </div>
          <Link href="/quiz" className="mt-3 inline-block text-xs font-bold text-[#5c6b4a] link-underline">Retake the quiz →</Link>
        </section>
      )}

      {saved.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-border p-12 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-3 font-display text-xl font-semibold">Nothing saved yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Open any career or business and tap “Save to My Plan”.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link href="/explore" className="rounded-full bg-[#D97A4E] px-5 py-2.5 text-sm font-bold text-[#172233]">Explore careers</Link>
            <Link href="/quiz" className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold">Take the quiz</Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {(Object.keys(groups) as (keyof typeof groups)[]).map((type) => {
            const items = groups[type];
            if (items.length === 0) return null;
            const Icon = ICONS[type];
            return (
              <section key={type}>
                <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
                  <Icon className="h-5 w-5 text-[#D97A4E]" />
                  {type === "career" ? "Careers" : type === "business" ? "Businesses" : type === "roadmap" ? "Roadmaps" : "Opportunities"}
                  <span className="text-base font-normal text-muted-foreground">({items.length})</span>
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <div key={item.key} className="atlas-card flex items-start justify-between gap-3 p-4">
                      <Link href={item.href} className="min-w-0">
                        <span className="block truncate font-display text-lg font-semibold hover:text-primary">{item.title}</span>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">Saved {new Date(item.addedAt).toLocaleDateString()}</span>
                      </Link>
                      <button
                        onClick={() => toggleSave(item)}
                        className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-destructive"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
