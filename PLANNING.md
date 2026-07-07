# PLANNING.md

*Repo-level plan for the portfolio site and the Curation Operations Console. Strategy and sequencing live in `rollout-plan.md`; this doc is the technical map — architecture, structure, and conventions.*

## What this repo is

One Astro site, deployed on Vercel behind a custom domain. It holds the design write-ups (markdown) and the interactive console prototype (React), which is embedded directly inside the case study that explains it. One repo, one deploy, one domain.

Mock data only. This is the **credibility track** — prototype, writing, portfolio. The operate-for-real track (wiring the console to the real Python harness, running actual cycles) is a separate, later effort and does not belong in this repo. Keeping it out is what guarantees the hard blockers can never stall the part that matters.

## Why Astro

It's content-first and markdown-native, so the write-ups are just files it renders. It ships zero JavaScript by default and lets you opt specific components into interactivity ("islands"), which is exactly the shape here: static essays with one live console dropped into a page. It builds to fast static output and deploys to Vercel with an official adapter. You already know React, which is 90% of the learning curve.

## Astro in five concepts (the only ones you need)

- **Pages = files.** Anything in `src/pages/` becomes a route. `index.astro` → `/`, `writing/the-gate.astro` → `/writing/the-gate`.
- **`.astro` files** are HTML with an optional script "fence" at the top (between `---` lines) for imports and data. They render to static HTML and ship no JS unless you add an island.
- **Islands** are interactive framework components (your React console) embedded in an Astro page with a directive: `<ConsoleReview client:visible />`. `client:load` hydrates immediately; `client:visible` waits until it scrolls into view (use this for the console).
- **Content collections** are typed markdown. Put write-ups in `src/content/writing/`, define a small schema, and query them to render. This is how the essays become pages.
- **Static by default; Vercel adapter for deploy.** `npx astro add vercel` wires it up; pushing to the connected repo deploys.

That's the whole surface. If an island ever fights you, the fallback is to build the console as a standalone Vite app and embed it via `<iframe>` — but try the island first; it's cleaner and keeps everything in one deploy.

## Stack (locked)

- Host: **Vercel** (+ custom domain, added later in the Vercel dashboard)
- Framework: **Astro** + **TypeScript**
- Interactivity: **React** islands (`@astrojs/react`)
- Styling: **Tailwind** (`astro add tailwind`)
- UI primitives: **shadcn/ui**, *optional* — see note below
- Data: seeded JSON/TS, no backend

### Note on shadcn/ui in Astro

shadcn's CLI targets Next/Vite, so wiring it into Astro takes a little config (path alias in `tsconfig.json`, a `components.json`). The console needs only a few primitives — a table, badges, buttons, maybe a dialog. If shadcn setup eats more than ~30 minutes, don't yak-shave it: hand-roll those four primitives in plain Tailwind. For a prototype the difference is invisible, and getting blocked on tooling is the real enemy.

## Repo structure

```
/
├─ src/
│  ├─ pages/                 # routes (index.astro, writing/*.astro)
│  ├─ content/
│  │  └─ writing/            # markdown write-ups (content collection)
│  ├─ components/
│  │  ├─ console/            # the React console island (see BUILD-SPEC.md)
│  │  └─ ui/                 # shadcn primitives (or hand-rolled)
│  ├─ layouts/               # shared page shells
│  └─ data/
│     └─ console.ts          # seeded fixtures + types
├─ public/                   # static assets, favicon
├─ astro.config.mjs
├─ tsconfig.json
├─ PLANNING.md
├─ CHECKLIST.md
├─ rollout-plan.md
└─ package.json
```

## How the console meets the portfolio

The write-up "The gate is the design" becomes a page. The `<ConsoleReview>` island is embedded inside that page, right where the essay discusses exception-first review — so the reader reads the argument and then operates the artifact that embodies it, without leaving. That embed is the differentiated move; a screenshot is not.

## Conventions

- One write-up per real design decision: the tension, the choice, the tradeoff. Visuals are evidence inside the argument, not the deliverable.
- No fabricated personas, journey maps, or invented metrics. The reasoning is the artifact.
- The console stays mock-only in this repo. Real integration forks elsewhere.

## Phase 1 target

Console review screen (per `BUILD-SPEC.md`) built and deployed on Vercel, embedded in the write-up-one page; the open layout question answered in the making; write-up two drafted from that decision; write-up one published. Everything else waits.
