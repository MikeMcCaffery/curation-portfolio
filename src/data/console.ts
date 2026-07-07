// Seeded fixtures + types for the Curation Operations Console (Phase 1).
// This is the contract the whole review screen renders against. Mock data only.

export type VibeStatus = 'pass' | 'warn' | 'fail';

export interface TrackFlag {
  kind: 'tempo' | 'attribution' | 'centroid' | 'valence';
  message: string; // human-readable reason, e.g. "tempo out of range"
  value?: string; // e.g. "88 BPM"
}

export interface Track {
  id: string;
  index: number;
  title: string;
  artist: string;
  bpm: number;
  warmth: VibeStatus; // spectral-centroid pass/warn/fail
  mood: VibeStatus; // valence pass/warn/fail
  flags: TrackFlag[]; // empty array = clean row
}

export interface Guardrail {
  id: 'tempo' | 'warmth' | 'mood';
  label: string; // "Tempo 70–85 BPM"
  passCount: number;
  total: number;
  status: VibeStatus;
}

export interface Playlist {
  id: string;
  title: string; // "Rain on Minetta"
  cycle: number; // 7
  trackCount: number;
  durationMin: number;
  status: 'awaiting-review' | 'staged' | 'published';
  tracks: Track[];
  guardrails: Guardrail[];
  tasteRules: string[]; // ["Centroid ceiling 2.8 kHz", …]
  attribution: { ready: number; total: number };
}

export interface AgentStage {
  id: 'discovery' | 'curation' | 'content' | 'asset' | 'publishing' | 'analytics';
  label: string;
  status: 'done' | 'gated' | 'pending';
}

// Content (title) and Asset (thumbnail) proposals reviewed at the same gate.
// See BUILD-SPEC "The decision this build exists to answer".
export interface CycleProposals {
  title: { proposed: string; rationale: string };
  thumbnail: { description: string; palette: string[] };
}

// ---------------------------------------------------------------------------
// Pipelines

export const pipelineAwaitingReview: AgentStage[] = [
  { id: 'discovery', label: 'Discovery', status: 'done' },
  { id: 'curation', label: 'Curation', status: 'done' },
  { id: 'content', label: 'Content', status: 'done' },
  { id: 'asset', label: 'Asset', status: 'done' },
  { id: 'publishing', label: 'Publishing', status: 'gated' },
  { id: 'analytics', label: 'Analytics', status: 'pending' },
];

export const pipelineIdle: AgentStage[] = pipelineAwaitingReview.map((s) => ({
  ...s,
  status: 'pending',
}));

// ---------------------------------------------------------------------------
// Fixture 1 — the flagged set (the hero state). One track breaches the tempo
// ceiling at 88 BPM; one owes a Creative Commons credit. Flags travel with
// the track so a row renders its own reason without a lookup.

export const rainOnMinetta: Playlist = {
  id: 'cycle-07',
  title: 'Rain on Minetta',
  cycle: 7,
  trackCount: 12,
  durationMin: 47,
  status: 'awaiting-review',
  tracks: [
    { id: 't01', index: 1, title: 'Corner Booth', artist: 'Idle Hands Trio', bpm: 74, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 't02', index: 2, title: 'Wet Neon', artist: 'Sofia Marlowe', bpm: 78, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 't03', index: 3, title: 'Last Train Home', artist: 'K. Osei', bpm: 71, warmth: 'pass', mood: 'pass', flags: [] },
    {
      id: 't04',
      index: 4,
      title: 'Umbrella Arithmetic',
      artist: 'Peregrine Falls',
      bpm: 88,
      warmth: 'pass',
      mood: 'pass',
      flags: [{ kind: 'tempo', message: 'Tempo out of range (70–85 BPM)', value: '88 BPM' }],
    },
    { id: 't05', index: 5, title: 'Minetta Lane', artist: 'The Quiet Hours', bpm: 76, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 't06', index: 6, title: 'Fern in the Window', artist: 'Ada Voss', bpm: 80, warmth: 'pass', mood: 'pass', flags: [] },
    {
      id: 't07',
      index: 7,
      title: 'Slow Glass',
      artist: 'Meridian Loops',
      bpm: 73,
      warmth: 'pass',
      mood: 'pass',
      flags: [{ kind: 'attribution', message: 'Creative Commons credit not yet drafted', value: 'CC BY 4.0' }],
    },
    { id: 't08', index: 8, title: 'Awning Rhythm', artist: 'Bo Lindgren', bpm: 82, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 't09', index: 9, title: 'Two AM Ledger', artist: 'Idle Hands Trio', bpm: 70, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 't10', index: 10, title: 'Steam on the Pane', artist: 'Nia Calloway', bpm: 77, warmth: 'warn', mood: 'pass', flags: [] },
    { id: 't11', index: 11, title: 'Downstairs Weather', artist: 'The Quiet Hours', bpm: 79, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 't12', index: 12, title: 'Closing Time Minor', artist: 'K. Osei', bpm: 72, warmth: 'pass', mood: 'pass', flags: [] },
  ],
  guardrails: [
    { id: 'tempo', label: 'Tempo 70–85 BPM', passCount: 11, total: 12, status: 'fail' },
    { id: 'warmth', label: 'Centroid ≤ 2.8 kHz', passCount: 12, total: 12, status: 'pass' },
    { id: 'mood', label: 'Valence ≤ 0.35', passCount: 12, total: 12, status: 'pass' },
  ],
  tasteRules: [
    'Centroid ceiling 2.8 kHz — nothing bright or harsh',
    'Tempo held to 70–85 BPM, late-night range',
    'Valence ≤ 0.35 — keep the melancholic register',
    'No vocals above ambient level',
    'Max two tracks per artist per cycle',
  ],
  attribution: { ready: 11, total: 12 },
};

