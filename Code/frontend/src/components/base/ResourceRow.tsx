import React from 'react';
import {
  Play,
  FileText,
  GraduationCap,
  Laptop,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import type { Resource } from '@/types/schema';
import { cn } from '@/utils/cn';

interface ResourceRowProps {
  resource: Resource;
  showSkillTag?: boolean;
  className?: string;
}

export const ResourceRow: React.FC<ResourceRowProps> = ({
  resource,
  showSkillTag = true,
  className,
}) => {
  const renderTypeIcon = () => {
    switch (resource.format) {
      case 'video':
        return <Play className="w-4 h-4 fill-ink text-ink shrink-0" aria-hidden="true" />;
      case 'doc':
        return <FileText className="w-4 h-4 text-ink stroke-[1.6] shrink-0" aria-hidden="true" />;
      case 'course':
        return <GraduationCap className="w-4 h-4 text-ink stroke-[1.6] shrink-0" aria-hidden="true" />;
      case 'practice':
      case 'interactive':
        return <Laptop className="w-4 h-4 text-ink stroke-[1.6] shrink-0" aria-hidden="true" />;
      default:
        return <FileText className="w-4 h-4 text-ink stroke-[1.6] shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-paper border border-rule break-inside-avoid',
        'hover:bg-accent-soft/45 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        className
      )}
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center shrink-0 mt-0.5">
          {renderTypeIcon()}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base font-semibold text-ink group-hover:text-accent transition-colors">
              {resource.title}
            </span>
            {resource.is_free && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                Free
              </span>
            )}
          </div>

          {resource.description && (
            <p className="text-sm text-ink-muted mt-1 line-clamp-2">
              {resource.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted mt-1.5">
            {showSkillTag && (
              <span className="font-medium text-ink">{resource.skill}</span>
            )}
            {resource.provider && <span>{resource.provider}</span>}
            <span className="capitalize">{resource.level}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
              {resource.estimated_hours}
            </span>
            {resource.last_verified && (
              <span>Verified {resource.last_verified}</span>
            )}
          </div>
        </div>
      </div>

      <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent shrink-0 sm:pl-4">
        <span>Open</span>
        <span className="sr-only"> (opens in new tab)</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" aria-hidden="true" />
      </span>
    </a>
  );
};
