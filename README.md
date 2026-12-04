# Career OS — Every Profession, One Map

Career OS is a career-discovery platform built for Indian students, graduates and career switchers.
It answers one question — *"Not sure what to become? Start here."* — with a browsable map of
real occupations rather than generic advice.

## What's inside

- **Career catalogue** — 547 occupations across 27 sectors, each with a serial number, summary,
  eligibility, education route, entrance exams, core skills, progression path and official source
  links (government notifications, employer portals, verified training providers).
- **Sector map & search** — a radial map of every sector, full-text search with aliases
  ("Railway JE", "prompt maker", "loco pilot") and filters by sector, skill level and pathway.
- **Career OS Compass (`/discover`)** — a 25-question, stage-aware assessment (Class 10 stream choice,
  Class 12 degree and entrance-exam planning, college/graduate job matching) with a Focus Genie
  companion, a congratulations reveal screen and a personalised results dashboard.
- **Path Explorer** — three to eight matched starting paths, each with a detail drawer and a
  "Pick this path" action that saves the career to the workspace.
- **Career Workspace (`/workspace`)** — a full career-planning shell with a nine-step roadmap,
  tasks, career profile, Learn & Upskill modules, practice projects, a searchable career library,
  opportunity links, a job tracker, professional-identity checklist, career simulator, focus
  genie, future-self view and reminders. All state is stored locally in the browser.
- **Supporting pages** — all jobs, government recruitment pathways, business explorer, roadmaps,
  side-by-side career comparison, my plan, and employer resources.

## Tech stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4 with a custom midnight-navy / gold / terracotta theme
- wouter for routing, lucide-react for icons
- Express + tRPC + Drizzle scaffolding in `server/` for optional server features

## Local development

Requirements: Node.js 20+ and npm (or pnpm).

```bash
npm install        # install dependencies
npm run dev        # start the full development server (http://localhost:3000)
```

For the static, client-only build (the deployed site):

```bash
npm run dev:static     # Vite dev server on port 3000
npm run build:static   # production build into dist/public
```

Useful checks:

```bash
npm run check      # TypeScript type check
npm test           # unit tests
```

With pnpm, replace `npm run` with `pnpm` (e.g. `pnpm dev:static`).

## Project structure

```
client/src/pages       Landing, Home (sectors), Explore, Career, Jobs, Government,
                       Businesses, Compare, MyPlan, Roadmaps, Discover, Workspace
client/src/components  Layout (header/footer), Cards, Badges, WorldMap, CompassMark
client/src/data        Occupation catalogue, sectors, quiz, stage guidance, businesses
client/src/contexts    Saved-plan state (localStorage: marg.saved.v2)
server/                Optional Express/tRPC/Drizzle backend scaffolding
```

## Problem statement alignment

| Hackathon requirement | Where it lives in Career OS |
| --- | --- |
| Help students who are unsure what to study or become | `/discover` 25-question stage-aware Compass quiz, `/` hero and `/home` sector map |
| Cover every stage — Class 10, Class 12, college, graduates | Separate question sets, stream guidance (`STREAM_GUIDE`), degree + entrance-exam guidance (`DEGREE_GUIDE`) and job matching for graduates |
| Real, verifiable career information (no invented data) | 547 occupations with serial numbers, eligibility, education routes, exams, skills, progression and official source links; source-quality labels on every external link |
| Turn a result into an actual plan | Path Explorer → "Pick this path" saves the career and opens `/workspace` with a 9-step roadmap |
| Keep students engaged after the quiz | Career Workspace: tasks, Learn & Upskill, projects, job tracker, professional identity, simulator, future-self view and reminders, all persisted locally |
| Trustworthy, inclusive, accessible UI | Dark midnight-navy/gold theme, keyboard-navigable nav with skip link, focus-visible outlines, ARIA progress/live regions, reduced-motion support, AA-level contrast |

## Testing and quality

```bash
npm test           # 25 unit tests: catalogue integrity, stage mapping, quiz, recommendations
npm run check      # TypeScript, zero errors
```

The suite covers catalogue uniqueness and field completeness, sector coverage, alias search,
stage-to-group mapping, the 25-question generation for every stage, deterministic scoring and
recommendation output, and the stream/degree guidance tables.

## Security

- Static build with no server-side secrets; `.env*` files are git-ignored and never shipped.
- `client/public/_headers` applies a strict Content-Security-Policy, `X-Content-Type-Options`,
  `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS and COOP.
- Every external link uses `rel="noopener noreferrer"`; no `dangerouslySetInnerHTML` in app code.
- User answers and plans stay in the browser's localStorage — nothing is transmitted.

## Data honesty

Every occupation carries its own serial number and a source-quality label. Career OS does not invent
vacancies or guarantee admission, selection or income; eligibility, fees and dates must always be
verified on the linked official source.