export const rainOnMinettaProposals: CycleProposals = {
  title: {
    proposed: 'Rain on Minetta — late night lofi for closing hours',
    rationale: 'Named for the sequence anchor (track 5). "Closing hours" tested warmer than "study beats".',
  },
  thumbnail: {
    description: 'Wet street at night, warm window light, empty café chairs. No text overlay.',
    palette: ['#1c2430', '#c98a4b', '#5b6d84'],
  },
};

// ---------------------------------------------------------------------------
// Fixture 2 — the clean set (the control case). Zero flags; tests whether the
// screen reads as calm and "approve" still feels earned.

export const blueHourCorners: Playlist = {
  id: 'cycle-08',
  title: 'Blue Hour Corners',
  cycle: 8,
  trackCount: 10,
  durationMin: 41,
  status: 'awaiting-review',
  tracks: [
    { id: 'c01', index: 1, title: 'Dusk Inventory', artist: 'Ada Voss', bpm: 75, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c02', index: 2, title: 'Half-Light Waltz', artist: 'Meridian Loops', bpm: 72, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c03', index: 3, title: 'Blue Hour', artist: 'Sofia Marlowe', bpm: 78, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c04', index: 4, title: 'Radiator Hum', artist: 'Bo Lindgren', bpm: 74, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c05', index: 5, title: 'Stairwell Echoes', artist: 'K. Osei', bpm: 81, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c06', index: 6, title: 'Paper Lantern', artist: 'Nia Calloway', bpm: 76, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c07', index: 7, title: 'Quiet Arithmetic', artist: 'The Quiet Hours', bpm: 70, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c08', index: 8, title: 'Copper Kettle', artist: 'Idle Hands Trio', bpm: 79, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c09', index: 9, title: 'Streetlight Interval', artist: 'Peregrine Falls', bpm: 73, warmth: 'pass', mood: 'pass', flags: [] },
    { id: 'c10', index: 10, title: 'Last Pour', artist: 'Ada Voss', bpm: 71, warmth: 'pass', mood: 'pass', flags: [] },
  ],
  guardrails: [
    { id: 'tempo', label: 'Tempo 70–85 BPM', passCount: 10, total: 10, status: 'pass' },
    { id: 'warmth', label: 'Centroid ≤ 2.8 kHz', passCount: 10, total: 10, status: 'pass' },
    { id: 'mood', label: 'Valence ≤ 0.35', passCount: 10, total: 10, status: 'pass' },
  ],
  tasteRules: [
    'Centroid ceiling 2.8 kHz — nothing bright or harsh',
    'Tempo held to 70–85 BPM, late-night range',
    'Valence ≤ 0.35 — keep the melancholic register',
    'No vocals above ambient level',
    'Max two tracks per artist per cycle',
  ],
  attribution: { ready: 10, total: 10 },
};

export const blueHourCornersProposals: CycleProposals = {
  title: {
    proposed: 'Blue Hour Corners — unhurried jazz for the in-between',
    rationale: 'Anchored on track 3. "In-between" carries the dusk framing without naming a use case.',
  },
  thumbnail: {
    description: 'Corner table at dusk, cool blue window, single warm lamp. No text overlay.',
    palette: ['#22303f', '#3e5871', '#d9a05b'],
  },
};

// ---------------------------------------------------------------------------
// Fixture 3 — the empty cycle. No playlist staged; drives the empty state.

export const emptyCycle: Playlist | null = null;

export const nextCycleNote = 'Next cycle runs Monday, 06:00';
