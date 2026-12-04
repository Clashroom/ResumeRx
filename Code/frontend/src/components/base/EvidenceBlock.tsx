import React from 'react';
import { Briefcase, FileText } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EvidenceBlockProps {
  source: 'jd' | 'resume';
  label: string;
  quote: string;
  emptyFallback?: string;
  className?: string;
}

export const EvidenceBlock: React.FC<EvidenceBlockProps> = ({
  source,
  label,
  quote,
  emptyFallback = 'None found in current resume.',
  className,
}) => {
  const isEmpty = !quote || quote.toLowerCase().includes('none found');

  return (
    <div
      className={cn(
        'p-3.5 rounded-xl border border-rule bg-surface/70',
        className
      )}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-ink-muted mb-1.5">
        {source === 'jd' ? (
          <Briefcase className="w-3.5 h-3.5 stroke-[1.6] text-accent" aria-hidden="true" />
        ) : (
          <FileText className="w-3.5 h-3.5 stroke-[1.6] text-ink" aria-hidden="true" />
        )}
        <span>{label}</span>
      </div>
      <p className={cn('text-sm leading-relaxed', isEmpty ? 'text-muted italic' : 'text-ink')}>
        {isEmpty ? emptyFallback : `“${quote}”`}
      </p>
    </div>
  );
};
