import Badge from '../ui/Badge';

export type ReviewPhase = 'awaiting-review' | 'staged' | 'published' | 'recuration' | 'rejected';

const phaseBadge: Record<ReviewPhase, { tone: 'quiet' | 'pass' | 'warn' | 'fail' | 'info'; label: string }> = {
  'awaiting-review': { tone: 'warn', label: 'Awaiting review' },
  staged: { tone: 'info', label: 'Staged · private' },
  published: { tone: 'pass', label: 'Published' },
  recuration: { tone: 'warn', label: 'Re-curating' },
  rejected: { tone: 'fail', label: 'Rejected' },
};

export default function ConsoleHeader({ cycle, phase }: { cycle: number | null; phase: ReviewPhase }) {
  const badge = phaseBadge[phase];
  return (
    <header className="flex items-center justify-between border-b border-zinc-800 px-5 py-4 light:border-zinc-200">
      <div className="flex items-baseline gap-3">
        <span className="text-sm font-semibold tracking-widest text-zinc-100 uppercase light:text-zinc-900">
          Minetta FM
        </span>
        <span className="text-xs text-zinc-500">Curation Operations Console</span>
      </div>
      <div className="flex items-center gap-3">
        {cycle !== null && <span className="text-xs text-zinc-500 tabular-nums">Cycle {cycle}</span>}
        {cycle !== null ? <Badge tone={badge.tone}>{badge.label}</Badge> : <Badge>Idle</Badge>}
      </div>
    </header>
  );
}
