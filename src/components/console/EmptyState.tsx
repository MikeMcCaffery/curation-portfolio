import { nextCycleNote } from '../../data/console';

export default function EmptyState() {
  return (
    <div className="mx-5 flex flex-col items-center gap-2 rounded-md border border-dashed border-zinc-800 px-6 py-14 text-center">
      <p className="text-sm text-zinc-300">No cycle staged.</p>
      <p className="text-xs text-zinc-500">{nextCycleNote}. Nothing needs you until then.</p>
    </div>
  );
}
