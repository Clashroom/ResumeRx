import React from 'react';
import { cn } from '@/utils/cn';

interface ScoreGaugeProps {
  score: number; // 0 to 100
  size?: number; // diameter in px
  strokeWidth?: number;
  showText?: boolean;
  textColor?: string;
  className?: string;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  size = 64,
  strokeWidth = 6,
  showText = false,
  className,
}) => {
  const normalizedScore = Math.min(100, Math.max(0, score));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  // Color selection based on Swiss status tokens
  const getRingColor = (val: number) => {
    if (val >= 80) return 'text-ok'; // #2E9E6B
    if (val >= 60) return 'text-warn'; // #E8A317
    return 'text-bad'; // #D93636
  };

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="rotate-[-90deg] transform"
      >
        {/* Background track ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-neutral-100"
        />
        {/* Progress indicator ring */}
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
          className={cn('transition-all duration-700 ease-out', getRingColor(normalizedScore))}
        />
      </svg>
      {showText && (
        <span className="absolute font-display font-bold text-ink" style={{ fontSize: size * 0.3 }}>
          {normalizedScore}%
        </span>
      )}
    </div>
  );
};
