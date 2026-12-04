import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONTENT } from '@/config/content';
import { cn } from '@/utils/cn';

interface WordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  asLink?: boolean;
}

export const Wordmark: React.FC<WordmarkProps> = ({
  className,
  size = 'sm',
  asLink = true,
}) => {
  const sizeClasses = {
    sm: 'text-lg gap-2',
    md: 'text-xl gap-2',
    lg: 'text-2xl sm:text-3xl gap-2.5',
    xl: 'text-[27px] gap-3',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-7 h-7',
    xl: 'w-[30px] h-[30px]',
  };

  const content = (
    <div className={cn('inline-flex items-center font-display font-bold tracking-tight', sizeClasses[size], className)}>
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
          fillOpacity="0.85"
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
      <Link
        to="/"
        aria-label="ResumeRx home"
        className="min-h-[44px] inline-flex items-center rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        {content}
      </Link>
    );
  }

  return content;
};
