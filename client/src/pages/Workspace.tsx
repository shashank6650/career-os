import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Briefcase,
  CalendarClock,
  Check,
  ChevronRight,
  Compass,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Menu,
  Mic,
  MicOff,
  Pause,
  Play,
  Plus,
  Sparkles,
  Target,
  Trash2,
  User,
  X,
} from "lucide-react";
import { OCCUPATIONS, OCCUPATION_BY_SERIAL, searchOccupations } from "@/data/catalog";
import { EDUCATION_LEVELS, groupOf } from "@/data/discover";
import { SECTORS } from "@/data/sectors";
import { useMarg } from "@/contexts/MargContext";
import type { Occupation } from "@/data/types";

const WS_KEY = "marg.workspace.v1";

type ProjectStatus = "todo" | "doing" | "done";
type AppStatus = "Saved" | "Applied" | "Interview" | "Offer";

interface Task {
  id: string;
  text: string;
  done: boolean;
}
interface Application {
  id: string;
  role: string;
  org: string;
  link: string;
  deadline: string;
  status: AppStatus;
}
interface Reminder {
  id: string;
  title: string;
  date: string;
  done: boolean;
}
interface JournalEntry {
  id: string;
  text: string;
  at: string;
}

interface WsState {
  career: string;
  done: number[];
  simple: boolean;
  paused: boolean;
  muted: boolean;
  tasks: Task[];
  skills: string[];
  projects: Record<string, ProjectStatus>;
  tracker: Application[];
  identity: Record<string, boolean>;
  simNotes: Record<string, string>;
  simCompare: string;
  journal: JournalEntry[];
  reminders: Reminder[];
}

const DEFAULT_WS: WsState = {
  career: "1330",
  done: [],
  simple: true,
  paused: false,
  muted: false,
  tasks: [],
  skills: [],
  projects: {},
  tracker: [],
  identity: {},
  simNotes: {},
  simCompare: "1331",
  journal: [],
  reminders: [],
};

function readWs(): WsState {
  try {
    const raw = localStorage.getItem(WS_KEY);
    if (!raw) return DEFAULT_WS;
    return { ...DEFAULT_WS, ...(JSON.parse(raw) as Partial<WsState>) };
  } catch {
    return DEFAULT_WS;
  }
}

const uid = () => Math.random().toString(36).slice(2, 9);

interface Step {
  id: number;
  title: string;
  kind: string;
  minutes: number;
  body: string;
}

function buildSteps(o: Occupation): Step[] {
  const list = [
    { title: "Get curious about the work", kind: "Explore", minutes: 30, body: o.summary },
    {
      title: "Check eligibility in the official source",
      kind: "Verify",
      minutes: 45,
      body: `${o.eligibility} Always confirm this in the current official notification before acting on it.`,
    },
    {
      title: "Map the education route",
      kind: "Plan",
      minutes: 40,
      body: o.educationRoute.slice(0, 3).join(" → ") || "No single fixed route — check institution requirements.",
    },
    {
      title: "Note the entrance exams and dates",
      kind: "Exam",
      minutes: 30,
      body: o.entranceExams.length ? o.entranceExams.join(" · ") : "No single entrance exam for this role — check the employer or institution.",
    },
    {
      title: `Build your first step in ${o.skills[0] ?? "the core skill"}`,
      kind: "Skill",
      minutes: 45,
      body: `Start with ${o.skills.slice(0, 3).join(", ")}. Pick one and give it two focused sessions this week.`,
    },
    {
      title: "Try a small practice project",
      kind: "Practice",
      minutes: 60,
      body: o.howToStart[0] ?? "Pick a tiny, finishable task that looks like a real day of this work.",
    },
    {
      title: "Talk to someone already doing it",
      kind: "Connect",
      minutes: 30,
      body: `Ask one person working as ${o.title.toLowerCase()} what their week actually looks like, and what they wish they had known earlier.`,
    },
    {
      title: "Prepare your first application or portfolio",
      kind: "Apply",
      minutes: 45,
      body: o.howToStart[1] ?? "Collect one piece of evidence — a project, a certificate or a short write-up — that shows the skill you claim.",
    },
    {
      title: "Review and choose your next step",
      kind: "Review",
      minutes: 20,
      body: o.progression[0] ?? "Look back at what you finished, then pick the next small step rather than the whole ladder.",
    },
  ];
  return list.map((s, i) => ({ id: i + 1, ...s }));
}

const starterTasks = (o: Occupation): Task[] =>
  [
    `Read one real job description for ${o.title.toLowerCase()}`,
    `Write down what ${o.skills[0] ?? "the core skill"} actually means in daily work`,
    `Find one free lesson or video on ${o.skills[1] ?? "the core skill"}`,
    o.howToStart[0] ?? "Try one small practice exercise",
    `Ask someone in ${o.sectorName.toLowerCase()} one honest question`,
    "Save two official links to check eligibility later",
  ].map((text) => ({ id: uid(), text, done: false }));

const learnModules = (o: Occupation) => {
  const base = o.skills.slice(0, 6);
  if (base.length === 5) base.push(`${o.sectorName} portfolio check-in`);
  const skills = base.length < 4 ? [...base, `${o.title} fundamentals`, `${o.sectorName} tools tour`, `First week on the job`].slice(0, 4) : base;
  return skills.map((s, i) => ({
    id: `skill-${i}`,
    title: `${s} essentials`,
    difficulty: ["Beginner", "Intermediate", "Core"][i % 3],
    minutes: [45, 60, 90][i % 3],
    source: i % 2 === 0 ? "Free video + practice" : "Official documentation",
  }));
};

const projectsFor = (o: Occupation) =>
  [
    { id: "p1", title: `A tiny ${o.skills[0] ?? "core"} warm-up`, scope: o.howToStart[0] ?? "Finish one small task end to end.", minutes: 60 },
    { id: "p2", title: `A two-hour ${o.title.split(" ")[0].toLowerCase()} taster`, scope: "Copy a real example, then change one thing to make it yours.", minutes: 120 },
    { id: "p3", title: "A shareable sample of your work", scope: "Polish one piece enough to show a friend or teacher.", minutes: 180 },
    { id: "p4", title: `A mini case study in ${o.sectorName}`, scope: "Pick a real organisation and describe how you would approach this work there.", minutes: 150 },
  ].map((p) => ({ ...p, difficulty: ["Beginner", "Beginner", "Intermediate", "Intermediate"][Number(p.id.slice(1)) - 1] ?? "Beginner" }));

const identityItems = [
  { id: "resume", title: "Resume", hint: "One page, honest, with two pieces of evidence." },
  { id: "linkedin", title: "LinkedIn / Portfolio", hint: "A simple page that says what you do and shows one example." },
  { id: "github", title: "GitHub / Work samples", hint: "Two or three finished pieces, each with a short note." },
  { id: "interview", title: "Interview prep", hint: "Practise three answers out loud, including 'why this work?'." },
];

const PORTALS = [
  { title: "National Scholarship Portal", url: "https://scholarships.gov.in", label: "Government portal" },
  { title: "AICTE Internship Portal", url: "https://internship.aicte-india.org", label: "Government portal" },
  { title: "Unstop challenges & hackathons", url: "https://unstop.com", label: "Community platform" },
  { title: "National Career Service", url: "https://www.ncs.gov.in", label: "Government portal" },
];

