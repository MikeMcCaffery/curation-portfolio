import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

const styles: Record<Variant, string> = {
  primary:
    'bg-emerald-500 text-emerald-950 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-500 light:disabled:bg-zinc-200 light:disabled:text-zinc-400',
  secondary:
    'border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:text-zinc-50 disabled:text-zinc-600 light:border-zinc-300 light:text-zinc-700 light:hover:border-zinc-400 light:hover:text-zinc-900 light:disabled:text-zinc-400',
  danger:
    'border border-rose-900 text-rose-300 hover:border-rose-600 hover:text-rose-200 disabled:text-zinc-600 light:border-rose-300 light:text-rose-600 light:hover:border-rose-400 light:hover:text-rose-700 light:disabled:text-zinc-400',
  ghost: 'text-zinc-400 hover:text-zinc-100 light:text-zinc-500 light:hover:text-zinc-900',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export default function Button({ variant = 'secondary', className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
