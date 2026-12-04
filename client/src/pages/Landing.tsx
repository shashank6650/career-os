import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Compass,
  Sparkles,
  BookOpen,
  Map,
  Route,
  ShieldCheck,
  GraduationCap,
  School,
  Users,
  RefreshCw,
  Check,
} from "lucide-react";
import { CompassMark } from "@/components/CompassMark";
import { WorldMap } from "@/components/WorldMap";
import { SECTORS } from "@/data/sectors";
import { careersInSector, CATALOG_STATS, OCCUPATIONS, resolveCareer } from "@/data/catalog";
import { BUSINESS_STATS } from "@/data/businesses";
import { PATHWAYS } from "@/data/jobs";

const JOURNEY = [
  {
    icon: School,
    title: "After Class 10",
    eligibility: "Class 10 passed",
    body: "Polytechnic diplomas, ITI trades, Class 12 stream choices, and the railway and defence entries that open at this stage.",
    href: "/roadmaps",
    cta: "See Class 10 routes",
  },
  {
    icon: BookOpen,
    title: "After Class 12",
    eligibility: "Class 12 passed",
    body: "Degree courses, entrance exams such as JEE, NEET and CUET, and government recruitment that accepts Class 12.",
    href: "/roadmaps",
    cta: "See Class 12 routes",
  },
  {
    icon: Users,
    title: "College Student",
    eligibility: "Currently enrolled",
    body: "Compare branches and specialisations, plan internships, and build the skills that lead into a first role.",
    href: "/explore",
    cta: "Explore careers",
  },
  {
    icon: GraduationCap,
    title: "Graduate",
    eligibility: "Bachelor's degree",
    body: "Graduate-level recruitment pathways, their eligibility and application windows, in government and private sectors.",
    href: "/jobs",
    cta: "See graduate jobs",
  },
];

const COMPASS_POINTS = [
  "Interest-based insights from your own answers",
  "Work-style preferences — people, ideas, data or things",
  "Three suggested career directions",
  "Plain reasons behind every suggestion",
  "Links to explore each direction further",
];