const NAV_GROUPS: { label: string; items: { key: string; label: string; icon: typeof Compass; href?: string }[] }[] = [
  {
    label: "Workspace",
    items: [
      { key: "overview", label: "Overview", icon: LayoutDashboard },
      { key: "map", label: "Career Map", icon: Compass },
      { key: "library", label: "Career Library", icon: Layers },
      { key: "tasks", label: "Tasks", icon: Target },
      { key: "profile", label: "Career Profile", icon: User },
    ],
  },
  {
    label: "Grow & create",
    items: [
      { key: "learn", label: "Learn & Upskill", icon: BookOpen },
      { key: "projects", label: "Projects", icon: FolderKanban },
      { key: "opportunities", label: "Opportunities", icon: Briefcase },
      { key: "tracker", label: "Job Tracker", icon: CalendarClock },
      { key: "identity", label: "Professional Identity", icon: GraduationCap },
    ],
  },
  {
    label: "Explore & reflect",
    items: [
      { key: "simulator", label: "Career Simulator", icon: Sparkles },
      { key: "genie", label: "Focus Genie", icon: Sparkles },
      { key: "future", label: "Future Self", icon: Sparkles },
    ],
  },
  {
    label: "Preferences",
    items: [{ key: "reminders", label: "Reminders", icon: Bell }],
  },
];

const card = "rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#172233] p-5 sm:p-6";
const inner = "rounded-xl border border-[rgba(255,255,255,0.10)] bg-[#1D293B]";
const btnPrimary =
  "inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#C4514F] to-[#A83E3D] px-4 py-2 text-[12.5px] font-bold text-white transition hover:-translate-y-0.5 hover:from-[#D45E5C] hover:to-[#B54845]";
const btnGhost =
  "inline-flex items-center gap-1.5 rounded-xl border border-[rgba(255,255,255,0.12)] px-3 py-2 text-[12px] font-semibold text-[#CBD5E1] transition hover:bg-[#1D293B] hover:text-white";
const inputCls =
  "w-full rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#0E1520] px-3 py-2 text-[13px] text-[#F8FAFC] placeholder:text-[#64748B] outline-none focus:border-[#D46562]";
const selectCls =
  "w-full appearance-none rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#172233] px-3 py-2 pr-9 text-[13px] text-[#F8FAFC] outline-none focus:border-[#D46562] [&>option]:bg-[#172233] [&>option]:text-[#F8FAFC]";
const eyebrow = "text-[10px] font-bold uppercase tracking-[0.2em] text-[#E07A77]";

