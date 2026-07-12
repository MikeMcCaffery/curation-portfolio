import Button from '../ui/Button';
import type { ReviewPhase } from './ConsoleHeader';

export default function GateActions({
  phase,
  canApprove,
  onApprove,
  onPublish,
  onUnstage,
  onRecurate,
  onReject,
  onReset,
}: {
  phase: ReviewPhase;
  canApprove: boolean;
  onApprove: () => void;
  onPublish: () => void;
  onUnstage: () => void;
  onRecurate: () => void;
  onReject: () => void;
  onReset: () => void;
}) {
  if (phase === 'awaiting-review') {
    return (
      <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800 px-5 py-4 light:border-zinc-200">
        <Button variant="primary" onClick={onApprove} disabled={!canApprove}>
          Approve — stage privately
        </Button>
        <Button onClick={onRecurate}>Request re-curation</Button>
        <Button variant="danger" onClick={onReject}>
          Reject cycle
        </Button>
        {!canApprove && (
          <span className="text-xs text-zinc-500">Confirm the title and thumbnail to unlock approval.</span>
        )}
      </div>
    );
  }

  if (phase === 'staged') {
    return (
      <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800 px-5 py-4 light:border-zinc-200">
        <Button variant="primary" onClick={onPublish}>
          Publish
        </Button>
        <Button onClick={onUnstage}>Unstage — back to review</Button>
        <span className="text-xs text-zinc-500">
          This one doesn’t reverse. Staging was the cheap decision; this is the deliberate one.
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800 px-5 py-4 light:border-zinc-200">
      <Button variant="ghost" onClick={onReset}>
        Reset demo ⟲
      </Button>
    </div>
  );
}
