import React from 'react';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}) => {
  return (
    <div
      className={cn(
        'p-8 rounded-2xl border border-rule bg-surface/60 text-center flex flex-col items-center justify-center gap-3',
        className
      )}
    >
      <div className="w-11 h-11 rounded-full bg-paper border border-rule flex items-center justify-center text-ink-muted">
        {icon}
      </div>
      <h3 className="text-base font-bold text-ink">{title}</h3>
      <p className="text-sm text-ink-muted max-w-md">{description}</p>
      {actionLabel && onAction && (
        <ArrowFillButton
          variant="secondary"
          size="sm"
          btnText={actionLabel.replace(/\s*→\s*$/, '')}
          onClick={onAction}
          className="mt-1"
        />
      )}
    </div>
  );
};
