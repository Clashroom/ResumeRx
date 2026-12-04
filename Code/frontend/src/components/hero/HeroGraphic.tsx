import React from 'react';

/**
 * Background blue geometric shapes (z-[5]):
 * - Sits ABOVE the navbar bottom hairline (z-0) so the grey line cleanly disappears on the blue ribbon.
 * - Sits BELOW navbar content (z-20), hero content (z-10), and the bottom rectangular feature bar (z-10).
 */
export const HeroGraphic: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-[5] select-none"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 810"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 1. Top-right diagonal ribbon sweeping down behind the hero cards */}
        <polygon
          points="1230,0 1440,0 1440,125 1070,610 895,505"
          fill="#6E87CB"
        />

        {/* 2. Bottom-right curved blue accent — sits below/behind the taller rectangular bottom bar */}
        <path
          d="M 1228 810 C 1264 692, 1340 582, 1440 530 L 1440 810 Z"
          fill="#6E87CB"
        />
      </svg>
    </div>
  );
};

/**
 * Foreground bottom-left blue quarter-circle (z-20):
 * Layered cleanly ON TOP OF the taller rectangular bottom feature bar.
 */
export const HeroBottomLeftAccent: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 z-20 select-none"
      aria-hidden="true"
    >
      <svg
        width="142"
        height="148"
        viewBox="0 0 142 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-24 h-24 sm:w-[138px] sm:h-[144px]"
      >
        <path
          d="M 0 0 C 80 14, 136 70, 132 148 L 0 148 Z"
          fill="#6E87CB"
        />
      </svg>
    </div>
  );
};
