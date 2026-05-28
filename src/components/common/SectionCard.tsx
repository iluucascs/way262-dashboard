import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  number?: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
}

export default function SectionCard({ title, number, children, variant = 'primary', className = '' }: SectionCardProps) {
  const headerClass = variant === 'secondary'
    ? 'bg-[#2c5282]'
    : variant === 'accent'
      ? 'bg-[#1e3a5f]'
      : 'bg-[#1a2744]';

  return (
    <div className={`panel-card ${className}`}>
      <div className={`${headerClass} text-white px-4 py-2 text-sm font-bold uppercase tracking-wide flex items-center gap-2`}>
        {number && <span className="bg-white/20 px-2 py-0.5 rounded text-xs">{number}</span>}
        {title}
      </div>
      <div className="p-3">
        {children}
      </div>
    </div>
  );
}
