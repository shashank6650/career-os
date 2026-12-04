import { useState, type FormEvent } from "react";
import { MessageSquareWarning, X } from "lucide-react";

export function SuggestUpdate({ context, label = "Suggest an update" }: { context: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState("Incorrect information");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    try {
      const key = "marg.feedback.v1";
      const prev = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
      localStorage.setItem(
        key,
        JSON.stringify([
          ...prev,
          { context, kind, message: message.trim(), email: email.trim(), at: new Date().toISOString() },
        ]),
      );
    } catch {
      /* storage unavailable */
    }
    setSent(true);
    setMessage("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setSent(false);
        }}
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-[11px] font-bold text-muted-foreground transition hover:border-[#D97A4E]/40 hover:text-[#D97A4E]"
      >
        <MessageSquareWarning className="h-3.5 w-3.5" /> {label}
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4" role="dialog" aria-modal="true" aria-label="Suggest an update">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow">Help improve the map</p>
                <h2 className="mt-1 font-display text-xl font-semibold">Suggest an update</h2>
                <p className="mt-1 text-[11px] text-muted-foreground">{context}</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1 text-muted-foreground hover:bg-secondary">
                <X className="h-4 w-4" />
              </button>
            </div>

            {sent ? (
              <div className="mt-5">
                <p className="rounded-lg border border-[#5c6b4a]/30 bg-[#5c6b4a]/8 p-3 text-sm text-[#41502f]">
                  Thank you. Your note is saved on this device. Career OS has no submission server connected yet, so it is not
                  sent automatically — this form records the report locally for now.
                </p>
                <button onClick={() => setOpen(false)} className="mt-4 w-full rounded-full bg-[#D97A4E] py-2.5 text-sm font-bold text-[#172233]">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-4 space-y-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Type
                  <select value={kind} onChange={(e) => setKind(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60">
                    <option>Incorrect information</option>
                    <option>Broken link</option>
                    <option>Missing career</option>
                    <option>Outdated eligibility</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  What should change?
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    required
                    placeholder="Describe the issue and, if possible, the official source that corrects it."
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60"
                  />
                </label>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Email (optional)
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="For a reply, if you want one"
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60"
                  />
                </label>
                <button type="submit" disabled={!message.trim()} className="w-full rounded-full bg-[#D97A4E] py-2.5 text-sm font-bold text-[#172233] disabled:opacity-50">
                  Submit suggestion
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
