import type { ReactNode } from 'react';

type Tone = 'quiet' | 'pass' | 'warn' | 'fail' | 'info';

const tones: Record<Tone, string> = {
  quiet: 'border-zinc-700 text-zinc-400',
  pass: 'border-emerald-900 text-emerald-400',
  warn: 'border-amber-900 text-amber-400',
  fail: 'border-rose-900 text-rose-400',
  info: 'border-sky-900 text-sky-400',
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