export default function Landing() {
  const [heroKey, setHeroKey] = useState(0);
  useEffect(() => {
    const replay = () => setHeroKey((k) => k + 1);
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) replay();
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);
  const pool = useMemo(() => OCCUPATIONS.filter((o) => o.coverage === "Detailed profile"), []);
  const [index, setIndex] = useState(0);
  const featured = pool[index % Math.max(pool.length, 1)];
  const related = (featured?.relatedCareers ?? [])
    .map((t) => resolveCareer(t))
    .filter((o): o is NonNullable<typeof o> => Boolean(o))
    .slice(0, 4);

  return (
    <div>
      {/* Hero — midnight, editorial */}
      <section className="relative overflow-hidden bg-[#0c1422] text-[#F5F2EB]">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(60% 80% at 78% 35%, rgba(201,162,39,0.16), transparent 60%), radial-gradient(50% 60% at 15% 90%, rgba(168,72,31,0.18), transparent 70%)",
          }}
          aria-hidden
        />
        <div className="container relative grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div key={heroKey} className="animate-fade-rise">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9a227]">
              Career OS · The map of every profession
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              One question can change how you see your future.
            </h1>
            <p className="mt-4 font-display text-2xl italic text-[#c9a227] sm:text-3xl">What could you become?</p>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#cfc7b4] sm:text-base">
              Explore hundreds of possibilities. Discover what interests you. Find a path that starts where you are
              today — from Class 10 to your first job, with eligibility, education routes and real next steps.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/discover"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#D97A4E] px-5 py-3 text-sm font-bold text-[#172233] shadow-lg shadow-black/20 transition hover:bg-[#c05a2c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1422]"
              >
                Explore My Possibilities <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#c9a227]/50 px-5 py-3 text-sm font-bold text-[#F5F2EB] transition hover:border-[#c9a227] hover:bg-[#c9a227]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1422]"
              >
                <Sparkles className="h-4 w-4 text-[#c9a227]" /> Take the Career OS Compass
              </Link>
              <Link
                href="/workspace"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D46562] bg-[#172233] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#E07A77] hover:bg-[#1D293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D46562] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1422]"
              >
                <Compass className="h-4 w-4 text-[#E07A77]" /> Career Workspace <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-1.5 text-xs text-[#cfc7b4]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#c9a227]" /> No pressure to decide your future today. Just start
              exploring.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md" aria-hidden>
            <div className="relative aspect-square">
              {[1, 0.72, 0.44].map((scale) => (
                <div
                  key={scale}
                  className="absolute inset-0 rounded-full border border-[#c9a227]/25"
                  style={{ transform: `scale(${scale})` }}
                />
              ))}
              <div className="absolute inset-0 flex items-center justify-center text-[#c9a227]">
                <CompassMark className="h-40 w-40 animate-slow-spin sm:h-52 sm:w-52" />
              </div>
              {SECTORS.slice(0, 10).map((s, i) => {
                const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
                return (
                  <span
                    key={s.id}
                    className="absolute h-2.5 w-2.5 rounded-full border border-[#131C2B]/50"
                    style={{
                      background: s.accent,
                      left: `${50 + Math.cos(angle) * 44}%`,
                      top: `${50 + Math.sin(angle) * 44}%`,
                    }}
                  />
                );
              })}
              <div className="absolute inset-x-6 bottom-0 rounded-xl border border-[#c9a227]/30 bg-[#101a2b]/90 p-3 text-center backdrop-blur-sm">
                <p className="font-display text-lg text-[#F5F2EB]">27 sectors · {CATALOG_STATS.total} occupations</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#c9a227]">
                  Every one a real record
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* World of Work map */}
      <section className="relative overflow-hidden border-b border-[#c9a227]/20 bg-[#0c1422] text-[#F5F2EB]">
        <div className="container relative py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9a227]">The World of Work</p>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                27 sectors. One map. Your place in it.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cfc7b4]">
                Select a node to see the occupations inside it — every entry comes from the Career OS catalogue, not a
                placeholder.
              </p>
            </div>
            <Link href="/home" className="text-sm font-bold text-[#c9a227] hover:underline">
              Open the full sector grid →
            </Link>
          </div>
          <div className="mt-8">
            <WorldMap />
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="border-b border-border bg-[#f7f0e2]" aria-labelledby="journey-heading">
        <div className="container py-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2 !text-[#7a5c2e]">Where are you in your journey?</p>
            <h2 id="journey-heading" className="font-display text-3xl font-semibold text-[#1A1F2B]">
              Start from where you actually are
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Each route opens existing Career OS pathways and states the eligibility they require — no invented shortcuts.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((e) => (
              <Link
                key={e.title}
                href={e.href}
                className="atlas-card group flex h-full flex-col p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A4E] focus-visible:ring-offset-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5c6b4a]/10 text-[#5c6b4a]">
                    <e.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#5c6b4a]/25 bg-[#5c6b4a]/5 px-2 py-0.5 text-[10px] font-bold text-[#5c6b4a]">
                    {e.eligibility}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug group-hover:text-primary">
                  {e.title}
                </h3>
                <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-muted-foreground">{e.body}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-primary">
                  {e.cta} <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured career */}
      {featured && (
        <section className="container py-14" aria-labelledby="featured-heading">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="eyebrow mb-2">Featured profession</p>
              <h2 id="featured-heading" className="font-display text-3xl font-semibold leading-tight">
                A profession you may never have considered
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Career OS holds {CATALOG_STATS.total} numbered occupations, each with its own record. This is one of them —
                drawn from the same catalogue that powers every career page.
              </p>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % Math.max(pool.length, 1))}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D97A4E]/40 bg-card px-5 py-2.5 text-sm font-bold text-[#D97A4E] transition hover:border-[#D97A4E] hover:bg-[#D97A4E]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A4E] focus-visible:ring-offset-2"
              >
                <RefreshCw className="h-4 w-4" /> Show me another profession
              </button>
              <p className="mt-3 text-[11px] text-muted-foreground">
                Showing a detailed profile {index + 1} of {pool.length}.
              </p>
            </div>

            <div className="atlas-card overflow-hidden">
              <div className="border-b border-border bg-[#131C2B]/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#D97A4E]/30 bg-[#D97A4E]/5 px-2.5 py-1 font-mono text-[11px] font-bold text-[#D97A4E]">
                    {featured.serial}
                  </span>
                  <span className="text-[11px] font-semibold text-muted-foreground">{featured.sectorName}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{featured.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {featured.whatItIs || featured.summary}
                </p>
              </div>

              <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#D97A4E]">Required skills</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {featured.skills.slice(0, 6).map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border bg-secondary/50 px-2 py-0.5 text-[11px] text-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#D97A4E]">Entry routes</p>
                  <ul className="mt-2 space-y-1.5">
                    {(featured.entranceExams.length ? featured.entranceExams : featured.howToStart)
                      .slice(0, 3)
                      .map((s) => (
                        <li key={s} className="flex gap-1.5 text-[12px] leading-relaxed text-muted-foreground">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#5c6b4a]" /> {s}
                        </li>
                      ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#D97A4E]">Education pathway</p>
                  <ol className="mt-2 space-y-2">
                    {featured.educationRoute.slice(0, 4).map((s, i) => (
                      <li key={s} className="flex gap-2 text-[12px] leading-relaxed text-muted-foreground">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#5c6b4a]/10 text-[9px] font-bold text-[#5c6b4a]">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#D97A4E]">Related occupations</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {related.map((r) => (
                      <Link
                        key={r.serial}
                        href={`/career/${r.serial}`}
                        className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground transition hover:border-[#D97A4E]/50 hover:text-[#D97A4E]"
                      >
                        {r.title}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/career/${featured.serial}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                  >
                    Read the full {featured.title} profile <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Compass feature */}
      <section className="relative overflow-hidden bg-[#0c1422] text-[#F5F2EB]" aria-labelledby="compass-heading">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(50% 70% at 80% 20%, rgba(201,162,39,0.18), transparent 65%)" }}
          aria-hidden
        />
        <div className="container relative grid gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="flex items-center gap-6">
            <CompassMark className="h-24 w-24 shrink-0 text-[#c9a227] sm:h-32 sm:w-32" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9a227]">Career OS Compass</p>
              <h2 id="compass-heading" className="mt-2 font-display text-3xl font-semibold leading-tight">
                Don't know where to begin? Start with yourself.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cfc7b4]">
                Twenty-five questions about interests, strengths and work style. About four minutes. No sign-in.
              </p>
              <Link
                href="/quiz"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-6 py-3 text-sm font-bold text-[#0c1422] transition hover:bg-[#dcb63c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131C2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1422]"
              >
                <Compass className="h-4 w-4" /> Take the Career OS Compass
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#c9a227]/25 bg-[#101a2b]/80 p-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#c9a227]">What you receive</p>
            <ul className="mt-3 space-y-2.5">
              {COMPASS_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[13px] leading-relaxed text-[#F5F2EB]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c9a227]" /> {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[#c9a227]/20 pt-3 text-[11px] leading-relaxed text-[#cfc7b4]">
              The result is a starting point drawn from your answers — not a guaranteed career prediction.
            </p>
          </div>
        </div>
      </section>

      {/* Scale */}
      <section className="container py-14" aria-labelledby="scale-heading">
        <div className="text-center">
          <p className="eyebrow mb-2">The scale of the map</p>
          <h2 id="scale-heading" className="font-display text-3xl font-semibold">
            Real records, verified counts
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Every number below is read directly from the catalogue at build time — nothing is typed in by hand.
          </p>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: SECTORS.length, label: "sectors of work", href: "/home", hint: "Browse every sector" },
            { n: CATALOG_STATS.total, label: "occupations on record", href: "/explore", hint: "Explore occupations" },
            { n: BUSINESS_STATS.total, label: "business models", href: "/businesses", hint: "Explore business ideas" },
            { n: PATHWAYS.length, label: "recruitment pathways", href: "/jobs", hint: "See recruitment routes" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              aria-label={`${s.n} ${s.label} — ${s.hint}`}
              className="atlas-card group p-5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A4E] focus-visible:ring-offset-2"
            >
              <span className="block font-display text-4xl font-semibold text-[#D97A4E]">{s.n}</span>
              <span className="mt-1 block text-[12px] font-semibold text-foreground">{s.label}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-[#5c6b4a]">
                {s.hint} <ArrowRight className="h-2.5 w-2.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          {CATALOG_STATS.detailed} detailed profiles · {CATALOG_STATS.catalogue} catalogue entries ·{" "}
          {CATALOG_STATS.reconciled} duplicates reconciled
        </p>
      </section>

      {/* Why Career OS exists */}
      <section className="border-t border-border bg-[#131C2B]/60" aria-labelledby="why-heading">
        <div className="container grid gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow mb-2">Why Career OS exists</p>
            <h2 id="why-heading" className="font-display text-3xl font-semibold leading-tight">
              Most students choose from the few careers they happen to see.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Career awareness in India is narrow. A student may know about medicine, engineering and government
              service, while hundreds of real occupations — in railways, ports, surveying, conservation, food
              technology, music, sports, skilled trades and small business — never enter the conversation. The result
              is not a lack of ambition, but a lack of exposure.
            </p>
            <p>
              Career OS is an attempt to widen that view. It catalogues {CATALOG_STATS.total} occupations across{" "}
              {SECTORS.length} sectors, writes down what each one actually does, the eligibility it requires and the
              education route that leads there, and links official sources so a claim can be checked rather than
              taken on faith.
            </p>
            <p>
              The goal is not to decide a student's future. It is to make sure the decision is made with a wider map in
              hand.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/explore"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B44C]/45 bg-[#131C2B] px-4 py-2 text-[12px] font-bold text-[#F5F2EB] transition hover:border-[#E0B44C] hover:text-[#E0B44C]"
              >
                <Map className="h-3.5 w-3.5 text-[#E0B44C]" /> Explore the full map
              </Link>
              <Link
                href="/roadmaps"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B44C]/45 bg-[#131C2B] px-4 py-2 text-[12px] font-bold text-[#F5F2EB] transition hover:border-[#E0B44C] hover:text-[#E0B44C]"
              >
                <Route className="h-3.5 w-3.5 text-[#E0B44C]" /> Follow a roadmap
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
