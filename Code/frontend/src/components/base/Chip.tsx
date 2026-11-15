import React from 'react';
import { cn } from '@/utils/cn';
import { Check, AlertCircle, X } from 'lucide-react';
import type { SkillStatus } from '@/types/schema';

export interface ChipProps {
  children?: React.ReactNode;
  variant?: 'skill' | 'status' | 'neutral';
  status?: SkillStatus;
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({
  children,
  variant = 'skill',
  status,
  size = 'md',
  className,
  icon,
}) => {
  const sizeStyles = {
    sm: 'text-xs px-2.5 py-0.5 gap-1',
    md: 'text-xs sm:text-sm px-3 py-1 gap-1.5',
  };

  // 1. Skill tag: pill with accent-soft fill (#FDE4DF) and ink/coral text
  if (variant === 'skill') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-medium rounded-full bg-accent-soft text-ink select-none',
          sizeStyles[size],
          className
        )}
      >
        {icon}
        {children}
      </span>
    );
  }

  // 2. Status chips: always paired with icon, never color alone
  if (variant === 'status' && status) {
    const statusConfig = {
      matched: {
        bg: 'bg-emerald-50 text-ok border border-emerald-200',
        defaultIcon: <Check className="w-3.5 h-3.5 stroke-[2.5]" />,
        label: 'Matched',
      },
      weak: {
        bg: 'bg-amber-50 text-warn border border-amber-200',
        defaultIcon: <AlertCircle className="w-3.5 h-3.5 stroke-[2.5]" />,
        label: 'Weak Evidence',
      },
      missing: {
        bg: 'bg-rose-50 text-bad border border-rose-200',
        defaultIcon: <X className="w-3.5 h-3.5 stroke-[2.5]" />,
        label: 'Missing',
      },
    };

    const current = statusConfig[status];

    return (
      <span
        className={cn(
          'inline-flex items-center font-medium rounded-full select-none',
          current.bg,
          sizeStyles[size],
          className
        )}
      >
        {icon || current.defaultIcon}
        <span>{children || current.label}</span>
      </span>
    );
  }

  // 3. Neutral pill
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full bg-mist border border-rule text-muted select-none',
        sizeStyles[size],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
};
