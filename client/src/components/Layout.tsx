import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Sparkles,
} from "lucide-react";
import { CompassMark } from "./CompassMark";
import { useMarg } from "@/contexts/MargContext";
import { searchOccupations, CATALOG_STATS } from "@/data/catalog";

const PRIMARY = [
  { href: "/home", label: "Sectors" },
  { href: "/explore", label: "Explore Careers" },
  { href: "/jobs", label: "All Jobs" },
  { href: "/government", label: "Government Jobs" },
  { href: "/businesses", label: "Business Explorer" },
];

const MORE = [
  { href: "/discover", label: "Career OS Compass (Career Quiz)" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/compare", label: "Compare" },
  { href: "/opportunities", label: "Opportunities & Portals" },
  { href: "/employers", label: "Employer Resources" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const { saved } = useMarg();
  const results = q.trim() ? searchOccupations(q, 8) : [];

  const isActive = (href: string) =>
    location === href || (href !== "/" && location.startsWith(href + "/"));

  if (location === "/workspace") return <>{children}</>;

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#E0B44C] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#121A26]"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-[#0E1621]/90 backdrop-blur-md">
        <div className="container flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Career OS home">
            <span className="text-[#D97A4E]">
              <CompassMark className="h-9 w-9" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-2xl font-semibold tracking-tight text-[#F5F2EB]">
                Career OS
              </span>
              <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#E0B44C]">
                Every Profession · One Map
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {PRIMARY.map((l) => (
              <Link key={l.href} href={l.href} className="nav-link" data-active={isActive(l.href)} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
            <div className="relative">
              <button
                className="nav-link inline-flex items-center gap-1"
                data-active={MORE.some((m) => isActive(m.href))}
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
              >
                More <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {moreOpen && (
                <>
                  <button className="fixed inset-0 z-40 cursor-default" aria-hidden onClick={() => setMoreOpen(false)} />
                  <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-xl border border-border bg-card p-2 shadow-xl">
                    {MORE.map((m) => (
                      <Link
                        key={m.href}
                        href={m.href}
                        onClick={() => setMoreOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary"
                      >
                        {m.label}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-primary sm:flex"
              aria-label="Search careers"
              aria-haspopup="dialog"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              href="/discover"
              className="hidden items-center gap-1.5 rounded-full bg-[#D97A4E] px-4 py-2 text-xs font-bold text-[#172233] shadow-sm transition hover:bg-[#8f3a16] md:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Confused? Take the Quiz
            </Link>

            <Link
              href="/my-plan"
              className="hidden rounded-full border border-border bg-card px-3.5 py-2 text-xs font-bold hover:border-primary/50 sm:inline-flex"
            >
              My Plan
              {saved.length > 0 && (
                <span className="ml-1 rounded-full bg-[#D97A4E] px-1.5 py-0.5 text-[10px] font-bold text-[#172233]">
                  {saved.length}
                </span>
              )}
            </Link>

            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-card lg:hidden">
            <div className="container grid gap-1 py-3">
              {[...PRIMARY, ...MORE].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-secondary"
                  data-active={isActive(l.href)}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/discover"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D97A4E] px-4 py-2.5 text-sm font-bold text-[#172233]"
              >
                <Sparkles className="h-4 w-4" /> Confused? Take the Career Quiz
              </Link>
              <Link
                href="/my-plan"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-bold"
              >
                My Plan ({saved.length})
              </Link>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/45 p-4 pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search careers"
          onClick={() => setSearchOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSearchOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search a role, alias or serial — try “Railway JE”"
                className="w-full bg-transparent py-3 text-sm outline-none"
                aria-label="Search query"
              />
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 max-h-80 overflow-y-auto">
              {results.map((o) => (
                <Link
                  key={o.serial}
                  href={`/career/${o.serial}`}
                  onClick={() => {
                    setSearchOpen(false);
                    setQ("");
                  }}
                  className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-secondary"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="font-mono text-[11px] text-[#D97A4E]">{o.serial}</span>
                    <span className="truncate font-semibold">{o.title}</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{o.sectorName}</span>
                </Link>
              ))}
              {q.trim() && results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">No match. Try a broader role name.</p>
              )}
              {!q.trim() && (
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                  Search across {CATALOG_STATS.total} occupations, including aliases such as “JE” or “loco pilot”.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>

      <footer className="mt-16 border-t border-border bg-[#131C2B]/60 pb-24">
        <div className="container grid gap-10 py-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-[#D97A4E]">
                <CompassMark className="h-8 w-8" />
              </span>
              <span className="font-display text-xl font-semibold">Career OS</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Every profession. Every possibility. Every voice. Every dance. One map.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              A discovery platform for students, graduates, career switchers and entrepreneurs.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-3">Explore</p>
            <ul className="space-y-2 text-sm">
              {PRIMARY.slice(1).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-primary">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Tools</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/discover" className="hover:text-primary">Career OS Compass</Link></li>
              <li><Link href="/roadmaps" className="hover:text-primary">Roadmaps</Link></li>
              <li><Link href="/compare" className="hover:text-primary">Compare</Link></li>
              <li><Link href="/my-plan" className="hover:text-primary">My Plan</Link></li>
              <li><Link href="/opportunities" className="hover:text-primary">Opportunities</Link></li>
              <li><Link href="/employers" className="hover:text-primary">For Employers</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Good to know</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Career OS provides career information and official links. It does not guarantee admission, selection, income or
              outcomes. Always verify eligibility, fees and dates on the official source before acting.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Source quality is labelled: official government, official employer, verified training provider, established
              job platform, or unverified external.
            </p>
          </div>
        </div>
        <div className="border-t border-border/70">
          <div className="container flex flex-col gap-2 py-4 pb-24 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Career OS · Universal World of Work</p>
            <p>Built for every honest profession, with equal respect.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
