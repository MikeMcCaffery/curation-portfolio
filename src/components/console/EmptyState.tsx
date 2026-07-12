import { nextCycleNote } from '../../data/console';

export default function EmptyState() {
  return (
    <div className="mx-5 flex flex-col items-center gap-2 rounded-md border border-dashed border-zinc-800 px-6 py-14 text-center light:border-zinc-300">
      <p className="text-sm text-zinc-300 light:text-zinc-700">No cycle staged.</p>
      <p className="text-xs text-zinc-500">{nextCycleNote}. Nothing needs you until then.</p>
    </div>
  );
}
