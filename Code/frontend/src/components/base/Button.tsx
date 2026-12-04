import React from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'hero' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-full transition-[color,background-color,border-color,transform] duration-150 select-none cursor-pointer ' +
    'motion-reduce:transition-none motion-reduce:active:scale-100 ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ' +
    'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98]';

  const variantStyles = {
    // Primary: Black pill with white text
    primary: 'bg-ink text-paper hover:bg-neutral-800',
    // Hero CTA: Accent blue pill with white text
    hero: 'bg-accent text-paper hover:bg-[#2246B0]',
    // Secondary: Hairline border with dark text
    secondary: 'border border-rule text-ink bg-paper hover:bg-mist hover:border-neutral-400',
    // Ghost: Subtle hover surface
    ghost: 'text-ink hover:bg-mist',
  };

  const sizeStyles = {
    sm: 'min-h-[44px] text-xs px-4 py-2 gap-1.5',
    md: 'min-h-[44px] text-sm px-5 py-2.5 gap-2',
    lg: 'min-h-[48px] text-base px-6 py-3.5 gap-2.5 font-semibold',
  };

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
