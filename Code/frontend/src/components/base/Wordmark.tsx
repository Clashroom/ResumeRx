import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONTENT } from '@/config/content';
import { cn } from '@/utils/cn';

interface WordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
}

export const Wordmark: React.FC<WordmarkProps> = ({
  className,
  size = 'md',
  asLink = true,
}) => {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl sm:text-4xl',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const content = (
    <div className={cn('inline-flex items-center gap-2 font-display font-bold tracking-tight', sizeClasses[size], className)}>
      {/* Rx Pill Icon: Two angled capsule pills */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn('shrink-0 text-accent', iconSizes[size])}
        aria-hidden="true"
      >
        <rect
          x="6"
          y="18"
          width="16"
          height="6"
          rx="3"
          transform="rotate(-45 6 18)"
          fill="currentColor"
        />
        <rect
          x="14"
          y="26"
          width="16"
          height="6"
          rx="3"
          transform="rotate(-45 14 26)"
          fill="currentColor"
          fillOpacity="0.8"
        />
      </svg>
      <span className="text-ink">
        {SITE_CONTENT.brand.namePrefix}
        <span className="text-accent">{SITE_CONTENT.brand.nameSuffix}</span>
      </span>
    </div>
  );

  if (asLink) {
    return (
      <Link to="/" className="inline-block transition-opacity hover:opacity-90">
        {content}
      </Link>
    );
  }

  return content;
};
