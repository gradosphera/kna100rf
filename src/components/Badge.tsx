import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'ember' | 'forest' | 'violet' | 'brand';
  size?: 'sm' | 'md';
}

const variantClasses = {
  default: 'bg-slate-100 text-slate-700',
  accent: 'bg-accent-100 text-accent-700',
  ember: 'bg-ember-100 text-ember-700',
  forest: 'bg-forest-100 text-forest-700',
  violet: 'bg-violet-100 text-violet-700',
  brand: 'bg-brand-100 text-brand-700',
};

const sizeClasses = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full font-medium
        ${variantClasses[variant]}
        ${sizeClasses[size]}
      `}
    >
      {children}
    </span>
  );
}
