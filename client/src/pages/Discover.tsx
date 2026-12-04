import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  GraduationCap,
  RotateCcw,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Search,
  Sunrise,
  ChevronDown,
} from "lucide-react";
import {
  EDUCATION_LEVELS,
  EMPTY_ANSWERS,
  STRENGTHS,
  PACE_OPTIONS,
  GOALS,
  CLASS10_SUBJECTS,
  CLASS10_INCLINATION,
  CLASS10_STREAMS,
  STREAM_INFO,
  CLASS12_COURSES,
  COURSE_FOCUS,
  BTECH_BRANCHES,
  TECH_SKILLS,
  PROFICIENCY,
  interestsForBranch,
  learningGoalsFor,
  GRAD_QUALS,
  GRAD_SKILLS,
  GRAD_INTERESTS,
  GRAD_GOALS,
  YEAR_GUIDANCE,
  groupOf,
  recommend,
  type DiscoverAnswers,
} from "@/data/discover";
import { SECTORS } from "@/data/sectors";
import { primaryCareersInSector } from "@/data/catalog";
import type { Occupation, SectorId } from "@/data/types";
import { careersInSector } from "@/data/catalog";
import { questionsFor, sectorScores } from "@/data/interestQuiz";
import { degreeSuggestions, interestLabels, sectorIdsForDegree, sectorIdsForStream, streamSuggestions } from "@/data/stageGuide";
import { useMarg } from "@/contexts/MargContext";

const STORE_KEY = "marg.discover.v1";

const STREAM_LABELS: Record<string, string> = {
  MPC: "MPC (Maths, Physics, Chemistry)",
  BiPC: "BiPC (Biology, Physics, Chemistry)",
  Commerce: "MEC / Commerce",
  "Arts / Humanities": "HEC / Arts & Humanities",
  "Vocational / Other": "Vocational / Other",
};

