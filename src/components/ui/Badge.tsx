import type { ReactNode } from 'react';

type Tone = 'quiet' | 'pass' | 'warn' | 'fail' | 'info';

const tones: Record<Tone, string> = {
  quiet: 'border-zinc-700 text-zinc-400 light:border-zinc-300 light:text-zinc-500',
  pass: 'border-emerald-900 text-emerald-400 light:border-emerald-300 light:text-emerald-700',
  warn: 'border-amber-900 text-amber-400 light:border-amber-300 light:text-amber-700',
  fail: 'border-rose-900 text-rose-400 light:border-rose-300 light:text-rose-700',
  info: 'border-sky-900 text-sky-400 light:border-sky-300 light:text-sky-700',
};

export default function Badge({ tone = 'quiet', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
