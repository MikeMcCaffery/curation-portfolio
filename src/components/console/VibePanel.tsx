import type { Playlist, Guardrail, VibeStatus } from '../../data/console';

const barColor: Record<VibeStatus, string> = {
  pass: 'bg-emerald-600/70',
  warn: 'bg-amber-500',
  fail: 'bg-rose-500',
};

function GuardrailMeter({ rail }: { rail: Guardrail }) {
  const pct = (rail.passCount / rail.total) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-xs text-zinc-400 light:text-zinc-600">{rail.label}</span>
        <span
          className={`text-xs tabular-nums ${rail.status === 'pass' ? 'text-zinc-500' : rail.status === 'warn' ? 'text-amber-300 light:text-amber-700' : 'text-rose-300 light:text-rose-700'}`}
        >
          {rail.passCount}/{rail.total}
        </span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-zinc-800 light:bg-zinc-200">
        <div className={`h-full rounded-full ${barColor[rail.status]}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function TasteRules({ rules }: { rules: string[] }) {
  return (
    <section>
      <h3 className="text-[10px] font-semibold tracking-widest text-zinc-600 uppercase light:text-zinc-400">Taste rules</h3>
      <ul className="mt-2 space-y-1.5">
        {rules.map((rule) => (
          <li key={rule} className="text-xs leading-snug text-zinc-400 light:text-zinc-600">
            {rule}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ArtistGoodwill({ playlist }: { playlist: Playlist }) {
  const { ready, total } = playlist.attribution;
  const owed = playlist.tracks.filter((t) => t.flags.some((f) => f.kind === 'attribution'));
  return (
    <section>
      <h3 className="text-[10px] font-semibold tracking-widest text-zinc-600 uppercase light:text-zinc-400">Artist goodwill</h3>
      <p className="mt-2 text-xs text-zinc-400 light:text-zinc-600">
        Credits ready{' '}
        <span
          className={`font-semibold tabular-nums ${ready === total ? 'text-zinc-300 light:text-zinc-700' : 'text-amber-300 light:text-amber-700'}`}
        >
          {ready}/{total}
        </span>
      </p>
      {owed.length > 0 ? (
        <ul className="mt-1.5 space-y-1">
          {owed.map((t) => (
            <li key={t.id} className="text-xs text-amber-300 light:text-amber-700">
              “{t.title}” — {t.artist} still owed a credit
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1.5 text-xs text-zinc-500">Every borrowed track ships with its credit.</p>
      )}
    </section>
  );
}

export default function VibePanel({ playlist }: { playlist: Playlist }) {
  return (
    <aside className="space-y-5 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 light:border-zinc-200 light:bg-zinc-50">
      <section className="space-y-3">
        <h3 className="text-[10px] font-semibold tracking-widest text-zinc-600 uppercase light:text-zinc-400">
          Guardrails
        </h3>
        {playlist.guardrails.map((rail) => (
          <GuardrailMeter key={rail.id} rail={rail} />
        ))}
      </section>
      <TasteRules rules={playlist.tasteRules} />
      <ArtistGoodwill playlist={playlist} />
    </aside>
  );
}
