import React from 'react';
import { cn } from '@/utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'flat' | 'surface' | 'tilted';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'flat',
  className,
  ...props
}) => {
  const baseStyles = 'bg-paper rounded-2xl border border-rule transition-shadow';

  const variantStyles = {
    flat: 'shadow-[0_4px_20px_rgba(0,0,0,0.04)]',
    surface: 'bg-mist border-rule',
    tilted: 'shadow-[0_2px_12px_rgba(0,0,0,0.03)]',
  };

  return (
    <div className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </div>
  );
};
