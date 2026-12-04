import { Link } from "wouter";
import { useState } from "react";
import { ExternalLink, Building2, Users, FileCheck2 } from "lucide-react";
import { OFFICIAL_PORTALS, JOB_PLATFORMS } from "@/data/jobs";
import { SourceBadge } from "@/components/Badges";

const GUIDES = [
  {
    icon: Building2,
    title: "For employers",
    body: "Publish vacancies only on your official careers page or a verified recruitment portal. Include the post, eligibility, location, application window and selection stages. Avoid charging candidates any fee.",
  },
  {
    icon: Users,
    title: "For candidates",
    body: "Keep a folder of scanned certificates, a current CV and a verified email/phone number. Apply only through the official link. Track each application with its notification number and deadline.",
  },
  {
    icon: FileCheck2,
    title: "Before you apply",
    body: "Read the full notification. Check age, qualification, category relaxation, physical standards, medical requirements and document formats. A single mismatch can disqualify an application.",
  },
];

export default function Employers() {
  return (
    <div className="container py-10">
      <p className="eyebrow">Employer and recruitment resources</p>
      <h1 className="mt-1 font-display text-4xl font-semibold">Apply well, hire fairly</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Practical guidance for employers and candidates, plus links to the official portals where vacancies and
        recruitment rules are published.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {GUIDES.map((g) => (
          <div key={g.title} className="rounded-xl border border-border bg-card p-5">
            <g.icon className="h-6 w-6 text-[#D97A4E]" />
            <h2 className="mt-3 font-display text-xl font-semibold">{g.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
          </div>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold">Official recruitment portals</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICIAL_PORTALS.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="atlas-card flex items-center justify-between gap-3 p-4">
              <span>
                <span className="block text-sm font-bold">{p.name}</span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">{p.category}</span>
                <span className="mt-1.5 block"><SourceBadge source={p.source} /></span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#D97A4E]" />
            </a>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold">Established job platforms</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {JOB_PLATFORMS.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="atlas-card flex items-center justify-between gap-3 p-4">
              <span>
                <span className="block text-sm font-bold">{p.name}</span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">{p.note}</span>
                <span className="mt-1.5 block"><SourceBadge source={p.source} /></span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#D97A4E]" />
            </a>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/jobs" className="rounded-full bg-[#D97A4E] px-5 py-2.5 text-sm font-bold text-[#172233]">All Jobs portal</Link>
        <Link href="/opportunities" className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold">Opportunities and schemes</Link>
      </div>

      <EmployerForm />
    </div>
  );
}

function EmployerForm() {
  const [org, setOrg] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!org.trim() || !message.trim()) return;
    try {
      const key = "marg.employers.v1";
      const prev = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
      localStorage.setItem(
        key,
        JSON.stringify([...prev, { org: org.trim(), contact: contact.trim(), email: email.trim(), website: website.trim(), message: message.trim(), at: new Date().toISOString() }]),
      );
    } catch {
      /* storage unavailable */
    }
    setSent(true);
  };

  return (
    <section className="mt-10 rounded-2xl border border-border bg-card p-5 sm:p-6" aria-labelledby="employer-form-heading">
      <p className="eyebrow">Work with Career OS</p>
      <h2 id="employer-form-heading" className="mt-1 font-display text-2xl font-semibold">
        Submit your organisation or a correction
      </h2>
      <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
        Employers, recruiters and training institutes can share verified vacancies, apprenticeships or corrections. Career OS
        only lists official, merit-based routes — never paid placements or guaranteed-selection offers.
      </p>

      {sent ? (
        <p className="mt-4 rounded-lg border border-[#5c6b4a]/30 bg-[#5c6b4a]/8 p-4 text-sm text-[#41502f]">
          Thank you. Your submission is saved on this device. Career OS has no submission server connected yet, so it is not
          delivered automatically — keep this page's details for follow-up.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Organisation
            <input required value={org} onChange={(e) => setOrg(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60" placeholder="Company, institute or department" />
          </label>
          <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Contact person
            <input value={contact} onChange={(e) => setContact(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60" placeholder="Name and role" />
          </label>
          <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Work email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60" placeholder="name@organisation.in" />
          </label>
          <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Official website
            <input type="url" value={website} onChange={(e) => setWebsite(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60" placeholder="https://" />
          </label>
          <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground sm:col-span-2">
            What would you like listed?
            <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary/60" placeholder="Post, eligibility, location, application window and official link." />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-full bg-[#D97A4E] px-5 py-2.5 text-sm font-bold text-[#172233]">
              Submit for review
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
