import type { AgentStage } from '../../data/console';

type ChipStatus = AgentStage['status'] | 'staged';

const chipStyles: Record<ChipStatus, string> = {
  done: 'border-zinc-800 bg-zinc-900 text-zinc-400 light:border-zinc-200 light:bg-zinc-50 light:text-zinc-500',
  gated: 'border-amber-800 bg-amber-950/40 text-amber-300 light:border-amber-300 light:bg-amber-50 light:text-amber-700',
  staged: 'border-sky-800 bg-sky-950/40 text-sky-300 light:border-sky-300 light:bg-sky-50 light:text-sky-700',
  pending: 'border-zinc-800 border-dashed text-zinc-600 light:border-zinc-300 light:text-zinc-400',
};

const chipMark: Record<ChipStatus, string> = {
  done: '✓',
  gated: '●',
  staged: '◍',
  pending: '·',
};

function AgentChip({ label, status }: { label: string; status: ChipStatus }) {
  return (
    <li
      className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs whitespace-nowrap ${chipStyles[status]}`}
    >
      <span aria-hidden="true">{chipMark[status]}</span>
      {label}
      <span className="sr-only">— {status}</span>
    </li>
  );
}

export default function PipelineStrip({
  stages,
  publishingStatus,
}: {
  stages: AgentStage[];
  publishingStatus?: ChipStatus;
}) {
  return (
    <ol className="flex flex-wrap items-center gap-2 px-5 py-3" aria-label="Agent pipeline">
      {stages.map((stage) => (
        <AgentChip
          key={stage.id}
          label={stage.label}
          status={stage.id === 'publishing' && publishingStatus ? publishingStatus : stage.status}
        />
      ))}
    </ol>
  );
}
