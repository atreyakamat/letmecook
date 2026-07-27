import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glowColor?: 'brand' | 'emerald' | 'amber' | 'indigo';
  children: React.ReactNode;
}

export function GlassCard({
  hoverEffect = false,
  glowColor = 'brand',
  className,
  children,
  ...props
}: GlassCardProps) {
  const glowStyles = {
    brand: 'hover:border-brand-500/40 hover:shadow-brand-500/10',
    emerald: 'hover:border-emerald-500/40 hover:shadow-emerald-500/10',
    amber: 'hover:border-amber-500/40 hover:shadow-amber-500/10',
    indigo: 'hover:border-indigo-500/40 hover:shadow-indigo-500/10',
  };

  return (
    <div
      className={twMerge(
        clsx(
          'glass-card p-5 rounded-2xl border border-slate-800 backdrop-blur-md transition-all duration-300',
          hoverEffect && `hover:-translate-y-0.5 hover:shadow-xl ${glowStyles[glowColor]}`,
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
}
