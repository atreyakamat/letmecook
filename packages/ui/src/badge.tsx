import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'emerald' | 'amber' | 'red' | 'slate';
  children: React.ReactNode;
}

export function Badge({ variant = 'brand', className, children, ...props }: BadgeProps) {
  const variants = {
    brand: 'bg-brand-500/10 text-brand-300 border-brand-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    red: 'bg-red-500/10 text-red-300 border-red-500/20',
    slate: 'bg-slate-800 text-slate-300 border-slate-700',
  };

  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border font-mono',
          variants[variant],
          className
        )
      )}
      {...props}
    >
      {children}
    </span>
  );
}
