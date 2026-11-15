import React from 'react';

export const HeroGraphic: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10 select-none" aria-hidden="true">
      {/* Top Right: Angled Swiss Coral Shape */}
      <div
        className="absolute -top-20 -right-24 sm:-right-16 w-[480px] sm:w-[620px] lg:w-[720px] h-[700px] lg:h-[840px] transform rotate-[-28deg] origin-top-right"
        style={{
          background: 'linear-gradient(135deg, rgba(250, 138, 120, 0.45) 0%, rgba(244, 80, 62, 0.65) 100%)',
          borderRadius: '120px 40px 180px 60px',
        }}
      />

      {/* Bottom Left: Smooth Quarter-circle / Pill Shape */}
      <div
        className="absolute -bottom-24 -left-24 sm:-bottom-20 sm:-left-20 w-64 sm:w-80 h-64 sm:h-80"
        style={{
          background: 'radial-gradient(circle at bottom left, rgba(244, 80, 62, 0.5) 0%, rgba(250, 138, 120, 0.35) 70%, transparent 100%)',
          borderRadius: '0 160px 0 0',
        }}
      />
    </div>
  );
};
