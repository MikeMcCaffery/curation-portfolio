# CHECKLIST.md — Phase 1

*Sequenced from empty folder to deployed. Work top to bottom; each block depends on the one above. Detail for the console block lives in `BUILD-SPEC.md`.*

## 1. Scaffold and deploy a hello-world first

Prove the pipeline before writing any real code.

- [x] Create the Git repo (local) — ⏳ GitHub remote still to add.
- [x] `npm create astro@latest` — choose a minimal/empty template, TypeScript **strict**.
- [x] `npx astro add react` — adds the React island integration.
- [x] `npx astro add tailwind` — follow the prompts.
- [x] `npx astro add vercel` — adds the deploy adapter.
- [x] `npm run dev`, confirm the starter page renders locally.
- [ ] ⏳ Push to GitHub; import the repo in Vercel; confirm a live hello-world URL.

Stop here until the deploy is green. Everything else is easier once the loop works.

## 2. Seeded data

- [x] Create `src/data/console.ts` with the types from `BUILD-SPEC.md`.
- [x] Seed the `Rain on Minetta` fixture (one 88 BPM flag, one attribution-required).
- [x] Seed a **clean** fixture (all pass, zero flags).
- [x] Seed an **empty** cycle fixture (drives the empty state).

## 3. UI primitives

- [x] Decided: hand-rolled in Tailwind (Button, Badge) — shadcn skipped per PLANNING note, or hand-roll in Tailwind (see PLANNING note — don't yak-shave).
- [x] Have ready: a table/row, a badge/pill, a button, and (optional) a dialog.

## 4. Build the console island

Follow the component tree in `BUILD-SPEC.md`. Build inside `src/components/console/`.

- [x] `ConsoleHeader` — brand, cycle number, status pill.
- [x] `PipelineStrip` + `AgentChip` ×6 — done / gated / pending states.
- [x] `ReviewGateBanner`.
- [x] `PlaylistHeader` — title, count, duration, energy-arc sparkline.
- [x] `TrackRow` — clean variant.
- [x] `TrackRow` — flagged variant (reason + breaching value inline, row marked).
- [x] `TrackList` + `ShowMoreTracks`.
- [x] `GuardrailMeter` ×3 — tempo, warmth, mood.
- [x] `TasteRules` + `ArtistGoodwill`.
- [x] `GateActions` — approve, request re-curation, reject.

## 5. Wire the states

- [x] Local state holds the active playlist + review status.
- [x] **State 1** — awaiting review with exceptions renders correctly (the hero state).
- [x] **State 2** — approve → staged: pipeline updates, banner changes, second "Publish" gate appears as its own click.
- [x] **State 3** — clean cycle renders calm; sanity-check that "approve" still feels earned.
- [x] **State 4** — empty state ("next cycle runs Monday").
- [x] Add a reset so it demos repeatably.

## 6. Answer the layout question

- [x] Build the Content/Asset approvals one way (on-screen *or* separate steps).
- [x] Feel the tradeoff; decided: one surface, separate signatures.
- [x] Write down the reasoning (drafted as `one-screen-separate-signatures.md`, draft: true) — this becomes write-up two.

## 7. Integrate into the portfolio

- [x] Create a layout in `src/layouts/`.
- [x] Set up the `writing` content collection + schema in `src/content/`.
- [x] Drop write-up one's markdown (as MDX, so the island embeds in place) in `src/content/writing/`.
- [x] Create the write-up page and render the markdown.
- [x] Embed `<ConsoleReview client:visible />` inside that page at the exception-first section.

## 8. Ship

- [ ] Push; confirm the Vercel production deploy renders the essay + live console.
- [ ] Publish write-up one publicly (voiced, in your own words first).
- [x] Draft write-up two from the layout decision.
- [ ] (Later) add the custom domain in the Vercel dashboard.

## Out of scope for Phase 1

Real audio, real agent runs, backend, auth, multi-playlist queue, Spotify/YouTube integration. All operate-for-real track.
