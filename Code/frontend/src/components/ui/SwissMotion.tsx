import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/utils/cn';
import { SWISS_EASE, SWISS_SPRING } from '@/utils/motion';

export const PageTransition: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.16, ease: SWISS_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * RevealBlock keeps content immediately legible (no stuck opacity:0 on fast scroll jumps)
 * while performing a snappy 160ms upward settle when entering the viewport.
 */
export const RevealBlock: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className }) => (
  <motion.div
    initial={{ y: 10 }}
    whileInView={{ y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.18, delay, ease: SWISS_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

interface TabItem<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface AnimatedTabsProps<T extends string> {
  tabs: TabItem<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  layoutId: string;
  className?: string;
}

export function AnimatedTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  layoutId,
  className,
}: AnimatedTabsProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-surface shrink-0',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            style={isActive ? { backgroundColor: '#0A0A0A', color: '#FFFFFF' } : undefined}
            className={cn(
              'relative px-3.5 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink',
              isActive ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={SWISS_SPRING}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-ink z-0"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={cn(
                    'text-xs tabular-nums',
                    isActive ? 'text-paper/80' : 'text-ink-muted'
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
