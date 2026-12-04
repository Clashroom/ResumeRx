import React from 'react';
import { cn } from '@/utils/cn';
import { getScoreBandLabel } from '@/utils/scoreBand';

interface ScoreGaugeProps {
  score: number; // 0 to 100
  size?: number; // diameter in px
  strokeWidth?: number;
  showText?: boolean;
  decorative?: boolean;
  textColor?: string;
  className?: string;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  size = 64,
  strokeWidth = 6,
  showText = false,
  decorative = false,
  className,
}) => {
  const normalizedScore = Math.min(100, Math.max(0, score));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;
  const bandLabel = getScoreBandLabel(normalizedScore);

  const getRingColor = (val: number) => {
    if (val >= 80) return 'text-ok';
    if (val >= 60) return 'text-warn';
    return 'text-bad';
  };

  return (
    <div
      {...(decorative
        ? { 'aria-hidden': true }
        : {
            role: 'img',
            'aria-label': `Match score: ${normalizedScore} percent, ${bandLabel}`,
          })}
      className={cn('relative inline-flex items-center justify-center shrink-0', className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="rotate-[-90deg] transform"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-neutral-200/80"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className={cn('transition-[stroke-dashoffset,color] duration-700 ease-out motion-reduce:transition-none', getRingColor(normalizedScore))}
        />
      </svg>
      {showText && (
        <span
          aria-hidden="true"
          className="absolute font-display font-bold text-ink tabular-nums"
          style={{ fontSize: size * 0.28 }}
        >
          {normalizedScore}%
        </span>
      )}
    </div>
  );
};
