import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft
        ${hover ? 'transition-all duration-300 hover:shadow-brand hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
