import React from 'react';

export const HeroGraphic: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10 select-none" aria-hidden="true">
      {/* Top Right: Angled Coral Shape from Reference */}
      <div
        className="absolute -top-12 -right-16 sm:-right-8 w-[380px] sm:w-[480px] lg:w-[560px] h-[520px] lg:h-[620px] transform rotate-[-32deg] origin-top-right"
        style={{
          background: 'linear-gradient(135deg, rgba(248, 138, 120, 0.75) 0%, rgba(244, 80, 62, 0.85) 100%)',
          borderRadius: '90px 40px 140px 50px',
        }}
      />

      {/* Bottom Left: Smooth Quarter-circle / Corner Curve from Reference */}
      <div
        className="absolute -bottom-16 -left-16 sm:-bottom-14 sm:-left-14 w-44 sm:w-56 h-44 sm:h-56"
        style={{
          background: 'linear-gradient(45deg, rgba(244, 80, 62, 0.8) 0%, rgba(248, 138, 120, 0.7) 100%)',
          borderRadius: '0 120px 0 0',
        }}
      />
    </div>
  );
};
