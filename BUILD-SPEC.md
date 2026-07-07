# Build spec — console review screen (Phase 1)

*One screen, built as a React island with seeded data and no backend. The goal is to prove the interaction states that carry the design argument — and to answer, in the making, the open layout question from write-up one.*

## Scope

Build the **playlist-review** screen of the Curation Operations Console: the state where four agents have run and a human gate blocks anything from going live. Mock data only. No audio playback, no real agent runs, no backend, no auth, no multi-playlist queue. Those are the operate-for-real track and stay out.

## Component tree

```
<ConsoleReview>                     // the island root; owns local state
├─ <ConsoleHeader>                  // brand · cycle number · status pill
├─ <PipelineStrip>                  // six agent chips with statuses
│  └─ <AgentChip> ×6
├─ <ReviewGateBanner>               // "human review required…"
├─ <div class="grid">
│  ├─ <PlaylistCandidate>           // main column
│  │  ├─ <PlaylistHeader>           // title · track count · duration · energy arc
│  │  ├─ <TrackList>
│  │  │  └─ <TrackRow> ×N           // has a `flagged` variant
│  │  └─ <ShowMoreTracks>
│  └─ <VibePanel>                   // side column
│     ├─ <GuardrailMeter> ×3        // tempo · warmth · mood
│     ├─ <TasteRules>
│     └─ <ArtistGoodwill>
└─ <GateActions>                    // approve · request re-curation · reject
```

## Seeded data shape

Put these types in `src/data/console.ts` and export one or two seeded `Playlist` objects plus the agent pipeline. This is the contract the whole screen renders against.

```ts
type VibeStatus = 'pass' | 'warn' | 'fail';

interface TrackFlag {
  kind: 'tempo' | 'attribution' | 'centroid' | 'valence';
  message: string;        // human-readable reason, e.g. "tempo out of range"
  value?: string;         // e.g. "88 BPM"
}

interface Track {
  id: string;
  index: number;
  title: string;
  artist: string;
  bpm: number;
  warmth: VibeStatus;     // spectral-centroid pass/warn/fail
  mood: VibeStatus;       // valence pass/warn/fail
  flags: TrackFlag[];     // empty array = clean row
}

interface Guardrail {
  id: 'tempo' | 'warmth' | 'mood';
  label: string;          // "Tempo 70–85 BPM"
  passCount: number;
  total: number;
  status: VibeStatus;
}

interface Playlist {
  id: string;
  title: string;          // "Rain on Minetta"
  cycle: number;          // 7
  trackCount: number;
  durationMin: number;
  status: 'awaiting-review' | 'staged' | 'published';
  tracks: Track[];
  guardrails: Guardrail[];
  tasteRules: string[];   // ["Centroid ceiling 2.8 kHz", …]
  attribution: { ready: number; total: number };
}

interface AgentStage {
  id: 'discovery' | 'curation' | 'content' | 'asset' | 'publishing' | 'analytics';
  label: string;
  status: 'done' | 'gated' | 'pending';
}
```

Seed three fixtures: the flagged set (`Rain on Minetta`, one track at 88 BPM, one owing a credit), a **clean** set (all pass, zero flags), and an **empty** cycle (`status`/null to drive the empty state). The flags travel *with the track* — that's what lets a row render its own reason without a lookup.

## Interaction states to prove

A prototype earns its keep by showing states, not one static view. Build these four; the first two are the argument.

1. **Awaiting review, with exceptions (the hero state).** Populated list, most rows quiet, the flagged ones marked *in place* with their reason and the breaching value visible. This is where exception-first review becomes legible — prove that the eye lands on the two exceptions and nowhere else.
2. **Approve → staged (the two-click reversibility).** Clicking "approve" transitions local state: the pipeline strip's Publishing chip moves from gated to staged, the gate banner changes to "staged as private," and a *second, separate* gate appears — "Publish" — as its own deliberate click. This proves reversibility-as-a-material, the signature decision. Don't collapse it into one click.
3. **Clean cycle (the control case).** A set with zero flags. Tests the exception-first idea against a no-exception run: does the screen read as calm, and does "approve" still feel earned when there's nothing to fix? If the clean state feels empty or pointless, the design of the gate needs rethinking — which is a finding worth writing up.
4. **Empty state.** No cycle staged yet ("Next cycle runs Monday"). Cheap to add, and it signals a complete piece of product thinking rather than a single happy-path mock.

Re-curation (sending a flagged track back) is optional for Phase 1 — nice for showing the loop, not required to prove the argument.

## Behavior

All state is local React (`useState`/`useReducer`) — no fetches. Approve mutates the in-memory playlist status and reveals the publish gate. Flags are read straight off the seeded data. Keep it deterministic and resettable so it demos cleanly.

## The decision this build exists to answer

Write-up one leaves one question open on purpose: do the **Content (title) and Asset (thumbnail) approvals** belong on this same screen, or as their own steps? Don't answer it in the abstract — build it one way, feel the rubber-stamp risk of bundling versus the friction of separate steps, and let the prototype settle it. Capture the reasoning as you go; that reasoning *is* write-up two.

## Definition of done

The screen renders states 1–4, is deployed to Vercel, the console is embedded in the write-up-one page as a live island, and the layout question has an answer with a paragraph of reasoning behind it. Ship the write-up when the decision is made, not when the pixels are perfect.
