import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SWISS_EASE } from '@/utils/motion';

/**
 * Background blue geometric shapes (z-[5]):
 * - Sits ABOVE the navbar bottom hairline (z-0) so the grey line cleanly disappears on the blue ribbon.
 * - Sits BELOW navbar content (z-20), hero content (z-10), and the bottom rectangular feature bar (z-10).
 */
export const HeroGraphic: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className="pointer-events-none absolute top-0 inset-x-0 h-[660px] overflow-hidden z-[5] select-none no-print"
      aria-hidden="true"
    >
      <motion.svg
        initial={prefersReducedMotion ? false : { opacity: 0, x: 56, y: -56 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.72, ease: SWISS_EASE }}
        className="w-full h-full"
        viewBox="0 0 1440 660"
        preserveAspectRatio="xMaxYMin slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top-right diagonal capsule sweeping smoothly behind navbar hairline & hero cards */}
        <path
          d="M 1270 -20 L 1480 -20 L 1480 120 L 1142 566 A 92 92 0 0 1 996 454 Z"
          fill="#6E87CB"
        />
      </motion.svg>
    </div>
  );
};

export const HeroBottomRightAccent: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className="pointer-events-none absolute bottom-0 right-0 w-44 h-44 sm:w-56 sm:h-56 overflow-hidden z-[5] select-none no-print"
      aria-hidden="true"
    >
      <motion.svg
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.14, ease: SWISS_EASE }}
        style={{ transformOrigin: '100% 100%' }}
        className="w-full h-full"
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="240" cy="240" r="215" fill="#6E87CB" />
      </motion.svg>
    </div>
  );
};

/**
 * Foreground bottom-left blue semi-circle (z-20):
 * Centered vertically on the Hero bottom seam (`translate-y-1/2`) so it flows
 * seamlessly over the FeaturePillars bar and down into the section below.
 */
export const HeroBottomLeftAccent: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 translate-y-1/2 z-20 select-none no-print"
      aria-hidden="true"
    >
      <motion.svg
        initial={prefersReducedMotion ? false : { opacity: 0, x: -24, scale: 0.84 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.62, delay: 0.24, ease: SWISS_EASE }}
        style={{ transformOrigin: '0% 50%' }}
        width="112"
        height="224"
        viewBox="0 0 112 224"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-14 h-28 sm:w-[84px] sm:h-[168px] lg:w-[96px] lg:h-[192px]"
      >
        <path
          d="M 0 0 A 112 112 0 0 1 0 224 Z"
          fill="#6E87CB"
        />
      </motion.svg>
    </div>
  );
};

/**
 * Reusable Swiss abstract blue background shapes for inner pages (`Shell`)
 * matching the Hero section's exact `#6E87CB` color and geometric variety.
 */
export const PageBackdropShapes: React.FC<{ subtle?: boolean }> = ({ subtle = false }) => {
  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden z-0 select-none no-print ${
        subtle ? 'opacity-15' : 'opacity-20'
      }`}
      aria-hidden="true"
    >
      {/* Top-right rounded diagonal capsule */}
      <svg
        className="absolute top-0 right-0 w-64 h-64 sm:w-[340px] sm:h-[340px] lg:w-[400px] lg:h-[400px]"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 248 -20 L 420 -20 L 420 105 L 182 346 A 64 64 0 0 1 88 260 Z"
          fill="#6E87CB"
        />
      </svg>

      {/* Bottom-right rounded corner quarter-circle */}
      <svg
        className="absolute bottom-0 right-0 w-36 h-36 sm:w-52 sm:h-52 lg:w-60 lg:h-60"
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="240" cy="240" r="215" fill="#6E87CB" />
      </svg>

      {/* Left-edge generously rounded capsule tab (no pointy corners) */}
      <svg
        className="hidden lg:block absolute left-0 top-[56%] -translate-y-1/2 w-14 h-44"
        viewBox="0 0 56 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="-64" y="0" width="120" height="176" rx="60" fill="#6E87CB" />
      </svg>
    </div>
  );
};
