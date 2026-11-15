import React from 'react';
import { SITE_CONTENT } from '@/config/content';
import { BarChart2, Puzzle, BookOpen, Lightbulb } from 'lucide-react';

export const FeaturePillars: React.FC = () => {
  const { bottomPillars } = SITE_CONTENT.home;

  const renderIcon = (name: string) => {
    const iconProps = { className: 'w-6 h-6 text-ink stroke-[1.6]' };
    switch (name) {
      case 'BarChart3':
      case 'BarChart2':
        return <BarChart2 {...iconProps} />;
      case 'Puzzle':
        return <Puzzle {...iconProps} />;
      case 'BookOpen':
        return <BookOpen {...iconProps} />;
      case 'Lightbulb':
        return <Lightbulb {...iconProps} />;
      default:
        return <BarChart2 {...iconProps} />;
    }
  };

  return (
    <div className="w-full hairline-t pt-8 pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-rule">
        {bottomPillars.map((pillar, idx) => (
          <div
            key={pillar.id}
            className={`flex items-center gap-4 ${
              idx === 0 ? 'lg:pr-8' : idx === bottomPillars.length - 1 ? 'lg:pl-8' : 'lg:px-8'
            }`}
          >
            <div className="shrink-0 p-2 text-ink">
              {renderIcon(pillar.iconName)}
            </div>
            <div>
              <h2 className="text-sm font-bold text-ink leading-tight">
                {pillar.title}
              </h2>
              <p className="text-xs text-muted mt-1 leading-snug">
                {pillar.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
