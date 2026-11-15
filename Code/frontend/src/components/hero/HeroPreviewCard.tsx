import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/base/Card';
import { Chip } from '@/components/base/Chip';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { Play, FileText, Laptop, BookOpen, Check } from 'lucide-react';

export const HeroPreviewCard: React.FC = () => {
  const navigate = useNavigate();
  const { previewCard } = SITE_CONTENT.home;

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-3.5 h-3.5 fill-ink text-ink shrink-0" />;
      case 'doc':
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" />;
      case 'course':
        return <Laptop className="w-3.5 h-3.5 text-ink shrink-0" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" />;
    }
  };

  return (
    <div className="relative w-full max-w-[420px] mx-auto select-none">
      
      {/* Three Coral Accent Rays radiating from top-left */}
      <div className="absolute -top-7 left-8 flex items-center gap-1.5 z-20 pointer-events-none" aria-hidden="true">
        <span className="w-1 h-4 bg-accent rounded-full transform -rotate-30 origin-bottom" />
        <span className="w-1 h-5 bg-accent rounded-full transform -rotate-10 origin-bottom" />
        <span className="w-1 h-4 bg-accent rounded-full transform rotate-15 origin-bottom" />
      </div>

      {/* Background Tilted "Job Description" Card */}
      <div
        className="absolute top-2 -right-4 sm:-right-8 w-[260px] sm:w-[280px] bg-paper/95 rounded-2xl border border-rule/70 p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] transform rotate-[10deg] pointer-events-none z-0 backdrop-blur-xs transition-transform duration-300 hover:rotate-[12deg]"
        aria-hidden="true"
      >
        <div className="font-display font-bold text-xs text-neutral-800 mb-3 tracking-tight">
          {previewCard.backgroundCard.title}
        </div>
        <div className="space-y-2 mb-6">
          <div className="h-2 w-4/5 bg-neutral-200/90 rounded-full" />
          <div className="h-2 w-full bg-neutral-200/80 rounded-full" />
          <div className="h-2 w-3/4 bg-neutral-200/80 rounded-full" />
          <div className="h-2 w-2/3 bg-neutral-200/70 rounded-full" />
        </div>

        {/* Curved Hand-drawn style arrow pointing towards the match score */}
        <div className="text-ink pl-1">
          <svg
            width="44"
            height="36"
            viewBox="0 0 44 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transform -rotate-6"
          >
            <path
              d="M38 4C30 5 12 12 8 26"
              stroke="#0A0A0A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M16 22L8 26L7 18"
              stroke="#0A0A0A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Foreground Main Match Score Product Preview Card */}
      <Card
        className="relative z-10 bg-paper rounded-[24px] border border-rule/80 p-6 sm:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] transition-all duration-200"
      >
        {/* Top Header: Match Score + 87% + Green Ring Gauge */}
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-[13px] font-semibold text-neutral-700 block tracking-tight">
              {previewCard.cardTitle}
            </span>
            <div className="text-4xl sm:text-[44px] font-display font-extrabold text-ink tracking-[-0.03em] leading-none mt-1">
              {previewCard.scoreValue}
              <span className="text-2xl font-bold text-ink">{previewCard.scoreUnit}</span>
            </div>
          </div>

          <div className="shrink-0">
            <ScoreGauge
              score={previewCard.scoreValue}
              size={64}
              strokeWidth={7}
            />
          </div>
        </div>

        {/* Strong Match Pill Chip */}
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF7F0] text-ok text-xs font-semibold select-none">
            <span className="w-3.5 h-3.5 rounded-full bg-ok text-paper flex items-center justify-center">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </span>
            <span>{previewCard.verdictChip.text}</span>
          </span>
        </div>

        {/* Divider */}
        <div className="border-b border-rule my-4" />

        {/* Skill Gaps Section */}
        <div className="mb-4">
          <h2 className="text-xs font-bold text-neutral-800 tracking-tight mb-2.5">
            {previewCard.skillGapsTitle}
          </h2>
          <div className="flex flex-wrap gap-2">
            {previewCard.skillGapChips.map((skill) => (
              <Chip key={skill} variant="skill" size="sm" className="bg-accent-soft text-ink font-medium px-3 py-1">
                {skill}
              </Chip>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-b border-rule my-4" />

        {/* Recommended Resources Section */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-800 tracking-tight mb-2.5">
            <BookOpen className="w-3.5 h-3.5 text-neutral-700" />
            <span>{previewCard.recommendedResourcesTitle}</span>
          </div>

          <div className="space-y-2">
            {previewCard.resources.map((res) => (
              <div
                key={res.title}
                className="flex items-center justify-between text-xs py-0.5 group cursor-pointer"
                onClick={() => navigate(ROUTES.REPORT('demo-report-01'))}
              >
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="p-1 rounded bg-mist group-hover:bg-accent-soft transition-colors">
                    {getResourceIcon(res.type)}
                  </span>
                  <span className="truncate font-medium text-neutral-700 group-hover:text-ink transition-colors">
                    {res.title}
                  </span>
                </div>
                <span className="text-[11px] text-muted shrink-0 font-normal">
                  {res.meta}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-b border-rule my-4" />

        {/* Card Footer: View Full Report Link */}
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => navigate(ROUTES.REPORT('demo-report-01'))}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-neutral-800 hover:text-accent transition-colors cursor-pointer py-1"
          >
            <span>{previewCard.footerCta}</span>
          </button>
        </div>
      </Card>
    </div>
  );
};
