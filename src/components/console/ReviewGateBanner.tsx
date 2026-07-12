import type { ReviewPhase } from './ConsoleHeader';

const phaseStyles: Record<ReviewPhase, string> = {
  'awaiting-review':
    'border-amber-800/60 bg-amber-950/30 text-amber-200 light:border-amber-300 light:bg-amber-50 light:text-amber-800',
  staged: 'border-sky-800/60 bg-sky-950/30 text-sky-200 light:border-sky-300 light:bg-sky-50 light:text-sky-800',
  published:
    'border-emerald-800/60 bg-emerald-950/30 text-emerald-200 light:border-emerald-300 light:bg-emerald-50 light:text-emerald-800',
  recuration:
    'border-amber-800/60 bg-amber-950/30 text-amber-200 light:border-amber-300 light:bg-amber-50 light:text-amber-800',
  rejected: 'border-rose-800/60 bg-rose-950/30 text-rose-200 light:border-rose-300 light:bg-rose-50 light:text-rose-800',
};

export default function ReviewGateBanner({
  phase,
  exceptionCount,
}: {
  phase: ReviewPhase;
  exceptionCount: number;
}) {
  let message: string;
  switch (phase) {
    case 'awaiting-review':
      message =
        exceptionCount > 0
          ? `Human review required — ${exceptionCount} exception${exceptionCount === 1 ? '' : 's'} to clear before this cycle can stage.`
          : 'Human review required — no exceptions this cycle. Confirm the frame still holds.';
      break;
    case 'staged':
      message = 'Staged as private. Nothing is public yet — publishing is a separate, deliberate decision.';
      break;
    case 'published':
      message = 'Published. Distribution to streaming remains its own gate, made on purpose, later.';
      break;
    case 'recuration':
      message = 'Sent back to Curation with your notes. A revised candidate will land here for review.';
      break;
    case 'rejected':
      message = 'Cycle rejected and closed. Nothing was published.';
      break;
  }
  return (
    <div role="status" className={`mx-5 rounded-md border px-4 py-3 text-sm ${phaseStyles[phase]}`}>
      {message}
    </div>
  );
}
