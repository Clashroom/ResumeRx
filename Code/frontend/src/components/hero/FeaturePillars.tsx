import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '@/config/content';
import { SWISS_EASE } from '@/utils/motion';
import { Puzzle, BookOpen, Lightbulb } from 'lucide-react';

export const FeaturePillars: React.FC = () => {
  const { bottomPillars } = SITE_CONTENT.home;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const renderIcon = (name: string) => {
    const iconProps = { className: 'w-7 h-7 text-ink stroke-[1.5]', 'aria-hidden': true as const };
    switch (name) {
      case 'BarChart3':
      case 'BarChart2':
        // Rising bars with upward trend arrow matching the reference image
        return (
          <svg
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 text-ink"
            aria-hidden="true"
          >
            <path d="M4 23H24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="6" y="16" width="3.5" height="7" rx="0.8" stroke="currentColor" strokeWidth="1.6" />
            <rect x="12.25" y="12.5" width="3.5" height="10.5" rx="0.8" stroke="currentColor" strokeWidth="1.6" />
            <rect x="18.5" y="9" width="3.5" height="14" rx="0.8" stroke="currentColor" strokeWidth="1.6" />
            <path d="M6.5 12L12.5 7.5L16 9L22 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18.5 4.5H22V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'Puzzle':
        return <Puzzle {...iconProps} />;
      case 'BookOpen':
        return <BookOpen {...iconProps} />;
      case 'Lightbulb':
        return <Lightbulb {...iconProps} />;
      default:
        return <BookOpen {...iconProps} />;
    }
  };

  return (
    <div className="w-full py-4 sm:py-5">
      <div className="w-full pl-20 pr-5 sm:pl-24 sm:pr-6 lg:pl-28 bg-paper py-4 sm:py-5">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x divide-rule">
          {bottomPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.52 + idx * 0.07, ease: SWISS_EASE }}
              className={`flex items-center justify-start lg:justify-center gap-3 ${
                idx === 0
                  ? 'lg:pr-5'
                  : idx === bottomPillars.length - 1
                    ? 'lg:pl-5'
                    : 'lg:px-5'
              }`}
            >
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.36, delay: 0.56 + idx * 0.07, ease: SWISS_EASE }}
                className="shrink-0 text-ink"
              >
                {renderIcon(pillar.iconName)}
              </motion.div>
              <div>
                <p className="text-[13.5px] font-bold text-ink leading-tight tracking-tight">
                  {pillar.title}
                </p>
                <p className="text-xs text-ink-muted mt-0.5 leading-snug">
                  {pillar.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
