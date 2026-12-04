import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Compass, RotateCcw, Sparkles, Bookmark, BookmarkCheck, Check } from "lucide-react";
import { QUIZ_QUESTIONS, computeQuizResult, DIMENSIONS, type QuizResult } from "@/data/quiz";
import { useMarg } from "@/contexts/MargContext";
import { CoverageBadge } from "@/components/Badges";

export default function Quiz() {
  const { quizResult, setQuizResult, toggleSave, isSaved } = useMarg();
  const [phase, setPhase] = useState<"intro" | "quiz" | "result">(quizResult ? "result" : "intro");
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(QUIZ_QUESTIONS.length).fill(null));
  const [current, setCurrent] = useState(0);

  const answeredCount = answers.filter((a) => a !== null).length;
  const q = QUIZ_QUESTIONS[current];
  const selected = answers[current];

  const preview = useMemo(() => (phase === "result" ? quizResult : null), [phase, quizResult]);

  function start() {
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setCurrent(0);
    setPhase("quiz");
  }

  function choose(index: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = index;
      return next;
    });
  }

  function next() {
    if (current < QUIZ_QUESTIONS.length - 1) setCurrent((c) => c + 1);
    else finish();
  }

  function finish() {
    const result = computeQuizResult(answers.map((a) => a ?? 0));
    setQuizResult(result);
    setPhase("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (phase === "intro") {
    return (
      <div className="container py-12">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-center">Career OS Compass</p>
          <h1 className="mt-2 text-center font-display text-4xl font-semibold sm:text-5xl">
            Confused? Start with 25 questions.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            There are no right or wrong answers. Choose what feels closest to you today. The quiz looks at interests,
            strengths, work style, subjects and preferences like people versus things, indoor versus outdoor, and
            government versus private versus your own business.
          </p>

          <div className="paper-panel mt-8 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["25", "questions", "about interests, strengths and work style"],
                ["~6", "minutes", "no sign-up needed to try it"],
                ["3", "suggestions", "with reasons and links to full paths"],
              ].map(([n, label, body]) => (
                <div key={label} className="rounded-xl border border-border bg-card p-4 text-center">
                  <p className="font-display text-3xl font-semibold text-[#D97A4E]">{n}</p>
                  <p className="text-sm font-bold">{label}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
            <button
              onClick={start}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D97A4E] px-6 py-3.5 text-sm font-bold text-[#172233] transition hover:bg-[#8f3a16]"
            >
              <Sparkles className="h-4 w-4" /> Begin the quiz
            </button>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Suggestions come only from your answers. They do not guarantee admission, selection or income.
            </p>
          </div>

          {quizResult && (
            <div className="mt-6 text-center">
              <button onClick={() => setPhase("result")} className="link-underline text-sm font-bold text-primary">
                View my last result
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === "quiz") {
    const progress = Math.round(((current + (selected !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>
              Question {current + 1} of {QUIZ_QUESTIONS.length}
            </span>
            <span>{answeredCount} answered</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-[#D97A4E] transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="atlas-card mt-6 p-6 sm:p-8">
            <p className="eyebrow">Career OS Compass</p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">{q.question}</h2>
            <div className="mt-5 space-y-2.5">
              {q.options.map((opt, i) => {
                const active = selected === i;
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                      active
                        ? "border-[#D97A4E] bg-[#D97A4E]/8 text-[#7a3517]"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                        active ? "border-[#D97A4E] bg-[#D97A4E] text-[#172233]" : "border-border text-muted-foreground"
                      }`}
                    >
                      {active ? <Check className="h-3.5 w-3.5" /> : String.fromCharCode(65 + i)}
                    </span>
                    <span className="font-medium">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                disabled={current === 0}
                className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-xs font-bold disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
              <button
                onClick={next}
                disabled={selected === null}
                className="inline-flex items-center gap-1 rounded-full bg-[#D97A4E] px-5 py-2.5 text-xs font-bold text-[#172233] disabled:opacity-40"
              >
                {current === QUIZ_QUESTIONS.length - 1 ? "See my results" : "Next"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {QUIZ_QUESTIONS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to question ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full ${
                  i === current ? "bg-[#D97A4E]" : answers[i] !== null ? "bg-[#5c6b4a]" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <ResultView result={preview} onRetake={start} onIntro={() => setPhase("intro")} toggleSave={toggleSave} isSaved={isSaved} />;
}

function ResultView({
  result,
  onRetake,
  onIntro,
  toggleSave,
  isSaved,
}: {
  result: QuizResult | null;
  onRetake: () => void;
  onIntro: () => void;
  toggleSave: ReturnType<typeof useMarg>["toggleSave"];
  isSaved: ReturnType<typeof useMarg>["isSaved"];
}) {
  if (!result || result.items.length === 0) {
    return (
      <div className="container py-16 text-center">
        <p className="text-sm text-muted-foreground">No result yet.</p>
        <button onClick={onIntro} className="mt-4 rounded-full bg-[#D97A4E] px-5 py-2.5 text-sm font-bold text-[#172233]">
          Take the quiz
        </button>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow text-center">Your Career OS Compass result</p>
        <h1 className="mt-2 text-center font-display text-4xl font-semibold">Three directions worth exploring</h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          Based on your answers, these sectors and careers match your interests. They are starting points for
          exploration — not predictions, rankings or guarantees.
        </p>

        {result.topDims.length > 0 && (
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {result.topDims.map((d) => (
              <span key={d} className="rounded-full border border-[#5c6b4a]/30 bg-[#5c6b4a]/10 px-3 py-1.5 text-xs font-semibold text-[#3f4d32]">
                {DIMENSIONS[d] ?? d}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 space-y-4">
          {result.items.map((item, i) => {
            const key = `career:${item.occupation.serial}`;
            const saved = isSaved(key);
            return (
              <div key={item.occupation.serial} className="atlas-card p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D97A4E] font-display text-xl font-semibold text-[#172233]">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="serial-badge">{item.occupation.serial}</span>
                      <span className="text-xs font-semibold text-muted-foreground">{item.sectorName}</span>
                      <CoverageBadge coverage={item.occupation.coverage} />
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-semibold">{item.occupation.title}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.reason}</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-[#c99a3f]" style={{ width: `${Math.max(25, item.percent)}%` }} />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link href={`/career/${item.occupation.serial}`} className="rounded-full bg-[#D97A4E] px-4 py-2 text-xs font-bold text-[#172233]">
                        Open the full path
                      </Link>
                      <button
                        onClick={() =>
                          toggleSave({
                            key,
                            type: "career",
                            id: item.occupation.serial,
                            title: item.occupation.title,
                            href: `/career/${item.occupation.serial}`,
                          })
                        }
                        className={`inline-flex items-center gap-1 rounded-full border px-4 py-2 text-xs font-bold ${
                          saved ? "border-[#5c6b4a] bg-[#5c6b4a] text-[#172233]" : "border-border bg-card"
                        }`}
                      >
                        {saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                        {saved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button onClick={onRetake} className="inline-flex items-center gap-2 rounded-full bg-[#5c6b4a] px-5 py-2.5 text-sm font-bold text-[#172233]">
            <RotateCcw className="h-4 w-4" /> Retake the quiz
          </button>
          <Link href="/explore" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold">
            <Compass className="h-4 w-4" /> Explore all careers
          </Link>
        </div>

        <p className="mx-auto mt-6 max-w-2xl rounded-xl border border-dashed border-border bg-secondary/40 p-4 text-center text-[11px] leading-relaxed text-muted-foreground">
          Career OS recommendations are based only on the answers you gave. They do not guarantee admission, selection,
          income or job outcomes, and they do not replace advice from teachers, counsellors or official sources.
        </p>
      </div>
    </div>
  );
}
