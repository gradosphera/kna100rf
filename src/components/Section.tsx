import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  variant?: 'default' | 'alt' | 'dark';
  className?: string;
}

const variantClasses = {
  default: 'bg-white dark:bg-slate-900',
  alt: 'bg-slate-50 dark:bg-slate-950',
  dark: 'bg-gradient-to-br from-[#0B132B] via-brand-950 to-forest-950 text-white',
};

export default function Section({
  children,
  id,
  variant = 'default',
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-24 px-4 ${variantClasses[variant]} ${className}`}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}
