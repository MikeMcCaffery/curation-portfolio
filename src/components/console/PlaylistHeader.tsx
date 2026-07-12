import type { Playlist } from '../../data/console';

// Maps track BPMs onto a small polyline so the reviewer can read the energy
// arc of the sequence at a glance.
function EnergyArc({ bpms }: { bpms: number[] }) {
  const w = 120;
  const h = 28;
  const pad = 3;
  const min = Math.min(...bpms);
  const max = Math.max(...bpms);
  const range = max - min || 1;
  const points = bpms
    .map((bpm, i) => {
      const x = pad + (i / (bpms.length - 1)) * (w - pad * 2);
      const y = h - pad - ((bpm - min) / range) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      className="text-zinc-500"
      role="img"
      aria-label={`Energy arc, ${min} to ${max} BPM across the sequence`}
    >
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function PlaylistHeader({ playlist }: { playlist: Playlist }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 pb-3">
      <div>
        <h2 className="text-lg font-semibold text-zinc-50 light:text-zinc-900">{playlist.title}</h2>
        <p className="text-xs text-zinc-500 tabular-nums">
          {playlist.trackCount} tracks · {playlist.durationMin} min
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] tracking-wide text-zinc-600 uppercase light:text-zinc-400">Energy arc</span>
        <EnergyArc bpms={playlist.tracks.map((t) => t.bpm)} />
      </div>
    </div>
  );
}