export default function Workspace() {
  const [, navigate] = useLocation();
  const { saved } = useMarg();
  const [ws, setWs] = useState<WsState>(DEFAULT_WS);
  const [view, setViewRaw] = useState("map");
  const viewLabel =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.key === view)?.label ?? "Overview";
  const setView = (next: string) => {
    setViewRaw(next);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(1);
  const [switcher, setSwitcher] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setWs(readWs());
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(WS_KEY, JSON.stringify(ws));
    } catch {
      /* storage may be unavailable */
    }
  }, [ws]);

  const career = OCCUPATION_BY_SERIAL[ws.career] ?? OCCUPATION_BY_SERIAL["1330"] ?? OCCUPATIONS[0];
  const steps = useMemo(() => buildSteps(career), [career]);

  // seed starter tasks once per career
  useEffect(() => {
    setWs((s) => (s.tasks.length ? s : { ...s, tasks: starterTasks(career) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const modules = useMemo(() => learnModules(career), [career]);
  const projects = useMemo(() => projectsFor(career), [career]);

  const pendingTasks = ws.tasks.filter((t) => !t.done).length;
  const pendingReminders = ws.reminders.filter((r) => !r.done).length;
  const identityDone = identityItems.filter((i) => ws.identity[i.id]).length;
  const projectsDone = projects.filter((p) => ws.projects[p.id] === "done").length;
  const skillsDone = modules.filter((m) => ws.skills.includes(m.id)).length;

  const totalItems = steps.length + ws.tasks.length + modules.length + projects.length + identityItems.length + ws.reminders.length;
  const completedItems = ws.done.length + (ws.tasks.length - pendingTasks) + skillsDone + projectsDone + identityDone + (ws.reminders.length - pendingReminders);
  const pct = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;
  const roadmapPct = Math.round((ws.done.length / steps.length) * 100);
  const nextStep = steps.find((s) => !ws.done.includes(s.id)) ?? steps[steps.length - 1];

  const quiz = (() => {
    try {
      const raw = localStorage.getItem("marg.discover.v1");
      if (!raw) return null;
      const parsed = JSON.parse(raw) as {
        answers?: { level?: string; name?: string; picks?: Record<string, unknown>; ratings?: Record<string, unknown> };
        done?: boolean;
      };
      const lvl = parsed.answers?.level;
      if (!lvl) return null;
      const answered = Object.keys(parsed.answers?.picks ?? {}).length + Object.keys(parsed.answers?.ratings ?? {}).length;
      return {
        label: EDUCATION_LEVELS.find((l) => l.id === lvl)?.label ?? lvl,
        group: groupOf(lvl),
        name: parsed.answers?.name,
        answered,
        done: Boolean(parsed.done),
      };
    } catch {
      return null;
    }
  })();

  const savedCareers = saved.filter((s) => s.type === "career" && OCCUPATION_BY_SERIAL[s.id]);

  const patch = (p: Partial<WsState>) => setWs((s) => ({ ...s, ...p }));

  const toggleDone = (id: number) =>
    setWs((s) => ({ ...s, done: s.done.includes(id) ? s.done.filter((x) => x !== id) : [...s.done, id] }));

  const pickCareer = (serial: string) => {
    setWs((s) => ({ ...s, career: serial, done: [], tasks: [], skills: [], projects: {}, simNotes: {} }));
    setSwitcher(false);
    setView("map");
  };

  const results = query.trim() ? searchOccupations(query, 8) : OCCUPATIONS.slice(0, 8);

  return (
    <div className={`relative min-h-screen bg-[#0E1520] text-[#F8FAFC] ${ws.paused ? "motion-paused" : ""}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="absolute -left-40 top-16 h-[720px] w-[720px] text-[#C4514F] opacity-[0.10]" viewBox="0 0 400 400" fill="none">
          {[70, 120, 165, 195].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1" strokeDasharray={r === 195 ? "2 9" : undefined} />
          ))}
          <path d="M200 8v384M8 200h384" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 12" />
        </svg>
        <svg className="absolute -right-48 bottom-0 h-[680px] w-[680px] text-[#E0B44C] opacity-[0.07]" viewBox="0 0 400 400" fill="none">
          {[80, 140, 190].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1" />
          ))}
        </svg>
        <div className="animate-breathe absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,81,79,0.12),transparent_70%)]" />
      </div>

      <div className="relative flex">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-[280px] shrink-0 overflow-y-auto border-r border-[rgba(255,255,255,0.08)] bg-[#131C2B] px-4 py-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D46562]/60">
                <Compass className="h-4 w-4 text-[#E07A77]" />
              </span>
              <span className="font-display text-xl font-semibold tracking-[0.18em] text-white">Career OS</span>
            </Link>
            <button type="button" onClick={() => setOpen(false)} className="lg:hidden" aria-label="Close menu">
              <X className="h-5 w-5 text-[#94A3B8]" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSwitcher(true)}
            className="mt-6 w-full rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#172233] p-4 text-left transition hover:border-[#D46562]/50"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C4514F] text-sm font-bold text-white">
                {(quiz?.name || "M").slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-white">{quiz?.name || "Your workspace"}</p>
                <p className="truncate text-[11px] text-[#94A3B8]">{quiz?.label || "Add your stage in Discover"}</p>
              </div>
            </div>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E07A77]">Active path</p>
            <p className="mt-1 line-clamp-2 text-[12.5px] font-semibold text-white">{career.title}</p>
            <p className="mt-1 text-[10.5px] text-[#94A3B8]">Click to switch career</p>
          </button>

          <nav className="mt-6 space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="px-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#64748B]">{group.label}</p>
                <div className="mt-2 space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = view === item.key;
                    if (item.href) {
                      return (
                        <Link
                          key={item.key}
                          href={item.href}
                          className="flex items-center gap-2.5 rounded-xl border border-transparent px-3 py-2.5 text-[12.5px] font-medium text-[#CBD5E1] transition hover:border-[rgba(255,255,255,0.10)] hover:bg-[#172233]"
                        >
                          <Icon className="h-4 w-4 text-[#94A3B8]" /> {item.label}
                        </Link>
                      );
                    }
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          setView(item.key);
                          setOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-[12.5px] font-medium transition ${
                          active
                            ? "border-[#D46562] bg-[rgba(196,81,79,0.14)] text-white"
                            : "border-transparent text-[#CBD5E1] hover:border-[rgba(255,255,255,0.10)] hover:bg-[#172233]"
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${active ? "text-[#E07A77]" : "text-[#94A3B8]"}`} /> {item.label}
                        {item.key === "tasks" && pendingTasks > 0 && (
                          <span className="ml-auto rounded-full bg-[#C4514F] px-1.5 py-0.5 text-[10px] font-bold text-white">{pendingTasks}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <main id="main-content" className="min-w-0 flex-1" aria-label="Career workspace">
          <div className="flex items-center justify-between gap-3 border-b border-[rgba(255,255,255,0.08)] bg-[#131C2B]/80 px-4 py-3 backdrop-blur sm:px-6">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setOpen(true)} className="lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5 text-[#94A3B8]" />
              </button>
              <div>
                <p className="text-[11.5px] text-[#94A3B8]">
                  Workspace <span className="mx-1 text-[#475569]">›</span> {viewLabel}
                </p>
                <Link href="/" className="mt-0.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#E07A77] hover:underline">
                  <ArrowLeft className="h-3 w-3" /> Back to Career OS
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setView("reminders")}
                className="relative rounded-full border border-[rgba(255,255,255,0.10)] p-2 hover:bg-[#172233]"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4 text-[#CBD5E1]" />
                {pendingReminders > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C4514F] text-[9px] font-bold text-white">
                    {pendingReminders}
                  </span>
                )}
              </button>
              <div className="relative h-9 w-9">
                <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="#C4514F"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${(pct / 100) * 94.2} 94.2`}
                    style={{ transition: "stroke-dasharray 0.6s ease" }}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">{pct}%</span>
              </div>
              <button
                type="button"
                onClick={() => patch({ muted: !ws.muted })}
                className="rounded-full border border-[rgba(255,255,255,0.10)] p-2 hover:bg-[#172233]"
                aria-label={ws.muted ? "Unmute sound" : "Mute sound"}
              >
                {ws.muted ? <MicOff className="h-4 w-4 text-[#94A3B8]" /> : <Mic className="h-4 w-4 text-[#CBD5E1]" />}
              </button>
            </div>
          </div>

          <div className="px-4 py-8 sm:px-8 sm:py-10">
            {view === "map" && (
              <CareerMap
                career={career}
                steps={steps}
                done={ws.done}
                simple={ws.simple}
                paused={ws.paused}
                nextStep={nextStep}
                onToggle={toggleDone}
                onExpand={(id) => setExpanded(expanded === id ? null : id)}
                expanded={expanded}
                setSimple={(v) => patch({ simple: v })}
                togglePause={() => patch({ paused: !ws.paused })}
                go={setView}
              />
            )}

            {view === "overview" && (
              <OverviewView
                career={career}
                pct={pct}
                roadmapPct={roadmapPct}
                nextStep={nextStep}
                tasks={ws.tasks}
                steps={steps}
                done={ws.done}
                go={setView}
                onTask={(id) => patch({ tasks: ws.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })}
              />
            )}

            {view === "tasks" && (
              <TasksView
                tasks={ws.tasks}
                pending={pendingTasks}
                onAdd={(text) => patch({ tasks: [...ws.tasks, { id: uid(), text, done: false }] })}
                onToggle={(id) => patch({ tasks: ws.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })}
                onDelete={(id) => patch({ tasks: ws.tasks.filter((t) => t.id !== id) })}
                onReset={() => patch({ tasks: starterTasks(career) })}
              />
            )}

            {view === "profile" && (
              <ProfileView quiz={quiz} savedCareers={savedCareers} career={career} onPick={pickCareer} pct={pct} />
            )}

            {view === "learn" && (
              <LearnView
                modules={modules}
                completed={ws.skills}
                onToggle={(id) => patch({ skills: ws.skills.includes(id) ? ws.skills.filter((s) => s !== id) : [...ws.skills, id] })}
              />
            )}

            {view === "projects" && (
              <ProjectsView
                projects={projects}
                status={ws.projects}
                onCycle={(id) => {
                  const cur = ws.projects[id] ?? "todo";
                  const next: ProjectStatus = cur === "todo" ? "doing" : cur === "doing" ? "done" : "todo";
                  patch({ projects: { ...ws.projects, [id]: next } });
                }}
              />
            )}

            {view === "library" && <LibraryView active={career.serial} onPick={pickCareer} />}

            {view === "opportunities" && <OpportunitiesView career={career} />}

            {view === "tracker" && (
              <TrackerView
                apps={ws.tracker}
                onAdd={(a) => patch({ tracker: [...ws.tracker, { ...a, id: uid() }] })}
                onCycle={(id) =>
                  patch({
                    tracker: ws.tracker.map((a) => {
                      if (a.id !== id) return a;
                      const order: AppStatus[] = ["Saved", "Applied", "Interview", "Offer"];
                      return { ...a, status: order[(order.indexOf(a.status) + 1) % order.length] };
                    }),
                  })
                }
                onDelete={(id) => patch({ tracker: ws.tracker.filter((a) => a.id !== id) })}
              />
            )}

            {view === "identity" && (
              <IdentityView
                checked={ws.identity}
                onToggle={(id) => patch({ identity: { ...ws.identity, [id]: !ws.identity[id] } })}
                done={identityDone}
              />
            )}

            {view === "simulator" && (
              <SimulatorView
                career={career}
                compare={OCCUPATION_BY_SERIAL[ws.simCompare] ?? OCCUPATION_BY_SERIAL["1331"] ?? career}
                compareSerial={ws.simCompare}
                onCompare={(serial) => patch({ simCompare: serial })}
                notes={ws.simNotes[ws.career] ?? ""}
                onNotes={(text) => patch({ simNotes: { ...ws.simNotes, [ws.career]: text } })}
              />
            )}

            {view === "genie" && (
              <GenieView
                career={career}
                quiz={quiz}
                entries={ws.journal}
                onAdd={(text) => patch({ journal: [{ id: uid(), text, at: new Date().toLocaleString() }, ...ws.journal] })}
                onDelete={(id) => patch({ journal: ws.journal.filter((j) => j.id !== id) })}
              />
            )}

            {view === "future" && <FutureView career={career} />}

            {view === "reminders" && (
              <RemindersView
                reminders={ws.reminders}
                onAdd={(title, date) => patch({ reminders: [...ws.reminders, { id: uid(), title, date, done: false }] })}
                onToggle={(id) => patch({ reminders: ws.reminders.map((r) => (r.id === id ? { ...r, done: !r.done } : r)) })}
                onDelete={(id) => patch({ reminders: ws.reminders.filter((r) => r.id !== id) })}
              />
            )}
          </div>
        </main>
      </div>

      {switcher && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setSwitcher(false)}>
          <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-[rgba(255,255,255,0.10)] bg-[#131C2B] p-5 sm:rounded-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Switch your active career</h3>
              <button type="button" onClick={() => setSwitcher(false)} aria-label="Close">
                <X className="h-4 w-4 text-[#94A3B8]" />
              </button>
            </div>
            {savedCareers.length > 0 && (
              <>
                <p className={`mt-4 ${eyebrow}`}>From your plan</p>
                <div className="mt-2 space-y-1">
                  {savedCareers.map((s) => (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => pickCareer(s.id)}
                      className="flex w-full items-center justify-between rounded-xl border border-[rgba(255,255,255,0.10)] px-3 py-2 text-left text-[12.5px] text-white hover:border-[#D46562]/60"
                    >
                      {s.title} <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
                    </button>
                  ))}
                </div>
              </>
            )}
            <p className={`mt-4 ${eyebrow}`}>All careers</p>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search any of Career OS's occupations" className={`mt-2 ${inputCls}`} />
            <div className="mt-2 space-y-1">
              {results.map((o) => (
                <button
                  key={o.serial}
                  type="button"
                  onClick={() => pickCareer(o.serial)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-transparent px-3 py-2 text-left text-[12.5px] text-[#CBD5E1] hover:border-[rgba(255,255,255,0.10)] hover:bg-[#172233]"
                >
                  <span className="truncate">
                    {o.title} <span className="text-[10.5px] text-[#64748B]">· {o.sectorName}</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- views --------------------------------- */

function CareerMap({
  career,
  steps,
  done,
  simple,
  paused,
  nextStep,
  onToggle,
  onExpand,
  expanded,
  setSimple,
  togglePause,
  go,
}: {
  career: Occupation;
  steps: Step[];
  done: number[];
  simple: boolean;
  paused: boolean;
  nextStep: Step;
  onToggle: (id: number) => void;
  onExpand: (id: number) => void;
  expanded: number | null;
  setSimple: (v: boolean) => void;
  togglePause: () => void;
  go: (v: string) => void;
}) {
  return (
    <>
      <p className={eyebrow}>Workspace · Roadmap</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">Your career roadmap</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        Follow a step to see what it takes, or head to Learn &amp; Upskill to start practising.
      </p>

      <section className={`mt-7 ${card}`}>
        <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#64748B]">Your roadmap</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-white">Your career route</h2>
          <span className="rounded-full border border-[#D46562] bg-[rgba(196,81,79,0.14)] px-3 py-1 text-[11.5px] font-bold text-[#F3B9B7]">
            {done.length}/{steps.length} steps done
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[rgba(255,255,255,0.10)] bg-[#131C2B] p-1">
            {[
              [true, "Simple Map"],
              [false, "Complex Map"],
            ].map(([value, label]) => (
              <button
                key={String(label)}
                type="button"
                onClick={() => setSimple(Boolean(value))}
                className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition ${
                  simple === value
                    ? "border border-[#D46562] bg-[rgba(196,81,79,0.14)] text-white"
                    : "border border-transparent text-[#94A3B8] hover:text-white"
                }`}
              >
                {label as string}
              </button>
            ))}
          </div>
          <button type="button" onClick={togglePause} className={btnGhost}>
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />} {paused ? "Resume motion" : "Pause motion"}
          </button>
          <button type="button" onClick={() => go("learn")} className={btnPrimary}>
            Open Learn &amp; Upskill <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => go("future")} className={btnGhost}>
            ✨ Future Self
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-[#D46562] bg-[rgba(196,81,79,0.10)] px-4 py-3">
          <p className={eyebrow}>Next step</p>
          <p className="mt-1 text-[14px] font-semibold text-white">{nextStep.title}</p>
          <p className="text-[11.5px] text-[#94A3B8]">{career.title}</p>
        </div>

        <ol className="relative mt-5 space-y-3 border-l border-dashed border-[#D46562]/40 pl-6">
          {steps.map((step, i) => {
            const isNext = step.id === nextStep.id && !done.includes(step.id);
            const isDone = done.includes(step.id);
            const isOpen = expanded === step.id;
            return (
              <li key={step.id} className="relative">
                <span
                  className={`absolute -left-[38px] flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-bold ${
                    isDone
                      ? "border-[#C4514F] bg-[#C4514F] text-white"
                      : isNext
                        ? "border-[#D46562] bg-[rgba(196,81,79,0.18)] text-[#F3B9B7]"
                        : "border-[rgba(255,255,255,0.14)] bg-[#131C2B] text-[#94A3B8]"
                  }`}
                >
                  {isDone ? <Check className="h-3.5 w-3.5" /> : String(i + 1).padStart(2, "0")}
                </span>
                <div className={`rounded-xl border bg-[#1D293B] px-4 py-3 transition ${isNext ? "border-[#D46562]" : "border-[rgba(255,255,255,0.10)]"}`}>
                  <button type="button" onClick={() => onExpand(step.id)} className="flex w-full items-start justify-between gap-3 text-left">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E07A77]">
                        {isNext ? "Up next" : isDone ? "Done" : "Step"} · {step.kind}
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-semibold text-white">{step.title}</p>
                    </div>
                    <span className="shrink-0 text-[11px] text-[#94A3B8]">{step.minutes} min</span>
                  </button>
                  {(isOpen || !simple) && (
                    <div className="mt-2 border-t border-[rgba(255,255,255,0.08)] pt-2">
                      <p className="text-[12px] leading-relaxed text-[#CBD5E1]">{step.body}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggle(step.id)}
                          className={`rounded-lg px-3 py-1.5 text-[11.5px] font-bold transition ${
                            isDone ? "border border-[rgba(255,255,255,0.14)] text-[#CBD5E1] hover:bg-[#172233]" : "bg-gradient-to-b from-[#C4514F] to-[#A83E3D] text-white hover:from-[#D45E5C]"
                          }`}
                        >
                          {isDone ? "Mark not done" : "Mark done"}
                        </button>
                        <button type="button" onClick={() => onExpand(step.id)} className="text-[11.5px] font-semibold text-[#94A3B8] hover:text-white">
                          {simple ? (isOpen ? "Hide instructions" : "Show instructions") : isOpen ? "Hide instructions" : "Show details"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

function OverviewView({
  career,
  pct,
  roadmapPct,
  nextStep,
  tasks,
  steps,
  done,
  go,
  onTask,
}: {
  career: Occupation;
  pct: number;
  roadmapPct: number;
  nextStep: Step;
  tasks: Task[];
  steps: Step[];
  done: number[];
  go: (v: string) => void;
  onTask: (id: string) => void;
}) {
  const pending = tasks.filter((t) => !t.done).slice(0, 3);
  return (
    <>
      <p className={eyebrow}>Workspace · Overview</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Your workspace at a glance</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">Everything about your active path, in one calm screen.</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <section className={card}>
          <p className={eyebrow}>Active career</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white">{career.title}</h2>
          <p className="mt-1 text-[12px] text-[#94A3B8]">
            {career.sectorName} · {career.skillLevel}
          </p>
          <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-[#CBD5E1]">{career.summary}</p>
          <div className="mt-5">
            <div className="flex items-center justify-between text-[11.5px] text-[#94A3B8]">
              <span>Roadmap progress</span>
              <span className="font-bold text-white">
                {done.length}/{steps.length}
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.10)]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#A83E3D] to-[#D46562]" style={{ width: `${roadmapPct}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11.5px] text-[#94A3B8]">
              <span>Whole workspace</span>
              <span className="font-bold text-white">{pct}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.10)]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#A83E3D] to-[#D46562]" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => go("map")} className={btnPrimary}>
              Career Map <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => go("learn")} className={btnGhost}>
              Learn &amp; Upskill
            </button>
            <button type="button" onClick={() => go("simulator")} className={btnGhost}>
              Career Simulator
            </button>
          </div>
        </section>

        <div className="space-y-4">
          <section className={`${card} border-[#D46562] bg-[rgba(196,81,79,0.10)]`}>
            <p className={eyebrow}>Next step</p>
            <p className="mt-1 text-[14px] font-semibold text-white">{nextStep.title}</p>
            <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#CBD5E1]">{nextStep.body}</p>
            <button type="button" onClick={() => go("map")} className="mt-3 text-[12px] font-bold text-[#E07A77] hover:underline">
              Open in roadmap →
            </button>
          </section>
          <section className={card}>
            <p className={eyebrow}>Top pending tasks</p>
            <ul className="mt-2 space-y-2">
              {pending.length === 0 && <li className="text-[12.5px] text-[#94A3B8]">Nothing pending — lovely.</li>}
              {pending.map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => onTask(t.id)} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12.5px] text-[#CBD5E1] ${inner}`}>
                    <span className="h-4 w-4 shrink-0 rounded border border-[rgba(255,255,255,0.2)]" /> {t.text}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => go("tasks")} className="mt-3 text-[12px] font-bold text-[#E07A77] hover:underline">
              All tasks →
            </button>
          </section>
        </div>
      </div>
    </>
  );
}

function TasksView({
  tasks,
  pending,
  onAdd,
  onToggle,
  onDelete,
  onReset,
}: {
  tasks: Task[];
  pending: number;
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onReset: () => void;
}) {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<"All" | "Pending" | "Done">("All");
  const shown = tasks.filter((t) => (filter === "All" ? true : filter === "Pending" ? !t.done : t.done));

  return (
    <>
      <p className={eyebrow}>Workspace · Tasks</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Your task list</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        {pending} pending · small, finishable things only. Nothing here is urgent.
      </p>

      <section className={`mt-6 ${card}`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            onAdd(text.trim());
            setText("");
          }}
          className="flex flex-wrap gap-2"
        >
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="+ Add a task" className={`${inputCls} flex-1`} />
          <button type="submit" className={btnPrimary}>
            <Plus className="h-3.5 w-3.5" /> Add task
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {(["All", "Pending", "Done"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition ${
                filter === f ? "border-[#D46562] bg-[rgba(196,81,79,0.14)] text-white" : "border-[rgba(255,255,255,0.12)] text-[#94A3B8] hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
          <button type="button" onClick={onReset} className="ml-auto text-[11.5px] font-semibold text-[#94A3B8] hover:text-white">
            Reset starter tasks
          </button>
        </div>

        <ul className="mt-4 space-y-2">
          {shown.length === 0 && <li className="text-[12.5px] text-[#94A3B8]">Nothing in this filter.</li>}
          {shown.map((t) => (
            <li key={t.id} className={`flex items-center gap-3 px-3 py-2.5 ${inner}`}>
              <button
                type="button"
                onClick={() => onToggle(t.id)}
                aria-label={t.done ? "Mark pending" : "Mark done"}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  t.done ? "border-[#C4514F] bg-[#C4514F] text-white" : "border-[rgba(255,255,255,0.2)]"
                }`}
              >
                {t.done && <Check className="h-3 w-3" />}
              </button>
              <span className={`flex-1 text-[12.5px] ${t.done ? "text-[#64748B] line-through" : "text-white"}`}>{t.text}</span>
              <button type="button" onClick={() => onDelete(t.id)} aria-label="Delete task" className="rounded-md p-1 text-[#94A3B8] transition hover:bg-[rgba(196,81,79,0.16)] hover:text-[#E07A77]">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function ProfileView({
  quiz,
  savedCareers,
  career,
  onPick,
  pct,
}: {
  quiz: { label: string; group: string; name?: string; answered: number; done: boolean } | null;
  savedCareers: { key: string; id: string; title: string }[];
  career: Occupation;
  onPick: (serial: string) => void;
  pct: number;
}) {
  return (
    <>
      <p className={eyebrow}>Workspace · Profile</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Career profile</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">Your stage, your quiz, and the paths you saved.</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <p className={eyebrow}>Your stage</p>
          <p className="mt-1 font-display text-2xl font-semibold text-white">{quiz?.label ?? "Not set yet"}</p>
          <p className="mt-1 text-[12px] text-[#94A3B8]">
            {quiz ? `${quiz.answered} quiz questions answered` : "Take the Discover quiz to set your stage and interests."}
          </p>
          <Link href="/discover" className={`mt-4 ${btnPrimary}`}>
            {quiz ? "Retake the Discover quiz" : "Take the Discover quiz"} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <div className="mt-5">
            <div className="flex items-center justify-between text-[11.5px] text-[#94A3B8]">
              <span>Workspace completion</span>
              <span className="font-bold text-white">{pct}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.10)]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#A83E3D] to-[#D46562]" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </section>

        <section className={card}>
          <p className={eyebrow}>Focus Genie summary</p>
          <p className="mt-1 text-[13px] leading-relaxed text-[#CBD5E1]">
            {quiz?.done
              ? "You completed all 25 questions. Your Focus Genie shifted from dark blue at Question 1 to dark violet by Question 25 while you stayed focused on your future."
              : "The Genie is still waiting — finish the 25 questions and it will shift from dark blue to dark violet with you."}
          </p>
          <Link href="/discover" className="mt-3 inline-flex text-[12px] font-bold text-[#E07A77] hover:underline">
            {quiz?.done ? "Retake the quiz →" : "Start the quiz →"}
          </Link>
        </section>
      </div>

      <section className={`mt-4 ${card}`}>
        <p className={eyebrow}>Active path</p>
        <p className="mt-1 text-[15px] font-semibold text-white">{career.title}</p>
        <p className="mt-1 text-[12px] text-[#94A3B8]">
          {career.sectorName} · {career.skillLevel}
        </p>
        <p className={eyebrow + " mt-5"}>Saved careers from My Plan</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {savedCareers.length === 0 && (
            <p className="text-[12.5px] text-[#94A3B8]">
              Nothing saved yet — pick a path in Discover or save a career from any career page.
            </p>
          )}
          {savedCareers.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => onPick(s.id)}
              className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition ${
                s.id === career.serial
                  ? "border-[#D46562] bg-[rgba(196,81,79,0.14)] text-white"
                  : "border-[rgba(255,255,255,0.12)] text-[#CBD5E1] hover:border-[#D46562]/60"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
        <Link href="/my-plan" className="mt-4 inline-flex text-[12px] font-bold text-[#E07A77] hover:underline">
          Open My Plan →
        </Link>
      </section>
    </>
  );
}

function LearnView({
  modules,
  completed,
  onToggle,
}: {
  modules: { id: string; title: string; difficulty: string; minutes: number; source: string }[];
  completed: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <>
      <p className={eyebrow}>Workspace · Learn</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Learn &amp; upskill</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        Small modules drawn from this career's real skill list. Finish one, mark it, move on.
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {modules.map((m) => {
          const done = completed.includes(m.id);
          return (
            <section key={m.id} className={`${card} flex h-full flex-col ${done ? "border-[#D46562]" : ""}`}>
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-white">{m.title}</h2>
                <span className="shrink-0 rounded-full border border-[rgba(255,255,255,0.12)] px-2.5 py-1 text-[10.5px] font-semibold text-[#CBD5E1]">{m.difficulty}</span>
              </div>
              <p className="mt-1 text-[12px] text-[#94A3B8]">{m.minutes} min</p>
              <Link
                href={`/explore?q=${encodeURIComponent(m.title.replace(/ essentials$/, ""))}`}
                className="mt-2 inline-flex w-fit items-center gap-1 rounded-full border border-[rgba(255,255,255,0.14)] bg-[#172233] px-2.5 py-1 text-[11px] font-semibold text-[#E2E8F0] transition hover:border-[#D46562] hover:text-white"
              >
                {m.source} <ArrowRight className="h-3 w-3" />
              </Link>
              <button
                type="button"
                onClick={() => onToggle(m.id)}
                className={`mt-auto pt-2 w-full rounded-xl px-3 py-2 text-[12px] font-bold transition ${
                  done ? "border border-[#D46562] text-[#F3B9B7]" : "bg-gradient-to-b from-[#C4514F] to-[#A83E3D] text-white hover:from-[#D45E5C]"
                }`}
              >
                {done ? "Completed ✓" : "Mark completed"}
              </button>
            </section>
          );
        })}
      </div>
    </>
  );
}

function ProjectsView({
  projects,
  status,
  onCycle,
}: {
  projects: { id: string; title: string; scope: string; minutes: number; difficulty: string }[];
  status: Record<string, ProjectStatus>;
  onCycle: (id: string) => void;
}) {
  const label: Record<ProjectStatus, string> = { todo: "Not started", doing: "In progress", done: "Completed" };
  return (
    <>
      <p className={eyebrow}>Workspace · Projects</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Practice projects</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">Finishable things that look like a real day of this work.</p>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {projects.map((p) => {
          const s = status[p.id] ?? "todo";
          return (
            <section key={p.id} className={`${card} flex h-full flex-col ${s === "done" ? "border-[#D46562]" : ""}`}>
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-white">{p.title}</h2>
                <span className="rounded-full border border-[rgba(255,255,255,0.12)] px-2.5 py-1 text-[10.5px] text-[#CBD5E1]">{p.difficulty}</span>
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#CBD5E1]">{p.scope}</p>
              <p className="mt-2 text-[11.5px] text-[#94A3B8]">About {p.minutes} min</p>
              <button
                type="button"
                onClick={() => onCycle(p.id)}
                className={`mt-auto pt-2 w-full rounded-xl px-3 py-2 text-[12px] font-bold transition ${
                  s === "done"
                    ? "border border-[#D46562] text-[#F3B9B7]"
                    : s === "doing"
                      ? "border border-[#E0B44C]/60 text-[#E8C87E] hover:border-[#E0B44C]"
                      : "border border-[rgba(255,255,255,0.16)] bg-transparent text-[#CBD5E1] hover:border-[#D46562] hover:text-white"
                }`}
              >
                {label[s]}
              </button>
            </section>
          );
        })}
      </div>
    </>
  );
}

function OpportunitiesView({ career }: { career: Occupation }) {
  return (
    <>
      <p className={eyebrow}>Workspace · Opportunities</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Opportunities to look at</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        Exams, portals and programmes that matter for {career.title.toLowerCase()}. Always check the official notification.
      </p>

      <section className={`mt-6 ${card}`}>
        <p className={eyebrow}>Entrance exams &amp; qualifications</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {career.entranceExams.length ? (
            career.entranceExams.map((e) => (
              <span key={e} className="rounded-full border border-[#D46562]/50 bg-[rgba(196,81,79,0.12)] px-3 py-1.5 text-[12px] font-semibold text-[#F3B9B7]">
                {e}
              </span>
            ))
          ) : (
            <p className="text-[12.5px] text-[#94A3B8]">No single entrance exam is listed for this record — check the employer or institution directly.</p>
          )}
        </div>
      </section>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {career.officialLinks.slice(0, 4).map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={`${card} block transition hover:border-[#D46562]/60`}>
            <p className={eyebrow}>Official source</p>
            <p className="mt-1 text-[13.5px] font-semibold text-white">{l.label}</p>
            <p className="mt-1 truncate text-[11.5px] text-[#94A3B8]">{l.url}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#E07A77]">
              Open <ExternalLink className="h-3 w-3" />
            </span>
          </a>
        ))}
        {PORTALS.map((p) => (
          <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className={`${card} block transition hover:border-[#D46562]/60`}>
            <p className={eyebrow}>{p.label}</p>
            <p className="mt-1 text-[13.5px] font-semibold text-white">{p.title}</p>
            <p className="mt-1 truncate text-[11.5px] text-[#94A3B8]">{p.url}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#E07A77]">
              Open <ExternalLink className="h-3 w-3" />
            </span>
          </a>
        ))}
      </div>
    </>
  );
}

function TrackerView({
  apps,
  onAdd,
  onCycle,
  onDelete,
}: {
  apps: Application[];
  onAdd: (a: Omit<Application, "id">) => void;
  onCycle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [role, setRole] = useState("");
  const [org, setOrg] = useState("");
  const [link, setLink] = useState("");
  const [deadline, setDeadline] = useState("");
  const color: Record<AppStatus, string> = {
    Saved: "border-[rgba(255,255,255,0.16)] text-[#CBD5E1]",
    Applied: "border-[#E0B44C]/50 text-[#E8C87E]",
    Interview: "border-[#D46562] text-[#F3B9B7]",
    Offer: "border-[#7BB88A] text-[#A7DDB2]",
  };

  return (
    <>
      <p className={eyebrow}>Workspace · Applications</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Job tracker</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">A quiet list of what you applied to, and what came back.</p>

      <section className={`mt-6 ${card}`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!role.trim()) return;
            onAdd({ role: role.trim(), org: org.trim(), link: link.trim(), deadline, status: "Saved" });
            setRole("");
            setOrg("");
            setLink("");
            setDeadline("");
          }}
          className="grid gap-2 sm:grid-cols-2"
        >
          <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className={inputCls} />
          <input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Organisation" className={inputCls} />
          <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Portal link (optional)" className={inputCls} />
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} aria-label="Deadline" className={`${inputCls} text-[#CBD5E1] [color-scheme:dark] placeholder:text-[#64748B]`} />
          <button type="submit" className={`${btnPrimary} w-auto justify-self-start px-4 sm:col-span-2`}>
            <Plus className="h-3.5 w-3.5" /> Add application
          </button>
        </form>

        <div className="mt-4 space-y-2">
          {apps.length === 0 && <p className="text-[12.5px] text-[#94A3B8]">Nothing tracked yet.</p>}
          {apps.map((a) => (
            <div key={a.id} className={`flex flex-wrap items-center gap-2 px-3 py-2.5 ${inner}`}>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-white">{a.role}</p>
                <p className="truncate text-[11.5px] text-[#94A3B8]">
                  {a.org || "—"} {a.deadline ? `· due ${a.deadline}` : ""}
                </p>
              </div>
              {a.link && (
                <a href={a.link} target="_blank" rel="noopener noreferrer" className="text-[#E07A77]" aria-label="Open portal">
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button type="button" onClick={() => onCycle(a.id)} className={`rounded-full border px-2.5 py-1 text-[10.5px] font-bold ${color[a.status]}`}>
                {a.status}
              </button>
              <button type="button" onClick={() => onDelete(a.id)} aria-label="Delete application" className="text-[#64748B] hover:text-[#E07A77]">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function IdentityView({ checked, onToggle, done }: { checked: Record<string, boolean>; onToggle: (id: string) => void; done: number }) {
  const pct = Math.round((done / identityItems.length) * 100);
  return (
    <>
      <p className={eyebrow}>Workspace · Identity</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Professional identity</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">Four small things that make you easy to take seriously.</p>

      <section className={`mt-6 ${card}`}>
        <div className="flex items-center justify-between text-[11.5px] text-[#94A3B8]">
          <span>Readiness</span>
          <span className="font-bold text-white">{pct}%</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.10)]">
          <div className="h-full rounded-full bg-gradient-to-r from-[#A83E3D] to-[#D46562]" style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-4 space-y-2">
          {identityItems.map((i) => {
            const on = Boolean(checked[i.id]);
            return (
              <button
                key={i.id}
                type="button"
                onClick={() => onToggle(i.id)}
                className={`flex w-full items-start gap-3 px-3 py-3 text-left ${inner} ${on ? "border-[#D46562]" : ""}`}
              >
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${on ? "border-[#C4514F] bg-[#C4514F] text-white" : "border-[rgba(255,255,255,0.2)]"}`}>
                  {on && <Check className="h-3 w-3" />}
                </span>
                <span>
                  <span className="block text-[13px] font-semibold text-white">{i.title}</span>
                  <span className="block text-[11.5px] text-[#94A3B8]">{i.hint}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}

function SimulatorView({
  career,
  compare,
  compareSerial,
  onCompare,
  notes,
  onNotes,
}: {
  career: Occupation;
  compare: Occupation;
  compareSerial: string;
  onCompare: (serial: string) => void;
  notes: string;
  onNotes: (text: string) => void;
}) {
  const sample = (o: Occupation, variant: "primary" | "compare" = "primary") => {
    const skill = o.skills[0] ?? "the core skill";
    const duty = (n: number) => o.responsibilities[n] ?? o.howToStart[n] ?? "Describe how you would approach a typical piece of work.";
    return variant === "primary"
      ? [
          `Brief: ${o.summary}`,
          `Task: ${duty(0)}`,
          `Work with: ${skill} — sketch how you would use it here.`,
          `Check yourself: ${duty(1)}`,
        ]
      : [
          `Day 1, 9 a.m.: what a ${o.title.toLowerCase()} opens first — ${duty(1)}`,
          `Midday: ${duty(0)}`,
          `Hard part: the ${skill} decision you would have to justify to a senior colleague.`,
          `End of day: one line to your manager on ${o.sectorName.toLowerCase()} priorities.`,
        ];
  };

  return (
    <>
      <p className={eyebrow}>Workspace · Simulator</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Career simulator</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        A 10–15 minute taste of the work. No marks, no audience — just a try.
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <p className={eyebrow}>Try this · {career.title}</p>
          <ol className="mt-2 space-y-2">
            {sample(career).map((line, i) => (
              <li key={i} className={`flex gap-2 px-3 py-2 text-[12.5px] leading-relaxed text-[#CBD5E1] ${inner}`}>
                <span className="text-[#E07A77]">{i + 1}.</span> {line}
              </li>
            ))}
          </ol>
        </section>

        <section className={card}>
          <div className="flex items-center justify-between gap-2">
            <p className={eyebrow}>Compare with</p>
            <div className="relative">
              <select value={compareSerial} onChange={(e) => onCompare(e.target.value)} className={selectCls}>
                {OCCUPATIONS.slice(0, 120).map((o) => (
                  <option key={o.serial} value={o.serial}>
                    {o.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <h2 className="mt-2 font-display text-lg font-semibold text-white">{compare.title}</h2>
          <p className="mt-1 text-[12px] text-[#94A3B8]">{compare.sectorName}</p>
          <ol className="mt-2 space-y-2">
            {sample(compare, "compare").map((line, i) => (
              <li key={i} className={`flex gap-2 px-3 py-2 text-[12.5px] leading-relaxed text-[#CBD5E1] ${inner}`}>
                <span className="text-[#E07A77]">{i + 1}.</span> {line}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className={`mt-4 ${card}`}>
        <p className={eyebrow}>Your reflection notes</p>
        <textarea
          value={notes}
          onChange={(e) => onNotes(e.target.value)}
          rows={5}
          placeholder="What felt natural? What felt heavy? What would you try next?"
          className={`mt-2 ${inputCls}`}
        />
        <p className="mt-2 text-[11px] text-[#64748B]">Saved privately in this browser as you type.</p>
      </section>
    </>
  );
}

function GenieView({
  career,
  quiz,
  entries,
  onAdd,
  onDelete,
}: {
  career: Occupation;
  quiz: { label: string; answered: number; done: boolean } | null;
  entries: JournalEntry[];
  onAdd: (text: string) => void;
  onDelete: (id: string) => void;
}) {
  const [text, setText] = useState("");
  const prompts = [
    `What part of ${career.title.toLowerCase()} genuinely interests you — and what part are you unsure about?`,
    `Which of ${career.skills.slice(0, 2).join(" or ")} comes most naturally to you right now?`,
    "If nothing had to be decided this year, what would you explore first?",
  ];

  return (
    <>
      <p className={eyebrow}>Workspace · Reflection</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Focus Genie</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        {quiz?.done
          ? "You finished the 25 questions — the Genie shifted from dark blue to dark violet while you stayed with it. Here are a few quiet prompts."
          : "A few quiet prompts while you decide. The Genie is patient."}
      </p>

      <div className="mt-6 grid gap-3">
        {prompts.map((p) => (
          <div key={p} className={`${card} flex items-start gap-3`}>
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A77]" />
            <p className="text-[13px] leading-relaxed text-[#CBD5E1]">{p}</p>
          </div>
        ))}
      </div>

      <section className={`mt-4 ${card}`}>
        <p className={eyebrow}>Private journal</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            onAdd(text.trim());
            setText("");
          }}
        >
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder="Write a few honest lines…" className={`mt-2 ${inputCls}`} />
          <button type="submit" className={`mt-2 ${btnPrimary}`}>
            Save entry
          </button>
        </form>
        <div className="mt-4 space-y-2">
          {entries.map((e) => (
            <div key={e.id} className={`flex items-start gap-2 px-3 py-2 ${inner}`}>
              <div className="flex-1">
                <p className="text-[12.5px] leading-relaxed text-[#CBD5E1]">{e.text}</p>
                <p className="mt-1 text-[10.5px] text-[#64748B]">{e.at}</p>
              </div>
              <button type="button" onClick={() => onDelete(e.id)} aria-label="Delete entry" className="text-[#64748B] hover:text-[#E07A77]">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function FutureView({ career }: { career: Occupation }) {
  const [span, setSpan] = useState<"1" | "3" | "5">("3");
  const years = span === "1" ? [1] : span === "3" ? [1, 2, 3] : [1, 3, 5];
  const first = career.skills[0] ?? "the core skill";
  const lines: Record<number, string[]> = {
    1: [`Get comfortable with ${first}`, `Try a small ${career.title.toLowerCase()} practice task`, "One honest conversation with someone in the field"],
    2: ["Finish a shareable piece of work", "Pick a specialisation inside the sector", "Apply to two realistic openings"],
    3: [`Take on real responsibility as ${/^[aeiou]/i.test(career.title) ? "an" : "a"} ${career.title.toLowerCase()}`, "Build a small portfolio of finished work", "Decide whether to deepen skills or widen them"],
    5: ["Move into a senior or specialist version of the role", "Mentor someone a step behind you", "Revisit whether this is still the path you want"],
  };

  return (
    <>
      <p className={eyebrow}>Workspace · Future Self</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Future self</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        A realistic, unhurried view of where {career.title.toLowerCase()} can lead. Nothing here is a promise.
      </p>

      <div className="mt-5 flex gap-2">
        {(["1", "3", "5"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSpan(s)}
            className={`rounded-xl border px-3 py-2 text-[12px] font-semibold transition ${
              span === s ? "border-[#D46562] bg-[rgba(196,81,79,0.14)] text-white" : "border-[rgba(255,255,255,0.12)] text-[#94A3B8] hover:text-white"
            }`}
          >
            {s}-Year
          </button>
        ))}
      </div>

      <ol className="relative mt-5 space-y-3 border-l border-dashed border-[#D46562]/40 pl-6">
        {years.map((y) => (
          <li key={y} className="relative">
            <span className="absolute -left-[38px] flex h-7 w-7 items-center justify-center rounded-full border border-[#D46562] bg-[rgba(196,81,79,0.18)] text-[10px] font-bold text-[#F3B9B7]">
              Y{y}
            </span>
            <div className={`${inner} px-4 py-3`}>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E07A77]">Year {y}</p>
              <ul className="mt-1.5 space-y-1">
                {lines[y].map((l) => (
                  <li key={l} className="flex gap-2 text-[12.5px] leading-relaxed text-[#CBD5E1]">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E07A77]" /> {l}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

function RemindersView({
  reminders,
  onAdd,
  onToggle,
  onDelete,
}: {
  reminders: Reminder[];
  onAdd: (title: string, date: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const pending = reminders.filter((r) => !r.done).length;

  return (
    <>
      <p className={eyebrow}>Workspace · Reminders</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Reminders</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        {pending} waiting · gentle nudges only, stored in this browser.
      </p>

      <section className={`mt-6 ${card}`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            onAdd(title.trim(), date);
            setTitle("");
            setDate("");
          }}
          className="flex flex-wrap gap-2"
        >
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Remind me to…" className={`${inputCls} flex-1`} />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`${inputCls} w-auto [color-scheme:dark]`} />
          <button type="submit" className={btnPrimary}>
            <Plus className="h-3.5 w-3.5" /> Add reminder
          </button>
        </form>

        <ul className="mt-4 space-y-2">
          {reminders.length === 0 && <li className="text-[12.5px] text-[#94A3B8]">No reminders yet.</li>}
          {reminders.map((r) => (
            <li key={r.id} className={`flex items-center gap-3 px-3 py-2.5 ${inner}`}>
              <button
                type="button"
                onClick={() => onToggle(r.id)}
                aria-label={r.done ? "Mark pending" : "Mark done"}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${r.done ? "border-[#C4514F] bg-[#C4514F] text-white" : "border-[rgba(255,255,255,0.2)]"}`}
              >
                {r.done && <Check className="h-3 w-3" />}
              </button>
              <span className={`flex-1 text-[12.5px] ${r.done ? "text-[#64748B] line-through" : "text-white"}`}>{r.title}</span>
              {r.date && <span className="text-[11px] text-[#94A3B8]">{r.date}</span>}
              <button type="button" onClick={() => onDelete(r.id)} aria-label="Delete reminder" className="text-[#64748B] hover:text-[#E07A77]">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function LibraryView({ active, onPick }: { active: string; onPick: (serial: string) => void }) {
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("");
  const [limit, setLimit] = useState(12);

  const items = useMemo(() => {
    const base = q.trim() ? searchOccupations(q, 400) : OCCUPATIONS;
    return base.filter((o) => (sector ? o.sector === sector : true)).slice(0, limit);
  }, [q, sector, limit]);

  return (
    <>
      <p className={eyebrow}>Workspace · Library</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-white">Career library</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8]">
        Browse all of Career OS&apos;s records without leaving your workspace. Open one, or make it your active path.
      </p>

      <section className={`mt-6 ${card}`}>
        <div className="grid gap-2 sm:grid-cols-[1.6fr_1fr]">
          <input value={q} onChange={(e) => { setQ(e.target.value); setLimit(12); }} placeholder="Search a career, exam or skill" className={inputCls} />
          <div className="relative">
            <select value={sector} onChange={(e) => { setSector(e.target.value); setLimit(12); }} className={selectCls}>
              <option value="">All sectors</option>
              {SECTORS.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-[#94A3B8]" />
          </div>
        </div>
      </section>

      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map((o) => (
          <article key={o.serial} className={`${card} flex flex-col ${o.serial === active ? "border-[#D46562]" : ""}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-[rgba(255,255,255,0.12)] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]">{o.serial}</span>
              <span className="truncate text-[10.5px] text-[#94A3B8]">{o.sectorName}</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-white">{o.title}</h2>
            <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[#CBD5E1]">{o.summary}</p>
            <div className="mt-auto flex items-center justify-between gap-2 pt-4">
              <Link href={`/career/${o.serial}`} className="text-[12px] font-bold text-[#E07A77] hover:underline">
                Open record →
              </Link>
              <button
                type="button"
                onClick={() => onPick(o.serial)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                  o.serial === active ? "border border-[#D46562] text-[#F3B9B7]" : "bg-gradient-to-b from-[#C4514F] to-[#A83E3D] text-white hover:from-[#D45E5C]"
                }`}
              >
                {o.serial === active ? "Active path" : "Make active path"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {items.length === 0 && <p className="mt-6 text-[13px] text-[#94A3B8]">No records match that search.</p>}
      {items.length >= limit && (
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setLimit((l) => l + 12)} className={btnGhost}>
            Show more records <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
