import type { CycleProposals } from '../../data/console';
import Badge from '../ui/Badge';

// The layout-question build (BUILD-SPEC: "The decision this build exists to
// answer"). Content and Asset approvals live ON this screen, but each is its
// own explicit approval — bundled surface, separate acts. The main gate stays
// closed until both are confirmed, so neither can be rubber-stamped inside
// the playlist approve.
function ProposalCard({
  heading,
  approved,
  onApprove,
  disabled,
  children,
}: {
  heading: string;
  approved: boolean;
  onApprove: () => void;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-lg border p-3.5 ${
        approved
          ? 'border-zinc-800 bg-zinc-900/30 light:border-zinc-200 light:bg-zinc-50'
          : 'border-amber-900/50 bg-zinc-900/60 light:border-amber-300 light:bg-amber-50'
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] font-semibold tracking-widest text-zinc-600 uppercase light:text-zinc-400">
          {heading}
        </h3>
        {approved ? <Badge tone="pass">Confirmed</Badge> : <Badge tone="warn">Needs your eyes</Badge>}
      </div>
      {children}
      {!approved && (
        <button
          onClick={onApprove}
          disabled={disabled}
          className="self-start rounded-md border border-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:border-zinc-500 disabled:cursor-not-allowed disabled:text-zinc-600 light:border-zinc-300 light:text-zinc-700 light:hover:border-zinc-400 light:disabled:text-zinc-400"
        >
          Looks right — confirm
        </button>
      )}
    </div>
  );
}

export default function ProposalCards({
  proposals,
  titleApproved,
  thumbApproved,
  onApproveTitle,
  onApproveThumb,
  locked,
}: {
  proposals: CycleProposals;
  titleApproved: boolean;
  thumbApproved: boolean;
  onApproveTitle: () => void;
  onApproveThumb: () => void;
  locked: boolean;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <ProposalCard heading="Content · title" approved={titleApproved} onApprove={onApproveTitle} disabled={locked}>
        <p className="text-sm text-zinc-200 light:text-zinc-800">“{proposals.title.proposed}”</p>
        <p className="text-xs text-zinc-500">{proposals.title.rationale}</p>
      </ProposalCard>
      <ProposalCard heading="Asset · thumbnail" approved={thumbApproved} onApprove={onApproveThumb} disabled={locked}>
        <div className="flex items-center gap-2">
          {proposals.thumbnail.palette.map((hex) => (
            <span
              key={hex}
              className="size-5 rounded border border-zinc-700 light:border-zinc-300"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
        <p className="text-xs text-zinc-500">{proposals.thumbnail.description}</p>
      </ProposalCard>
    </div>
  );
}
