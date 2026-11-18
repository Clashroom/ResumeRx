import React from 'react';
import { SITE_CONTENT } from '@/config/content';
import { BarChart2, Puzzle, BookOpen, Lightbulb } from 'lucide-react';

export const FeaturePillars: React.FC = () => {
  const { bottomPillars } = SITE_CONTENT.home;

  const renderIcon = (name: string) => {
    const iconProps = { className: 'w-4.5 h-4.5 text-ink stroke-[1.75]' };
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
    <div className="w-full hairline-t py-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-rule">
        {bottomPillars.map((pillar, idx) => (
          <div
            key={pillar.id}
            className={`flex items-center gap-3 ${
              idx === 0 ? 'lg:pr-6' : idx === bottomPillars.length - 1 ? 'lg:pl-6' : 'lg:px-6'
            }`}
          >
            <div className="shrink-0 p-1.5 rounded-md bg-mist/80 text-ink">
              {renderIcon(pillar.iconName)}
            </div>
            <div>
              <h2 className="text-[12px] font-bold text-ink leading-tight">
                {pillar.title}
              </h2>
              <p className="text-[10.5px] text-neutral-500 mt-0.5 leading-snug">
                {pillar.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
