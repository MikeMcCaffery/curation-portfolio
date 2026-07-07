# curation-portfolio

Portfolio site + Curation Operations Console prototype. One Astro site: markdown design write-ups with the interactive console (React island) embedded inside the case study that explains it. Mock data only — the operate-for-real track lives elsewhere.

Docs: [PLANNING.md](PLANNING.md) (architecture), [BUILD-SPEC.md](BUILD-SPEC.md) (console spec), [CHECKLIST.md](CHECKLIST.md) (Phase 1 sequence).

## Stack

Astro 7 + TypeScript strict · React islands · Tailwind 4 (+ typography) · MDX · Vercel adapter. UI primitives are hand-rolled (see PLANNING's shadcn note).

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # production build (.vercel/output)
npx astro check    # type-check
```

## Where things live

- `src/data/console.ts` — seeded fixtures + the data contract
- `src/components/console/` — the `<ConsoleReview />` island
- `src/content/writing/` — write-ups (MDX embeds the island in place; `draft: true` keeps a piece unpublished)
- `src/pages/writing/[...slug].astro` — renders the collection

## Deploy

Push to GitHub, import the repo in Vercel (framework preset: Astro — auto-detected). Custom domain added later in the Vercel dashboard.