const inputCls =
  "w-full rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.07)] px-4 py-3.5 text-[15px] text-[#F5F2EB] placeholder:text-[#94A3B8] outline-none transition [color-scheme:dark] focus:border-[#E0B44C] focus:ring-2 focus:ring-[#E0B44C]/25 [&>option]:bg-[#162231] [&>option]:text-[#F5F2EB]";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6B56] ${
        active
          ? "border-[#E0B44C] bg-[#E0B44C]/20 text-[#F5F2EB] ring-1 ring-[#E0B44C]/60 shadow-[0_0_0_3px_rgba(224,180,76,0.08)]"
          : "border-[#F5F2EB]/20 text-[#B9C4CE] hover:border-[#E0B44C]/60 hover:text-[#F5F2EB]"
      }`}
    >
      {children}
    </button>
  );
}

function Chips({ options, value, onChange }: { options: string[]; value: string[]; onChange: (v: string[]) => void }) {
  const toggle = (o: string) => onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <Chip key={o} active={value.includes(o)} onClick={() => toggle(o)}>
          {o}
        </Chip>
      ))}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#E0B44C]">{label}</label>
      {children}
      {hint && <p className="mt-1 text-[11px] text-[#94A3B8]">{hint}</p>}
    </div>
  );
}

function SkillPicker({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
}) {
  const toggle = (skill: string) => {
    const next = { ...value };
    if (next[skill]) delete next[skill];
    else next[skill] = "Beginner";
    onChange(next);
  };
  const chosen = Object.keys(value);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((s) => (
          <Chip key={s} active={Boolean(value[s])} onClick={() => toggle(s)}>
            {s}
          </Chip>
        ))}
      </div>
      {chosen.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-[11px] font-semibold text-[#B9C4CE]">Your current level in each selected skill</p>
          {chosen.map((s) => (
            <div key={s} className="flex items-center justify-between gap-3 rounded-lg border border-[#E0B44C]/20 px-3 py-2">
              <span className="text-[12.5px] text-[#F5F2EB]">{s}</span>
              <select
                value={value[s]}
                onChange={(e) => onChange({ ...value, [s]: e.target.value })}
                className="rounded-lg border border-[#E0B44C]/25 bg-[#0b1320] px-2 py-1 text-[12px] text-[#F5F2EB] outline-none focus:border-[#E0B44C]"
                aria-label={`Proficiency in ${s}`}
              >
                {PROFICIENCY.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface Step {
  key: string;
  title: string;
  sub: string;
  content: ReactNode;
  canContinue: boolean;
  error?: string;
}

export default function Discover() {
  const [answers, setAnswers] = useState<DiscoverAnswers>(EMPTY_ANSWERS);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [error, setError] = useState("");
  const [branchQuery, setBranchQuery] = useState("");
  const [qIndex, setQIndex] = useState(0);
  const [advancing, setAdvancing] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const advanceRef = useRef<number | null>(null);
  const qIndexRef = useRef(0);
  qIndexRef.current = qIndex;

  const goTo = (i: number) => {
    if (advanceRef.current) {
      window.clearTimeout(advanceRef.current);
      advanceRef.current = null;
    }
    setAdvancing(false);
    setQIndex(i);
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scheduleAdvance = (id: string) => {
    if (advanceRef.current) window.clearTimeout(advanceRef.current);
    setAdvancing(true);
    advanceRef.current = window.setTimeout(() => {
      setAdvancing(false);
      advanceRef.current = null;
      const idx = qIndexRef.current;
      const it = items[idx];
      if (!it || it.id !== id) return;
      if (idx < items.length - 1) {
        setQIndex(idx + 1);
        cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 260);
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { answers: DiscoverAnswers; step: number; done: boolean };
      if (parsed.answers) setAnswers({ ...EMPTY_ANSWERS, ...parsed.answers });
      if (typeof parsed.step === "number") setStep(parsed.step);
      if (parsed.done) setDone(true);
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ answers, step, done }));
    } catch {
      /* storage may be unavailable */
    }
  }, [answers, step, done]);

  const set = <K extends keyof DiscoverAnswers>(key: K, value: DiscoverAnswers[K]) =>
    setAnswers((a) => ({ ...a, [key]: value }));

  const group = groupOf(answers.level);
  const levelLabel = EDUCATION_LEVELS.find((l) => l.id === answers.level)?.label ?? "";
  const levelDesc = EDUCATION_LEVELS.find((l) => l.id === answers.level)?.description ?? "";
  const items = useMemo(() => questionsFor(answers), [answers]);
  const isAnswered = (it: (typeof items)[number]) =>
    it.kind === "q"
      ? (() => {
          const v = answers.picks?.[it.id];
          return Array.isArray(v) ? v.length > 0 : v !== undefined;
        })()
      : answers.ratings[it.id] !== undefined;
  const answeredCount = items.filter(isAnswered).length;
  const currentItem = items[Math.min(qIndex, items.length - 1)];

  useEffect(() => {
    if (step !== 1) return;
    const first = items.findIndex((it) => (it.kind === "q" ? answers.picks?.[it.id] === undefined : answers.ratings[it.id] === undefined));
    setQIndex(first === -1 ? 0 : first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const steps: Step[] = [
    {
      key: "about",
      title: "Where are you starting from?",
      sub: "You don't have to have your whole life figured out today. Just tell us where you are right now, and we'll explore calmly together.",
      canContinue: Boolean(answers.level),
      error: "Pick your current stage above whenever you're ready",
      content: (
        <div className="space-y-6">
          <Field label="What should we call you?">
            <input className={inputCls} value={answers.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name (optional)" />
          </Field>
          <Field label="Where are you in your journey?">
            <div className="relative">
              <select className={`${inputCls} cursor-pointer appearance-none pr-11`} value={answers.level} onChange={(e) => set("level", e.target.value)}>
                <option value="" disabled>
                  Choose your current stage
                </option>
                {EDUCATION_LEVELS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            </div>
          </Field>
          {answers.level && (
            <div className="rounded-[12px] border border-[rgba(224,180,76,0.22)] border-l-[3px] border-l-[#3E6B56] bg-[rgba(224,180,76,0.08)] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#B9C4CE]">
              {levelDesc}
            </div>
          )}
          {group === "class12" && (
            <Field label="Which stream are you in?">
              <div className="relative">
                <select
                  className={`${inputCls} cursor-pointer appearance-none pr-11`}
                  value={answers.course}
                  onChange={(e) => {
                    set("course", e.target.value);
                    set("focus", []);
                  }}
                >
                  <option value="" disabled>
                    Choose a stream
                  </option>
                  {CLASS12_COURSES.filter((c) => c !== "Other courses").map((c) => (
                    <option key={c} value={c}>
                      {STREAM_LABELS[c] ?? c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
              </div>
            </Field>
          )}
          {group === "btech" && (
            <Field label="Branch or field (optional)">
              <select className={`${inputCls} pr-10`} value={answers.branch} onChange={(e) => set("branch", e.target.value)}>
                <option value="">Choose a branch or field (optional)</option>
                {BTECH_BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </Field>
          )}
          {group === "graduate" && (
            <Field label="Branch or field (optional)">
              <select className={`${inputCls} pr-10`} value={answers.qualification} onChange={(e) => set("qualification", e.target.value)}>
                <option value="">Choose your qualification (optional)</option>
                {GRAD_QUALS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </Field>
          )}
        </div>
      ),
    },
    {
      key: "interests",
      title: "What pulls your attention?",
      sub: "25 quick questions, one at a time. Go with your first reaction — there are no wrong answers.",
      canContinue: items.every(isAnswered),
      error: "Answer all 25 questions to continue.",
      content: (
        <div className="grid gap-5 lg:grid-cols-[190px_1fr] lg:items-start">
          <aside className="order-first flex flex-col items-center rounded-[20px] border border-[rgba(224,180,76,0.18)] bg-[rgba(255,255,255,0.03)] p-3 lg:order-none lg:sticky lg:top-24 lg:p-4">
            <FocusGenie hue={224 + (qIndex / 24) * 44} className="genie-float h-28 w-28 sm:h-32 sm:w-32 lg:h-40 lg:w-40" />
            <p className="mt-1 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">Focus Genie</p>
            <p className="mt-1 hidden text-center text-[10.5px] leading-relaxed text-[#7C8B82] lg:block">Staying with you, question by question.</p>
          </aside>
          <div>
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#E0B44C]">Question {qIndex + 1} of {items.length}</span>
            <span className="text-[#94A3B8]">{answeredCount} answered</span>
          </div>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.10)]"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={items.length}
            aria-valuenow={answeredCount}
            aria-valuetext={`${answeredCount} of ${items.length} questions answered`}
          >
            <div className="h-full rounded-full bg-[#E0B44C] transition-all duration-300" style={{ width: `${Math.round((answeredCount / Math.max(items.length, 1)) * 100)}%` }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Question progress">
            {items.map((it, i) => {
              const done = isAnswered(it);
              const current = i === qIndex;
              return (
                <button
                  key={it.id}
                  type="button"
                  role="tab"
                  aria-selected={current}
                  aria-label={`Question ${i + 1}${done ? ", answered" : ", unanswered"}`}
                  title={`Question ${i + 1}${done ? " · answered" : " · not answered"}`}
                  onClick={() => goTo(i)}
                  className={`h-6 w-6 rounded-full border text-[9.5px] font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B44C]/60 ${
                    current
                      ? "border-[#E0B44C] bg-[#E0B44C] text-[#0E1621]"
                      : done
                        ? "border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.08)] text-[#E2E8F0]"
                        : "border-[rgba(255,255,255,0.16)] text-[#94A3B8] hover:border-[#E0B44C]/50"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          {currentItem && (
            <div className="mt-6">
              {currentItem.kind === "q" ? (
                <>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94A3B8]">{currentItem.q.multi ? "Select all that apply" : "Choose one"}</p>
                  <h2 className="mt-2 font-display text-xl font-semibold leading-snug sm:text-2xl">{currentItem.q.title}</h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#B9C4CE]">{currentItem.q.hint}</p>
                  <div className="mt-5 grid gap-2">
                    {currentItem.q.options.map((opt, idx) => {
                      const raw = answers.picks?.[currentItem.id];
                      const active = currentItem.q.multi ? Array.isArray(raw) && raw.includes(idx) : raw === idx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            if (currentItem.q.multi) {
                              const arr = Array.isArray(raw) ? [...raw] : [];
                              const nextArr = arr.includes(idx) ? arr.filter((x) => x !== idx) : [...arr, idx];
                              set("picks", { ...answers.picks, [currentItem.id]: nextArr });
                            } else {
                              set("picks", { ...answers.picks, [currentItem.id]: idx });
                              scheduleAdvance(currentItem.id);
                            }
                          }}
                          aria-pressed={active}
                          className={`rounded-[10px] border px-4 py-3 text-left text-[14px] font-semibold transition ${
                            active
                              ? "border-[#E0B44C] bg-[rgba(224,180,76,0.12)] text-[#E0B44C]"
                              : "border-[rgba(224,180,76,0.22)] text-[#F5F2EB] hover:border-[#E0B44C]/50 hover:bg-[rgba(255,255,255,0.04)]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94A3B8]">{currentItem.o.sectorName}</p>
                  <h2 className="mt-2 font-display text-xl font-semibold leading-snug sm:text-2xl">
                    How curious are you about the work of {/^[aeiou]/i.test(currentItem.o.title) ? "an" : "a"} {currentItem.o.title}?
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#B9C4CE]">{currentItem.o.summary}</p>
                  <div className="mt-5 grid gap-2">
                    {["Not for me", "Maybe", "Interested", "Very interested"].map((label, score) => {
                      const active = answers.ratings[currentItem.id] === score;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => {
                            set("ratings", { ...answers.ratings, [currentItem.id]: score });
                            scheduleAdvance(currentItem.id);
                          }}
                          aria-pressed={active}
                          className={`rounded-[10px] border px-4 py-3 text-left text-[14px] font-semibold transition ${
                            active
                              ? "border-[#E0B44C] bg-[rgba(224,180,76,0.12)] text-[#E0B44C]"
                              : "border-[rgba(224,180,76,0.22)] text-[#F5F2EB] hover:border-[#E0B44C]/50 hover:bg-[rgba(255,255,255,0.04)]"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goTo(Math.max(0, qIndex - 1))}
                  disabled={qIndex === 0}
                  className="text-[12px] font-semibold text-[#94A3B8] hover:text-[#F5F2EB] disabled:opacity-40"
                >
                  ← Previous question
                </button>
                <button
                  type="button"
                  onClick={() => goTo(Math.min(items.length - 1, qIndex + 1))}
                  disabled={qIndex >= items.length - 1 || advancing}
                  className="text-[12px] font-semibold text-[#E0B44C] hover:underline disabled:opacity-40"
                >
                  Next question →
                </button>
              </div>
            </div>
          )}
          </div>
        </div>
      ),
    },
  ];

  const current = steps[Math.min(step, steps.length - 1)];
  const progress = Math.round(((step + 1) / steps.length) * 100);

  const next = () => {
    if (!current.canContinue) {
      if (step === 1) {
        const missing = items
          .map((it, i) => (isAnswered(it) ? null : i + 1))
          .filter((n): n is number => n !== null);
        setError(`Still unanswered: ${missing.slice(0, 12).join(", ")}${missing.length > 12 ? "…" : ""}. Tap any number above to jump there.`);
      } else {
        setError(current.error ?? "Complete this step to continue.");
      }
      return;
    }
    setError("");
    if (step >= steps.length - 1) {
      setDone(true);
      setReveal(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restart = () => {
    setAnswers(EMPTY_ANSWERS);
    setStep(0);
    setDone(false);
    setReveal(false);
    setError("");
  };

  if (done && reveal) {
    return (
      <CongratulationsReveal
        onViewResults={() => {
          setReveal(false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onBack={() => {
          setReveal(false);
          setDone(false);
          setStep(1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  if (done) {
    return (
      <Dashboard
        answers={answers}
        onRestart={restart}
        onEdit={() => {
          setDone(false);
          setStep(0);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onReopenReveal={() => {
          setReveal(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  const TABS = ["About you", "Know about yourself"];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0E1621] via-[#111B28] to-[#152232] text-[#F5F2EB]">
      <SereneBackdrop />
      <div className="relative">
      <div className="mx-auto w-full max-w-[860px] px-4 py-8 sm:py-12">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#94A3B8] hover:text-[#F5F2EB]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Career OS
        </Link>

        <div ref={cardRef} className="mt-5 scroll-mt-24 rounded-[28px] border border-[rgba(224,180,76,0.20)] bg-[rgba(20,31,46,0.80)] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.35)] backdrop-blur-[20px] sm:p-[44px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(224,180,76,0.22)] bg-[rgba(255,255,255,0.06)] px-3.5 py-1.5 text-[11px] font-semibold text-[#E0B44C]">
            <Sunrise className="h-3.5 w-3.5" /> Breathe easy · No pressure, no judgment
          </span>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#94A3B8]">
            {step < 2 ? TABS[step] : levelLabel} · {step + 1} of {steps.length}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">{current.title}</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#B9C4CE]">{current.sub}</p>

          {step < 2 && (
            <div className="mt-6 flex" role="tablist" aria-label="Onboarding steps">
              <button
                type="button"
                role="tab"
                aria-selected
                aria-label={`Step ${step + 1} of 5: ${TABS[step]}`}
                className="rounded-full border border-[rgba(224,180,76,0.22)] bg-[rgba(224,180,76,0.12)] px-4 py-2 text-left text-[12px] font-semibold text-[#E0B44C] sm:text-center"
              >
                <span className="mr-1 font-mono text-[10px] opacity-80">0{step + 1}</span> {TABS[step]}
              </button>
            </div>
          )}

          <div className="mt-7">{current.content}</div>

          {error && (
            <p role="alert" aria-live="polite" className="mt-3 text-[12.5px] font-medium text-[#E8C87E]">{error}</p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            {step > 0 ? (
              <button
                type="button"
                onClick={back}
                className="inline-flex items-center gap-1.5 rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.06)] px-5 py-2.5 text-sm font-semibold text-[#B9C4CE] transition hover:border-[#E0B44C]/50 hover:text-[#F5F2EB]"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={next}
              className={`inline-flex items-center gap-2 rounded-[14px] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B44C] ${
                current.canContinue ? "bg-[#C25E3E] shadow-[0_6px_18px_rgba(194,94,62,0.22)] hover:bg-[#A94D30]" : "bg-[#C25E3E]/45"
              }`}
            >
              {step === steps.length - 1 ? (items.every(isAnswered) ? "See my possibilities" : `Answer ${items.length - answeredCount} more to see possibilities`) : "Continue"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-[11.5px] text-[#94A3B8]">
          Private &amp; saved only on your device · You can change your mind anytime.
        </p>
      </div>
      </div>
    </div>
  );
}


function FocusGenie({ hue, className = "" }: { hue: number; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const body = `hsl(${hue}, 68%, 32%)`;
  const light = `hsl(${hue}, 68%, 52%)`;
  const deep = `hsl(${hue}, 68%, 22%)`;
  const gid = `genieGlow-${uid}`;
  const bid = `genieBody-${uid}`;
  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label="Focus Genie, your calm study companion">
      <defs>
        <radialGradient id={gid} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={light} stopOpacity="0.55" style={{ transition: "stop-color 1.2s ease" }} />
          <stop offset="70%" stopColor={body} stopOpacity="0.16" style={{ transition: "stop-color 1.2s ease" }} />
          <stop offset="100%" stopColor={body} stopOpacity="0" style={{ transition: "stop-color 1.2s ease" }} />
        </radialGradient>
        <linearGradient id={bid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} stopOpacity="0.95" style={{ transition: "stop-color 1.2s ease" }} />
          <stop offset="55%" stopColor={body} style={{ transition: "stop-color 1.2s ease" }} />
          <stop offset="100%" stopColor={deep} style={{ transition: "stop-color 1.2s ease" }} />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="140" rx="86" ry="96" fill={`url(#${gid})`} />

      {/* wispy tail */}
      <path d="M100 196 C 78 212, 70 232, 84 246 C 96 256, 116 250, 122 238 C 112 240, 104 234, 106 224 C 108 214, 116 206, 112 198 Z" fill={`url(#${bid})`} style={{ transition: "fill 1.2s ease" }} opacity="0.85" />

      {/* body */}
      <path d="M100 76 C 128 76, 146 98, 146 128 C 146 156, 138 176, 128 190 C 120 200, 108 204, 100 204 C 92 204, 80 200, 72 190 C 62 176, 54 156, 54 128 C 54 98, 72 76, 100 76 Z" fill={`url(#${bid})`} style={{ transition: "fill 1.2s ease" }} />

      {/* turban */}
      <path d="M66 82 C 66 56, 80 40, 100 40 C 120 40, 134 56, 134 82 C 124 74, 112 70, 100 70 C 88 70, 76 74, 66 82 Z" fill={`url(#${bid})`} style={{ transition: "fill 1.2s ease" }} />
      <circle cx="100" cy="38" r="6" fill="#E0B44C" />

      {/* face */}
      <ellipse cx="100" cy="108" rx="30" ry="26" fill="rgba(255,255,255,0.10)" />
      <path d="M88 104 q4 -5 8 0" stroke="#F5F2EB" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M104 104 q4 -5 8 0" stroke="#F5F2EB" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M92 120 q8 6 16 0" stroke="#F5F2EB" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />

      {/* crossed arms */}
      <path d="M70 142 C 84 136, 116 136, 130 142 C 128 152, 118 158, 100 158 C 82 158, 72 152, 70 142 Z" fill={`url(#${bid})`} opacity="0.9" style={{ transition: "fill 1.2s ease" }} />
      <path d="M72 144 C 88 150, 112 150, 128 144" stroke="#F5F2EB" strokeWidth="1.6" opacity="0.35" fill="none" />

      {/* sparkles */}
      <circle cx="40" cy="70" r="2.4" fill="#E0B44C" opacity="0.7" />
      <circle cx="160" cy="58" r="2" fill="#E0B44C" opacity="0.55" />
      <circle cx="152" cy="176" r="1.8" fill="#E0B44C" opacity="0.45" />
      <circle cx="46" cy="182" r="1.6" fill="#E0B44C" opacity="0.4" />
    </svg>
  );
}

function SereneBackdrop() {
  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute -left-40 top-1/2 h-[760px] w-[760px] -translate-y-1/2 text-[#E0B44C] opacity-[0.16]" viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="104" />
        <circle cx="200" cy="200" r="58" />
        <path d="M200 4 V396 M4 200 H396" strokeDasharray="2 10" />
        <path d="M200 96 L212 188 L304 200 L212 212 L200 304 L188 212 L96 200 L188 188 Z" fill="currentColor" fillOpacity="0.12" stroke="none" />
      </svg>
      <svg aria-hidden className="pointer-events-none absolute -right-36 bottom-[-60px] h-[680px] w-[680px] text-[#5C9E92] opacity-[0.18]" viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="200" cy="200" r="190" strokeDasharray="1 12" />
        <circle cx="200" cy="200" r="130" />
        <path d="M340 360 C 300 316, 292 282, 300 236" strokeLinecap="round" />
        <path d="M300 236 C 274 246, 254 240, 242 224 C 268 216, 290 222, 300 236 Z" fill="currentColor" fillOpacity="0.3" stroke="none" />
        <path d="M300 236 C 304 210, 320 194, 344 190 C 342 214, 322 230, 300 236 Z" fill="currentColor" fillOpacity="0.24" stroke="none" />
      </svg>
      {[
        [8, 18], [18, 72], [26, 34], [34, 88], [46, 12], [58, 64], [66, 26], [74, 82], [86, 44], [92, 16],
        [12, 48], [22, 92], [30, 58], [42, 78], [52, 28], [62, 92], [70, 52], [80, 22], [90, 70], [96, 38],
      ].map(([x, y], i) => (
        <span
          key={i}
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-[#F5E6C4]"
          style={{ left: `${x}%`, top: `${y}%`, width: i % 4 === 0 ? 3 : 2, height: i % 4 === 0 ? 3 : 2, opacity: i % 3 === 0 ? 0.5 : 0.28 }}
        />
      ))}
      <div
        aria-hidden
        className="animate-breathe pointer-events-none absolute left-1/2 top-[42%] h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(224,180,76,0.08) 0%, rgba(92,158,146,0.07) 46%, rgba(92,158,146,0) 72%)" }}
      />
      <div
        aria-hidden
        className="animate-breathe pointer-events-none absolute left-1/2 top-[58%] h-[460px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{ background: "radial-gradient(ellipse, rgba(224,180,76,0.10) 0%, rgba(14,22,33,0) 70%)", animationDelay: "4s" }}
      />
    </>
  );
}

function Dashboard({
  answers,
  onRestart,
  onEdit,
  onReopenReveal,
}: {
  answers: DiscoverAnswers;
  onRestart: () => void;
  onEdit: () => void;
  onReopenReveal?: () => void;
}) {
  const { toggleSave, isSaved } = useMarg();
  const group = groupOf(answers.level);
  const levelLabel = EDUCATION_LEVELS.find((l) => l.id === answers.level)?.label ?? "";
  const { recs, sectorIds } = useMemo(() => recommend(answers), [answers]);
  const sectorScoresMap = useMemo(() => sectorScores(answers), [answers]);
  const topSectors = Object.entries(sectorScoresMap)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 8)
    .map(([id]) => SECTORS.find((sec) => sec.id === id)?.name)
    .filter(Boolean) as string[];
  const sectorMap = useMemo(() => Object.fromEntries(SECTORS.map((s) => [s.id, s])), []);
  const shortNames = useMemo(() => Object.fromEntries(SECTORS.map((s) => [s.id, s.shortName])), []);
  const interests = interestLabels(sectorScoresMap, shortNames, 3);
  const streamPicks = group === "class10" ? streamSuggestions(sectorScoresMap) : [];
  const degreePicks = group === "class12" ? degreeSuggestions(sectorScoresMap, answers.course) : [];
  const primaryStream = streamPicks[0];
  const secondaryStream = streamPicks[1];
  const primaryDegree = degreePicks[0];
  const backupDegrees = degreePicks.slice(1, 3);
  const allowedSectorIds =
    group === "class10" && primaryStream
      ? new Set(sectorIdsForStream(primaryStream.key))
      : group === "class12" && primaryDegree
        ? new Set(sectorIdsForDegree(primaryDegree.degree.key))
        : null;
  const matchedRecs = allowedSectorIds ? recs.filter((r) => allowedSectorIds.has(r.occupation.sector)) : [];
  const alignedRecs = allowedSectorIds ? (matchedRecs.length ? matchedRecs : recs) : recs;
  const paddedRecs = (() => {
    if (!allowedSectorIds || alignedRecs.length >= 4) return alignedRecs;
    const seen = new Set(alignedRecs.map((r) => r.occupation.serial));
    const extra = [...allowedSectorIds]
      .flatMap((id) => primaryCareersInSector(id as SectorId))
      .filter((o) => !seen.has(o.serial))
      .slice(0, 4 - alignedRecs.length)
      .map((o) => ({ occupation: o, reason: `it sits in ${o.sectorName}, a field your answers pointed toward` }));
    return [...alignedRecs, ...extra];
  })();
  const topCareers = paddedRecs.slice(0, 3).map((r) => r.occupation.title);
  const maxSectorScore = Math.max(1, ...Object.values(sectorScoresMap));
  const explorerPool: ExplorerItem[] = (() => {
    const base = paddedRecs.map((r) => ({ occupation: r.occupation, reason: r.reason }));
    const seen = new Set(base.map((b) => b.occupation.serial));
    const extraSectors = [...Object.entries(sectorScoresMap)]
      .filter(([, score]) => score > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id]) => id);
    const extra = extraSectors
      .flatMap((id) => careersInSector(id as SectorId))
      .filter((o) => !seen.has(o.serial))
      .slice(0, Math.max(0, 8 - base.length))
      .map((o) => ({ occupation: o, reason: `it sits in ${o.sectorName}, a field your answers pointed toward` }));
    return [...base, ...extra];
  })()
    .slice(0, 8)
    .map((item, i) => ({
      ...item,
      fit: Math.max(28, Math.round(((sectorScoresMap[item.occupation.sector] ?? 0) / maxSectorScore) * 100) - i * 2),
    }));
  const interestText = interests.length ? interests.join(", ") : "the fields you explored";
  const careerText = topCareers.join(", ");
  const known = [...Object.keys(answers.skills), ...Object.keys(answers.gradSkills), answers.skillCustom, answers.learnCustom]
    .join(",")
    .toLowerCase();

  const seenSkill = new Set<string>();
  const skillsToDevelop = recs
    .flatMap((r) => r.occupation.skills)
    .filter((sk) => {
      const norm = sk.toLowerCase().replace(/domain (knowledge|expertise)/, "domain knowledge");
      if (known.includes(norm) || seenSkill.has(norm)) return false;
      seenSkill.add(norm);
      return true;
    })
    .slice(0, 10);

  const courseLabel = answers.branchCustom || answers.branch || answers.qualCustom || answers.qualification || answers.courseCustom || answers.course;

  const nextSteps =
    group === "btech"
      ? YEAR_GUIDANCE[answers.level] ?? []
      : group === "class10"
        ? [
            "Discuss stream options with a teacher or parent before deciding.",
            "Check your state's polytechnic and ITI admission calendar if practical learning appeals.",
            "Read the subject list for two streams you are considering.",
            "Take the Career OS Compass quiz for a second, interest-based view.",
          ]
        : group === "class12"
          ? [
              "Verify eligibility in the official notification before applying anywhere.",
              "Map entrance exams relevant to your course and their dates.",
              "Shortlist three degree options and one backup route.",
              "Talk to at least one person actually working in a field you like.",
            ]
          : [
              "Check eligibility, age limits and dates in each official notification.",
              "Tailor your resume to two role families rather than sending one generic version.",
              "Build one portfolio project or certification that proves the skill you claim.",
              "Decide whether higher study is worth it for your target roles before enrolling.",
            ];

  const articleWord = /^[AEIOU]/i.test(levelLabel) ? "an" : "a";
  const stageNote = (o: Occupation) =>
    group === "class10"
      ? `You're in Class 10 now — choosing ${primaryStream?.short ?? "this stream"} in Class 11–12 keeps this path open, and you can test it before committing.`
      : group === "class12"
        ? `As a Class 12 ${answers.course || "student"} student, ${primaryDegree?.degree.badge ?? "a related degree"} is the natural next step toward this path.`
        : group === "btech"
          ? `Your BTech ${answers.branch || "studies"} background and the tools you already use feed directly into this kind of work.`
          : `Your ${answers.qualification || "degree"} background gives you a head start here — and ${o.sectorName.toLowerCase()} rewards that experience.`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0E1621] via-[#111B28] to-[#152232] text-[#F5F2EB]">
      {/* faint warm compass watermark */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="absolute -left-40 top-10 h-[560px] w-[560px] text-[#E0B44C] opacity-[0.10]" viewBox="0 0 400 400" fill="none">
          {[60, 110, 160, 195].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1" strokeDasharray={r === 195 ? "2 8" : undefined} />
          ))}
          <path d="M200 10v380M10 200h380" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 10" />
        </svg>
        <svg className="absolute -right-48 bottom-0 h-[620px] w-[620px] text-[#E0B44C] opacity-[0.09]" viewBox="0 0 400 400" fill="none">
          {[70, 125, 180].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1" />
          ))}
          <path d="M200 20v360M20 200h360" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 10" />
        </svg>
      </div>

      <div className="relative">
        <div className="container max-w-6xl py-10 sm:py-14">
          {/* Slim top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(224,180,76,0.22)] bg-[rgba(20,31,46,0.80)] px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E0B44C]">Your personalised Career OS dashboard</p>
              <p className="mt-0.5 font-display text-xl font-semibold text-[#F5F2EB]">
                {answers.name ? `Welcome, ${answers.name}.` : "Welcome."} Here is your map.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {onReopenReveal && (
                <button
                  type="button"
                  onClick={onReopenReveal}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(224,180,76,0.40)] px-4 py-2 text-[12px] font-semibold text-[#E0B44C] transition hover:bg-[rgba(224,180,76,0.12)]"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Re-open congratulations
                </button>
              )}
              <button
                type="button"
                onClick={onEdit}
                className="rounded-full border border-[rgba(224,180,76,0.40)] px-4 py-2 text-[12px] font-bold text-[#E0B44C] transition hover:bg-[rgba(224,180,76,0.12)]"
              >
                Edit answers
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(224,180,76,0.22)] px-4 py-2 text-[12px] font-semibold text-[#B9C4CE] transition hover:border-[rgba(224,180,76,0.40)] hover:text-[#E0B44C]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Start over
              </button>
            </div>
          </div>

          {/* Stage-based hero */}
          {group === "class10" && primaryStream && (
            <section className="mt-12 rounded-2xl border border-[rgba(224,180,76,0.35)] bg-[rgba(20,31,46,0.80)] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.32)] sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E0B44C]">Your recommended stream after Class 10</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gradient-to-b from-[#D97A4E] to-[#B85A2B] px-4 py-1.5 font-display text-[15px] font-semibold text-white">
                  {primaryStream.badge}
                </span>
                {secondaryStream && (
                  <span className="rounded-full border border-[rgba(224,180,76,0.40)] bg-[rgba(224,180,76,0.10)] px-3 py-1.5 text-[11.5px] font-semibold text-[#E0B44C]">
                    Also worth considering: {secondaryStream.short}
                  </span>
                )}
              </div>
              <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-[#B9C4CE]">
                Based on your interests — you chose <span className="font-semibold text-[#F5F2EB]">{interestText}</span> — your strengths point
                toward careers like <span className="font-semibold text-[#F5F2EB]">{careerText}</span>. To pursue this path, your best next step
                after Class 10 is selecting the <span className="font-semibold text-[#E0B44C]">{primaryStream.badge}</span> stream in Class 11–12.
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#94A3B8]">This stream opens: {primaryStream.unlocked}</p>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  "Class 10 (Now)",
                  `Choose ${primaryStream.short} (Class 11–12)`,
                  "Target entrance exams & degree",
                  "Future careers unlocked",
                ].map((label, i) => (
                  <li key={label} className="relative rounded-xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.05)] px-4 py-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B85A2B] text-[11px] font-bold text-white">{i + 1}</span>
                    <p className="mt-2 text-[12.5px] font-semibold leading-snug text-[#F5F2EB]">{label}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {group === "class12" && primaryDegree && (
            <section className="mt-12 rounded-2xl border border-[rgba(224,180,76,0.35)] bg-[rgba(20,31,46,0.80)] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.32)] sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E0B44C]">Your recommended college degree &amp; branch</p>
              <div className="mt-3">
                <span className="inline-block rounded-full bg-gradient-to-b from-[#D97A4E] to-[#B85A2B] px-4 py-1.5 font-display text-[15px] font-semibold text-white">
                  {primaryDegree.degree.badge}
                </span>
              </div>
              <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-[#B9C4CE]">
                Because you're interested in <span className="font-semibold text-[#F5F2EB]">{interestText}</span>, we recommend choosing{" "}
                <span className="font-semibold text-[#E0B44C]">{primaryDegree.degree.badge}</span>. This branch builds the exact skills and
                foundation that lead to career opportunities like <span className="font-semibold text-[#F5F2EB]">{careerText}</span>.
              </p>
              {primaryDegree.prerequisiteNote && (
                <p className="mt-3 rounded-xl border border-[rgba(224,180,76,0.35)] bg-[rgba(224,180,76,0.10)] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#E0B44C]">
                  {primaryDegree.prerequisiteNote}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {backupDegrees.map((b) => (
                  <span key={b.degree.key} className="rounded-full border border-[rgba(224,180,76,0.22)] bg-[rgba(255,255,255,0.05)] px-3 py-1.5 text-[11.5px] font-semibold text-[#B9C4CE]">
                    Related: {b.degree.badge}
                  </span>
                ))}
                {primaryDegree.degree.exams.map((e) => (
                  <span key={e} className="rounded-full border border-[rgba(224,180,76,0.35)] bg-[rgba(224,180,76,0.12)] px-3 py-1.5 text-[11.5px] font-bold text-[#E0B44C]">
                    {e}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-[#94A3B8]">Exams to target are shown as gold pills. Always confirm eligibility in the official notification.</p>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  "Class 12 (Now)",
                  "Target entrance exams",
                  `Join ${primaryDegree.degree.badge.split(" / ")[0]}`,
                  "Career opportunities unlocked",
                ].map((label, i) => (
                  <li key={label} className="relative rounded-xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.05)] px-4 py-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B85A2B] text-[11px] font-bold text-white">{i + 1}</span>
                    <p className="mt-2 text-[12.5px] font-semibold leading-snug text-[#F5F2EB]">{label}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <PathExplorer
            items={explorerPool}
            stageNote={stageNote}
            onRetake={onEdit}
            compareHref={`/compare?a=${explorerPool[0]?.occupation.serial ?? "001"}&b=${explorerPool[1]?.occupation.serial ?? "060"}`}
          />

          {/* Compact profile summary */}
          <section className="mt-12 rounded-2xl border border-[rgba(224,180,76,0.22)] bg-[rgba(20,31,46,0.80)] px-5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
            <p className="max-w-3xl text-[12.5px] leading-relaxed text-[#B9C4CE]">
              Built from your answers as {articleWord} {levelLabel ? `${levelLabel} ` : ""}student{courseLabel ? ` · ${courseLabel}` : ""}.
              Suggestions are interest-based starting points, not predictions.
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[rgba(255,255,255,0.10)] pt-3 sm:grid-cols-4">
              {[
                ["Education level", levelLabel],
                [group === "btech" ? "Branch" : group === "graduate" ? "Qualification" : "Course / stream", courseLabel || "Not specified"],
                ["Interests explored", String(topSectors.length)],
                ["Questions answered", String(Object.keys(answers.picks ?? {}).length + Object.keys(answers.ratings ?? {}).length)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[9.5px] font-bold uppercase tracking-wider text-[#E0B44C]">{label}</dt>
                  <dd className="mt-0.5 text-[12.5px] font-semibold text-[#F5F2EB]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {topSectors.map((i) => (
                <span key={i} className="rounded-full border border-[rgba(224,180,76,0.30)] bg-[rgba(224,180,76,0.12)] px-2.5 py-1 text-[11px] font-semibold text-[#E0B44C]">
                  {i}
                </span>
              ))}
            </div>
          </section>

          {/* Level-specific panels */}
          {group === "class10" && (
            <section className="mt-12">
              <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">Possible academic streams</h2>
              <p className="mt-1 text-[12.5px] text-[#B9C4CE]">
                Exploring a stream does not guarantee admission or suitability. Use this comparison to ask better questions.
              </p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {Object.entries(STREAM_INFO).map(([name, info]) => {
                  const chosen = answers.streams.includes(name);
                  return (
                    <div
                      key={name}
                      className={`rounded-xl border p-4 ${chosen ? "border-[rgba(224,180,76,0.55)] bg-[rgba(224,180,76,0.10)]" : "border-[rgba(224,180,76,0.22)] bg-[rgba(20,31,46,0.80)] shadow-[0_10px_30px_rgba(0,0,0,0.28)]"}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-[#F5F2EB]">{name}</h3>
                        {chosen && <span className="rounded-full bg-[#B85A2B] px-2 py-0.5 text-[10px] font-bold text-white">You selected this</span>}
                      </div>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-[#B9C4CE]">{info.summary}</p>
                      <p className="mt-2 text-[11px] text-[#94A3B8]">Subjects: {info.subjects}</p>
                      <p className="mt-1 text-[11px] text-[#F5F2EB]">Opens: {info.opens}</p>
                      <Link href="/roadmaps" className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#E0B44C] hover:underline">
                        See Class 10 roadmaps <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Sectors, skills, next steps */}
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <section className="rounded-xl border border-[rgba(224,180,76,0.22)] bg-[rgba(20,31,46,0.80)] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
              <h2 className="font-display text-lg font-semibold text-[#F5F2EB]">Relevant sectors</h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {sectorIds.map((id) => {
                  const s = sectorMap[id];
                  return s ? (
                    <Link
                      key={id}
                      href={`/sector/${id}`}
                      className="rounded-full border border-[rgba(224,180,76,0.30)] px-2.5 py-1 text-[11px] font-semibold text-[#E0B44C] transition hover:bg-[rgba(224,180,76,0.12)]"
                    >
                      {s.shortName}
                    </Link>
                  ) : null;
                })}
              </div>
              <p className="mt-3 text-[11px] text-[#94A3B8]">Sectors of the occupations matched above.</p>
            </section>

            <section className="rounded-xl border border-[rgba(224,180,76,0.22)] bg-[rgba(20,31,46,0.80)] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
              <h2 className="font-display text-lg font-semibold text-[#F5F2EB]">Skills to develop</h2>
              <ul className="mt-3 space-y-1.5">
                {skillsToDevelop.map((s) => (
                  <li key={s} className="flex gap-1.5 text-[12px] text-[#B9C4CE]">
                    <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[#C27D2C]" /> {s}
                  </li>
                ))}
                {skillsToDevelop.length === 0 && <li className="text-[12px] text-[#94A3B8]">Add interests to generate skill suggestions.</li>}
              </ul>
            </section>

            <section className="rounded-xl border border-[rgba(224,180,76,0.22)] bg-[rgba(20,31,46,0.80)] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
              <h2 className="font-display text-lg font-semibold text-[#F5F2EB]">Your next steps</h2>
              <ol className="mt-3 space-y-2">
                {nextSteps.map((s, i) => (
                  <li key={s} className="flex gap-2 text-[12px] leading-relaxed text-[#B9C4CE]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[rgba(224,180,76,0.12)] text-[9px] font-bold text-[#E0B44C]">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Education pathways from records */}
          <section className="mt-8 rounded-xl border border-[rgba(224,180,76,0.22)] bg-[rgba(20,31,46,0.80)] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
            <h2 className="font-display text-xl font-semibold text-[#F5F2EB]">Education pathways from these records</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {recs.slice(0, 2).map(({ occupation: o }) => (
                <div key={o.serial}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E0B44C]">{o.title}</p>
                  <ol className="mt-2 space-y-1">
                    {(group === "btech"
                      ? o.educationRoute.filter((r) => /b\.?tech|be\b|gate|engineering|graduation|b\.?e\./i.test(r)).slice(0, 4)
                      : group === "graduate"
                        ? o.educationRoute.filter((r) => !/^class (10|12)\b/i.test(r.trim())).slice(0, 4)
                        : o.educationRoute
                    )
                      .slice(0, 4)
                      .map((s, i) => (
                        <li key={s} className="flex gap-2 text-[11.5px] leading-relaxed text-[#B9C4CE]">
                          <span className="text-[#C27D2C]">{i + 1}.</span> {s}
                        </li>
                      ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-[rgba(224,180,76,0.22)] bg-[rgba(224,180,76,0.07)] p-4">
            <GraduationCap className="h-5 w-5 text-[#E0B44C]" />
            <p className="flex-1 text-[12px] leading-relaxed text-[#B9C4CE]">
              Suggestions are interest-based. Eligibility, admission and qualifications must always be checked in the official notification.
            </p>
            <button
              type="button"
              onClick={() =>
                toggleSave({
                  key: "discover-profile",
                  type: "roadmap",
                  id: "discover",
                  title: "My discovery profile",
                  href: "/discover",
                  note: `${levelLabel}${courseLabel ? ` · ${courseLabel}` : ""}`,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B85A2B] px-4 py-2 text-[12px] font-bold text-white transition hover:bg-[#9C4A22]"
            >
              <Compass className="h-3.5 w-3.5" /> Save profile to My Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CongratulationsReveal({ onViewResults, onBack }: { onViewResults: () => void; onBack: () => void }) {
  const sparkles = [
    { top: "14%", left: "12%", size: 3, delay: "0s" },
    { top: "22%", left: "78%", size: 2, delay: "1.2s" },
    { top: "38%", left: "8%", size: 2, delay: "2.1s" },
    { top: "10%", left: "46%", size: 2, delay: "0.6s" },
    { top: "52%", left: "88%", size: 3, delay: "1.7s" },
    { top: "30%", left: "62%", size: 2, delay: "2.6s" },
    { top: "64%", left: "18%", size: 2, delay: "0.9s" },
    { top: "18%", left: "30%", size: 2, delay: "3.1s" },
  ];
  return (
    <div className="reveal-screen relative min-h-screen overflow-hidden bg-gradient-to-b from-[#091021] via-[#0D1429] to-[#141C38] text-[#F5F2EB]">
      {/* golden compass rings */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <svg className="absolute -left-24 top-24 h-[520px] w-[520px] text-[#E0B44C] opacity-[0.09]" viewBox="0 0 400 400" fill="none">
          {[70, 120, 165, 192].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1" strokeDasharray={r === 192 ? "2 9" : undefined} />
          ))}
          <path d="M200 12v376M12 200h376" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 12" />
          <path d="M200 30l14 156-14 14-14-14z" stroke="currentColor" strokeWidth="0.8" />
        </svg>
        <svg className="absolute -right-32 top-1/3 h-[460px] w-[460px] text-[#E0B44C] opacity-[0.08]" viewBox="0 0 400 400" fill="none">
          {[80, 140, 190].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1" />
          ))}
        </svg>
        {sparkles.map((sp, i) => (
          <span
            key={i}
            className="reveal-sparkle absolute rounded-full bg-[#F2D48A]"
            style={{ top: sp.top, left: sp.left, width: sp.size, height: sp.size, animationDelay: sp.delay }}
          />
        ))}
        {/* horizon glow + mountains */}
        <div className="absolute inset-x-0 bottom-0 h-[320px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(224,170,76,0.35),rgba(224,170,76,0)_65%)]" />
        <svg className="absolute inset-x-0 bottom-0 h-[240px] w-full" viewBox="0 0 1440 240" preserveAspectRatio="none" fill="none">
          <path d="M0 240V168l120-52 96 44 128-96 132 108 120-60 148 84 112-44 140 76 120-40 104 52v0z" fill="#0B1220" opacity="0.92" />
          <path d="M0 240V196l160-40 132 56 150-84 128 84 130-48 150 68 140-32 150 60 150-36 90 36z" fill="#070D18" />
        </svg>
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-[860px] flex-col px-4 py-6 sm:py-8">
        <div className="reveal-card relative mx-auto my-4 w-full max-w-[900px] overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.14)] bg-[rgba(11,16,34,0.55)] px-4 pb-10 pt-4 text-center shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-[14px] sm:px-12 sm:pb-12">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[radial-gradient(ellipse_at_50%_100%,rgba(240,170,80,0.28),rgba(240,170,80,0)_70%)]" />
          <div className="relative text-left">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[rgba(255,255,255,0.20)] bg-[rgba(255,255,255,0.04)] px-4 py-2 text-[12px] font-semibold text-[#D8DEE7] transition hover:border-[#E0B44C]/50 hover:text-[#F5F2EB]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
            </button>
          </div>

          {/* genie with orbital rings */}
          <div className="relative mx-auto mt-2 flex h-[250px] w-[300px] items-center justify-center sm:h-[290px] sm:w-[360px]">
            <svg aria-hidden className="absolute inset-0 h-full w-full text-[#E0B44C]" viewBox="0 0 240 210" fill="none" preserveAspectRatio="xMidYMid meet">
              <ellipse cx="120" cy="105" rx="108" ry="42" stroke="currentColor" strokeWidth="0.9" opacity="0.35" />
              <ellipse cx="120" cy="105" rx="82" ry="74" stroke="currentColor" strokeWidth="0.8" opacity="0.22" transform="rotate(18 120 105)" />
              <ellipse cx="120" cy="105" rx="96" ry="30" stroke="currentColor" strokeWidth="0.7" opacity="0.28" transform="rotate(-14 120 105)" />
            </svg>
            {[
              { top: "6%", left: "16%" },
              { top: "18%", right: "10%" },
              { bottom: "14%", left: "8%" },
              { top: "52%", right: "2%" },
            ].map((pos, i) => (
              <Sparkles key={i} className="absolute h-3 w-3 text-[#F2D48A]" style={{ ...pos, animationDelay: `${i * 0.7}s` }} />
            ))}
            <div
              className="flex h-[200px] w-[200px] items-center justify-center rounded-full sm:h-[230px] sm:w-[230px]"
              style={{ background: "radial-gradient(circle, hsl(268 70% 55% / 0.30) 0%, hsl(268 70% 55% / 0) 68%)" }}
            >
              <FocusGenie hue={268} className="genie-float h-[170px] w-[170px] drop-shadow-[0_0_24px_rgba(150,90,240,0.55)] sm:h-[200px] sm:w-[200px]" />
            </div>
          </div>

          <h1 className="reveal-rise mt-2 bg-gradient-to-b from-[#F6E3AE] via-[#E7C173] to-[#C99A3D] bg-clip-text font-display text-4xl font-semibold tracking-tight text-transparent sm:text-[3.4rem]">
            Congratulations!
          </h1>
          <p className="reveal-rise mt-2 font-display text-lg text-[#B9C0E8] sm:text-xl" style={{ animationDelay: "0.1s" }}>
            You were deeply focused on your future.
          </p>

          {/* golden divider with 4-point star */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#E0B44C]/70 sm:w-32" />
            <svg aria-hidden className="h-4 w-4 text-[#F2D48A]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
            </svg>
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#E0B44C]/70 sm:w-32" />
          </div>

          {/* genie transition pill */}
          <div className="reveal-rise mx-auto mt-7 inline-flex items-center gap-4 rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] px-5 py-4 sm:gap-7 sm:px-7" style={{ animationDelay: "0.15s" }}>
            <div className="flex flex-col items-center">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full sm:h-[74px] sm:w-[74px]"
                style={{ background: "radial-gradient(circle, hsl(224 68% 55% / 0.32) 0%, hsl(224 68% 55% / 0) 70%)" }}
              >
                <FocusGenie hue={224} className="h-12 w-12 sm:h-14 sm:w-14" />
              </div>
              <span className="mt-1 text-[10.5px] font-semibold text-[#C7CEDD]">Q1 · Dark Blue</span>
            </div>
            <span aria-hidden className="text-2xl font-light text-[#E0B44C] drop-shadow-[0_0_8px_rgba(224,180,76,0.5)]">→</span>
            <div className="flex flex-col items-center">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full sm:h-[74px] sm:w-[74px]"
                style={{ background: "radial-gradient(circle, hsl(268 68% 55% / 0.32) 0%, hsl(268 68% 55% / 0) 70%)" }}
              >
                <FocusGenie hue={268} className="h-12 w-12 sm:h-14 sm:w-14" />
              </div>
              <span className="mt-1 text-[10.5px] font-semibold text-[#C7CEDD]">Q25 · Dark Violet</span>
            </div>
          </div>

          <p
            className="reveal-rise mx-auto mt-6 max-w-[580px] text-[14px] leading-relaxed text-[#D6D9E4] sm:text-[14.5px]"
            style={{ animationDelay: "0.25s" }}
          >
            You were so focused and serious about choosing your career path that you didn't even notice — our Focus Genie quietly
            changed from <span className="font-semibold text-[#9DB6F5]">dark blue at Question 1</span> to{" "}
            <span className="font-semibold text-[#C0A2F7]">dark violet by Question 25</span>. That level of attention is exactly what
            it takes to uncover your hidden talents and possibilities.
          </p>

          <p className="reveal-rise mx-auto mt-6 max-w-[560px] text-[14.5px] leading-relaxed text-[#D6D9E4]" style={{ animationDelay: "0.25s" }}>
            Keep going! Your curiosity today builds a brighter tomorrow.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onViewResults}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#D97A4E] to-[#B85A2B] px-7 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_30px_rgba(224,150,76,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(224,150,76,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D48A]"
            >
              View Detailed Results <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <p className="pb-6 text-center text-[11.5px] text-[#8E97A8]">Private &amp; saved only on your device · You can change your mind anytime.</p>
      </div>
    </div>
  );
}

export interface ExplorerItem {
  occupation: Occupation;
  reason: string;
  fit: number;
}

function fitLabel(fit: number): string {
  if (fit >= 75) return "Strong interest alignment";
  if (fit >= 55) return "Several interest echoes";
  if (fit >= 35) return "A gentle thread of interest";
  return "Worth a closer look";
}

function PathExplorer({
  items,
  stageNote,
  onRetake,
  compareHref,
}: {
  items: ExplorerItem[];
  stageNote: (o: Occupation) => string;
  onRetake: () => void;
  compareHref: string;
}) {
  const { toggleSave, isSaved } = useMarg();
  const [, navigate] = useLocation();
  const [expanded, setExpanded] = useState(false);
  const [preview, setPreview] = useState<Occupation | null>(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  const visible = expanded ? items : items.slice(0, 3);
  const remaining = Math.max(0, items.length - 3);

  const pick = (o: Occupation) => {
    toggleSave({
      key: `career-${o.serial}`,
      type: "career",
      id: o.serial,
      title: o.title,
      href: `/career/${o.serial}`,
      note: "Picked from your Path Explorer",
    });
    try {
      const raw = localStorage.getItem("marg.workspace.v1");
      const prev = raw ? JSON.parse(raw) : {};
      localStorage.setItem("marg.workspace.v1", JSON.stringify({ ...prev, career: o.serial, done: [] }));
    } catch {
      /* storage may be unavailable */
    }
    navigate("/workspace");
  };

  return (
    <section className="relative mt-16">
      <div className="pointer-events-none absolute -inset-x-8 -top-10 bottom-0 overflow-hidden">
        <svg aria-hidden className="absolute -left-24 bottom-0 h-[420px] w-[620px] text-[#C9A455] opacity-[0.10]" viewBox="0 0 620 420" fill="none">
          {[120, 170, 220, 270].map((r) => (
            <path key={r} d={`M0 ${420 - r} A ${r} ${r} 0 0 1 ${r} 420`} stroke="currentColor" strokeWidth="3" />
          ))}
        </svg>
        <svg aria-hidden className="absolute -right-24 top-24 h-[420px] w-[620px] text-[#C9A455] opacity-[0.08]" viewBox="0 0 620 420" fill="none">
          {[120, 170, 220, 270].map((r) => (
            <path key={r} d={`M${620 - r} 0 A ${r} ${r} 0 0 1 620 ${r}`} stroke="currentColor" strokeWidth="3" />
          ))}
        </svg>
      </div>

      <div className="relative">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E0B44C]">Possibilities, not pressure</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-[1.15] text-[#F5F2EB] sm:text-[2.6rem]">
          One starting point.
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#B9C4CE]">
          Based on your quiz answers, here are {items.length} career paths worth exploring. Pick one to explore first—it's a starting
          point, not a permanent decision.
        </p>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {visible.map(({ occupation: o, reason, fit }, i) => {
            const key = `career-${o.serial}`;
            const saved = isSaved(key);
            return (
              <article
                key={o.serial}
                className="flex h-full flex-col rounded-[22px] border border-[rgba(224,180,76,0.28)] bg-[rgba(18,27,40,0.86)] p-6 shadow-[0_18px_44px_rgba(0,0,0,0.35)] backdrop-blur-[12px] transition hover:border-[rgba(224,180,76,0.5)]"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(224,180,76,0.45)] bg-[rgba(224,180,76,0.06)]">
                    <Compass className="h-5 w-5 text-[#E0B44C]" />
                  </span>
                  {i === 0 ? (
                    <span className="rounded-[16px] border border-[rgba(224,180,76,0.45)] px-4 py-2 text-[11px] font-bold uppercase leading-tight tracking-[0.16em] text-[#E8C87E]">
                      A place to
                      <br />
                      start
                    </span>
                  ) : (
                    <span className="rounded-full border border-[rgba(255,255,255,0.12)] px-3 py-1.5 text-[11px] font-semibold text-[#94A3B8]">
                      #{i + 1} Match · {o.sectorName}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-[1.45rem] font-semibold leading-snug text-[#F5F2EB]">{o.title}</h3>
                <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-[#B9C4CE]">{o.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {o.skills.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[rgba(224,180,76,0.35)] bg-[rgba(255,255,255,0.04)] px-3.5 py-1.5 text-[13px] leading-snug text-[#E3E8EE]"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-[rgba(255,255,255,0.08)] pt-5">
                  <p className="text-[12px] font-semibold text-[#B9C4CE]">Interest fit · early hunch</p>
                  <p className="mt-1.5 text-[15px] font-semibold text-[#E8C87E]">{fitLabel(fit)}</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.10)]">
                    <div className="h-full rounded-full bg-[#D9B368]" style={{ width: `${fit}%` }} />
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-[#8F9AA8]">
                    Only a conversation starter, not a fixed label.
                  </p>
                </div>

                <div className="mt-5 rounded-2xl bg-[rgba(224,180,76,0.07)] px-4 py-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E0B44C]">Why this might fit</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#DCE2E9]">
                    {reason.charAt(0).toUpperCase() + reason.slice(1)}.
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#DCE2E9]">{stageNote(o)}</p>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    ["Time to start", "A tiny try-out this week; allow about 2–4 focused hours."],
                    ["Difficulty", o.eligibility],
                    ["Growth outlook", o.progression[0] ?? o.educationPathway],
                  ].map(([label, text]) => (
                    <div key={label}>
                      <p className="text-[14px] font-semibold text-[#E8C87E]">{label}</p>
                      <p className="mt-1 line-clamp-3 text-[14px] leading-relaxed text-[#B9C4CE]">{text}</p>
                    </div>
                  ))}
                  <p className="text-[13px] leading-relaxed text-[#8F9AA8]">
                    These are planning ideas, not guarantees or job-market measurements.
                  </p>
                </div>

                <div className="mt-auto space-y-3 pt-6">
                  <button
                    type="button"
                    onClick={() => setPreview(o)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[rgba(224,180,76,0.45)] px-4 py-3 text-[14px] font-semibold text-[#E8C87E] transition hover:bg-[rgba(224,180,76,0.10)]"
                  >
                    ▸ Explore details
                  </button>
                  <button
                    type="button"
                    onClick={() => pick(o)}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-[14px] font-bold transition hover:-translate-y-0.5 ${
                      i === 0
                        ? "bg-[#E8C87E] text-[#1A1408] shadow-[0_10px_26px_rgba(224,180,76,0.25)] hover:bg-[#F0D492]"
                        : "border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.04)] text-[#F5F2EB] hover:border-[rgba(224,180,76,0.5)]"
                    }`}
                  >
                    {saved ? "Saved · Pick this path" : "Pick this path"} <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[13.5px] text-[#B9C4CE]">✨ Your first choice isn't forever. It's just a way to begin.</p>
          <div className="flex flex-wrap items-center gap-3">
            {remaining > 0 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.04)] px-5 py-2.5 text-[13.5px] font-semibold text-[#F5F2EB] transition hover:border-[rgba(224,180,76,0.5)]"
              >
                {expanded ? "Show fewer paths" : `Show more paths (+${remaining} more)`} <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <Link href={compareHref} className="text-[13px] font-semibold text-[#B9C4CE] hover:text-[#E0B44C]">
              Compare top paths
            </Link>
            <button type="button" onClick={onRetake} className="text-[13px] font-semibold text-[#B9C4CE] hover:text-[#E0B44C]">
              Retake quiz
            </button>
          </div>
        </div>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(5,9,18,0.72)] p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setPreview(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${preview.title} details`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-t-[24px] border border-[rgba(224,180,76,0.28)] bg-[#101A28] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:rounded-[24px]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94A3B8]">{preview.sectorName}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]">{preview.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-full border border-[rgba(255,255,255,0.16)] px-3 py-1 text-[11px] font-semibold text-[#C6D0DA] hover:text-[#F5F2EB]"
              >
                Close
              </button>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#B9C4CE]">{preview.summary}</p>
            {[
              ["Day-to-day reality", preview.responsibilities.slice(0, 3)],
              ["Education route & exams", [...preview.educationRoute.slice(0, 3), ...preview.entranceExams.slice(0, 2)]],
              ["Entry pathway", preview.howToStart.slice(0, 3)],
            ].map(([label, list]) => (
              <div key={label as string} className="mt-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E0B44C]">{label as string}</p>
                <ul className="mt-1.5 space-y-1">
                  {(list as string[]).map((line) => (
                    <li key={line} className="flex gap-2 text-[12.5px] leading-relaxed text-[#C6D0DA]">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E0B44C]" /> {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => pick(preview)}
                className="rounded-full bg-gradient-to-b from-[#D97A4E] to-[#B85A2B] px-5 py-2.5 text-[12px] font-bold text-white"
              >
                Pick this path →
              </button>
              <Link
                href={`/career/${preview.serial}`}
                className="rounded-full border border-[rgba(224,180,76,0.4)] px-5 py-2.5 text-[12px] font-semibold text-[#E0B44C] hover:bg-[rgba(224,180,76,0.10)]"
              >
                Open full profile
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
