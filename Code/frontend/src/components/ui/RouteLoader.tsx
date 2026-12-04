import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const LOADER_DURATION_MS = 220;

/**
 * Lightweight Swiss route-transition loader:
 * - Zero runtime animation-library overhead on critical path
 * - Non-blocking top #2B56D2 progress bar sweep on actual pathname transitions
 */
export const RouteLoader: React.FC = () => {
  const { pathname } = useLocation();
  const prevPathRef = useRef(pathname);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const [phase, setPhase] = useState<'idle' | 'start' | 'run'>('idle');

  useEffect(() => {
    if (prevPathRef.current === pathname) {
      return;
    }
    prevPathRef.current = pathname;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = window.requestAnimationFrame(() => {
      setPhase('start');
      rafRef.current = window.requestAnimationFrame(() => {
        setPhase('run');
      });
    });

    timerRef.current = window.setTimeout(() => {
      setPhase('idle');
      timerRef.current = null;
    }, LOADER_DURATION_MS);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [pathname]);

  if (phase === 'idle') return null;

  return (
    <div className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[2.5px] bg-accent/15 overflow-hidden no-print" aria-hidden="true">
      <div
        className={`h-full w-full origin-left bg-accent transition-transform duration-200 ease-out motion-reduce:transition-none ${
          phase === 'run' ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </div>
  );
};
