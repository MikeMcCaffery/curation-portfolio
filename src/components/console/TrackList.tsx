import { useState } from 'react';
import type { Track, TrackFlag, VibeStatus } from '../../data/console';

const COLLAPSED_COUNT = 8;

// Passing indicators stay visually quiet on purpose — only warn/fail get color,
// so the flagged rows are the only thing on screen asking for attention.
const dotColor: Record<VibeStatus, string> = {
  pass: 'bg-zinc-700 light:bg-zinc-300',
  warn: 'bg-amber-400 light:bg-amber-500',
  fail: 'bg-rose-400 light:bg-rose-500',
};

function VibeDot({ status, label }: { status: VibeStatus; label: string }) {
  return (
    <span className="inline-flex items-center" title={`${label}: ${status}`}>
      <span className={`size-1.5 rounded-full ${dotColor[status]}`} />
      <span className="sr-only">
        {label} {status}
      </span>
    </span>
  );
}

function FlagLine({ flag }: { flag: TrackFlag }) {
  const isAttribution = flag.kind === 'attribution';
  return (
    <p
      className={`mt-1 text-xs ${isAttribution ? 'text-amber-300 light:text-amber-700' : 'text-rose-300 light:text-rose-700'}`}
    >
      <span className="font-semibold uppercase tracking-wide text-[10px] mr-1.5">
        {isAttribution ? 'Credit' : 'Guardrail'}
      </span>
      {flag.message}
      {flag.value && <span className="ml-1.5 font-semibold tabular-nums">{flag.value}</span>}
    </p>
  );
}

function TrackRow({ track, showDivider }: { track: Track; showDivider: boolean }) {
  const flagged = track.flags.length > 0;
  const breach = track.flags.some((f) => f.kind !== 'attribution');
  return (
    <li
      className={`flex items-start gap-3 px-3 py-2 ${
        flagged
          ? `-mx-px rounded-md border ${
              breach
                ? 'border-rose-900/70 bg-rose-950/20 light:border-rose-300 light:bg-rose-50'
                : 'border-amber-900/70 bg-amber-950/20 light:border-amber-300 light:bg-amber-50'
            }`
          : showDivider
            ? 'border-t border-zinc-800/60 light:border-zinc-200'
            : ''
      }`}
    >
      <span className="w-5 pt-px text-right text-xs text-zinc-600 tabular-nums light:text-zinc-400">
        {track.index}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className={`truncate text-sm ${flagged ? 'text-zinc-50 light:text-zinc-900' : 'text-zinc-300 light:text-zinc-700'}`}>
            {track.title}
          </span>
          <span className="truncate text-xs text-zinc-500">{track.artist}</span>
        </div>
        {track.flags.map((flag) => (
          <FlagLine key={flag.kind} flag={flag} />
        ))}
      </div>
      <div className="flex items-center gap-2.5 pt-1">
        <span
          className={`text-xs tabular-nums ${breach ? 'font-semibold text-rose-300 light:text-rose-700' : 'text-zinc-500'}`}
        >
          {track.bpm} BPM
        </span>
        <VibeDot status={track.warmth} label="Warmth" />
        <VibeDot status={track.mood} label="Mood" />
      </div>
    </li>
  );
}

export default function TrackList({ tracks }: { tracks: Track[] }) {
  const [expanded, setExpanded] = useState(false);
  // Never hide a flagged row behind the fold — exceptions are the screen's job.
  const lastFlagged = tracks.reduce((acc, t, i) => (t.flags.length > 0 ? i : acc), -1);
  const cutoff = Math.max(COLLAPSED_COUNT, lastFlagged + 1);
  const visible = expanded ? tracks : tracks.slice(0, cutoff);
  const hidden = tracks.length - visible.length;

  return (
    <div>
      <ul>
        {visible.map((track, i) => (
          <TrackRow key={track.id} track={track} showDivider={i > 0 && visible[i - 1].flags.length === 0} />
        ))}
      </ul>
      {hidden > 0 && (
        <button
          onClick={() => setExpanded(true)}
          className="mt-1 w-full rounded-md py-1.5 text-xs text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300 light:hover:bg-zinc-100 light:hover:text-zinc-700"
        >
          Show {hidden} more clean track{hidden === 1 ? '' : 's'} ↓
        </button>
      )}
    </div>
  );
}
