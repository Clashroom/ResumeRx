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
        return <Play className="w-3 h-3 fill-ink text-ink shrink-0" />;
      case 'doc':
        return <FileText className="w-3 h-3 text-ink shrink-0" />;
      case 'course':
        return <Laptop className="w-3 h-3 text-ink shrink-0" />;
      default:
        return <FileText className="w-3 h-3 text-ink shrink-0" />;
    }
  };

  return (
    <div className="relative w-full max-w-[310px] sm:max-w-[455px] mx-auto lg:ml-auto lg:mr-0 sm:pr-[148px] select-none group/deck">
      
      {/* Three Coral Accent Rays radiating from top-left */}
      <div
        className="absolute -top-5 left-6 flex items-center gap-1 z-20 pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/deck:-translate-y-1 group-hover/deck:-translate-x-0.5 group-hover/deck:scale-110 motion-reduce:transition-none motion-reduce:transform-none"
        aria-hidden="true"
      >
        <span className="w-0.5 h-3 bg-accent rounded-full transform -rotate-30 origin-bottom" />
        <span className="w-0.5 h-4 bg-accent rounded-full transform -rotate-10 origin-bottom" />
        <span className="w-0.5 h-3 bg-accent rounded-full transform rotate-15 origin-bottom" />
      </div>

      {/* Background Tilted "Job Description" Card — tall vertical document proportions with matching hover animation */}
      <div className="hidden sm:block absolute top-2 right-0 w-[196px] z-0 animate-jd-card">
        <div
          role="button"
          tabIndex={0}
          onClick={() => navigate(ROUTES.ANALYZE)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate(ROUTES.ANALYZE);
            }
          }}
          aria-label={previewCard.backgroundCard.arrowAriaLabel}
          className="w-full min-h-[272px] flex flex-col justify-between bg-paper rounded-[18px] border border-neutral-300/90 pl-7 pr-4 py-5 shadow-[0_12px_30px_rgba(0,0,0,0.09)] transform rotate-[9deg] cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/deck:translate-x-2 group-hover/deck:-translate-y-1 group-hover/deck:rotate-[11deg] hover:!translate-x-3 hover:!-translate-y-2 hover:!rotate-[7deg] hover:!scale-[1.02] hover:shadow-[0_20px_48px_rgba(0,0,0,0.13)] hover:border-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:transform-none"
        >
          <div>
            {/* Document Header */}
            <div className="flex items-center gap-1.5 mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <span className="font-display font-bold text-[12px] text-ink tracking-tight whitespace-nowrap">
                {previewCard.backgroundCard.title}
              </span>
            </div>

            {/* Section 1: Role Overview lines */}
            <div className="space-y-2 mb-4">
              <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
              <div className="h-1.5 w-4/5 bg-accent/25 rounded-full" />
              <div className="h-1.5 w-11/12 bg-neutral-200 rounded-full" />
              <div className="h-1.5 w-2/3 bg-neutral-200/80 rounded-full" />
            </div>

            {/* Subtle document section divider */}
            <div className="border-b border-rule/80 my-3.5" />

            {/* Section 2: Requirements bullet lines */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                <div className="h-1.5 w-5/6 bg-accent/25 rounded-full" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                <div className="h-1.5 w-3/4 bg-neutral-200/80 rounded-full" />
              </div>
            </div>
          </div>

          {/* Curved Hand-drawn style arrow pointing towards the match score */}
          <div className="text-ink -ml-1 pt-1">
            <svg
              width="38"
              height="28"
              viewBox="0 0 44 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transform -rotate-6"
            >
              <path
                d="M38 4C30 5 12 12 8 26"
                stroke="#0A0A0A"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M16 22L8 26L7 18"
                stroke="#0A0A0A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Foreground Main Match Score Product Preview Card — with entrance + spring hover animation */}
      <div className="relative z-10 w-full max-w-[308px] animate-hero-card">
        <Card
          className="group/match bg-paper rounded-[20px] border border-rule/90 p-4 sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_48px_rgba(0,0,0,0.11)] hover:border-neutral-300 motion-reduce:transition-none motion-reduce:transform-none"
        >
          {/* Top Header: Match Score + 87% + Green Ring Gauge */}
          <div className="flex items-center justify-between mb-1.5">
            <div>
              <span className="text-[11px] font-semibold text-neutral-600 block tracking-tight">
                {previewCard.cardTitle}
              </span>
              <div className="text-3xl sm:text-[34px] font-display font-extrabold text-ink tracking-tight leading-none mt-0.5">
                {previewCard.scoreValue}
                <span className="text-xl font-bold text-ink">{previewCard.scoreUnit}</span>
              </div>
            </div>

            <div className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/match:scale-105 motion-reduce:transition-none motion-reduce:transform-none">
              <ScoreGauge
                score={previewCard.scoreValue}
                size={48}
                strokeWidth={5.5}
              />
            </div>
          </div>

          {/* Strong Match Pill Chip */}
          <div className="mb-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EBF7F0] text-ok text-[10.5px] font-semibold select-none">
              <span className="w-3 h-3 rounded-full bg-ok text-paper flex items-center justify-center">
                <Check className="w-2 h-2 stroke-[3]" />
              </span>
              <span>{previewCard.verdictChip.text}</span>
            </span>
          </div>

          {/* Hairline Divider */}
          <div className="border-b border-rule my-2.5" />

          {/* Skill Gaps Section */}
          <div className="mb-2.5">
            <h2 className="text-[11px] font-bold text-neutral-800 tracking-tight mb-1.5">
              {previewCard.skillGapsTitle}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {previewCard.skillGapChips.map((skill) => (
                <Chip
                  key={skill}
                  variant="skill"
                  size="sm"
                  className="bg-accent-soft text-ink text-[10px] font-medium px-2 py-0.5 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                >
                  {skill}
                </Chip>
              ))}
            </div>
          </div>

          {/* Hairline Divider */}
          <div className="border-b border-rule my-2.5" />

          {/* Recommended Resources Section */}
          <div className="mb-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-neutral-800 tracking-tight mb-1.5">
              <BookOpen className="w-3 h-3 text-neutral-700" />
              <span>{previewCard.recommendedResourcesTitle}</span>
            </div>

            <div className="space-y-1.5">
              {previewCard.resources.map((res) => (
                <div
                  key={res.title}
                  className="flex items-center justify-between text-[11px] py-0.5 group cursor-pointer"
                  onClick={() => navigate(ROUTES.REPORT('demo-report-01'))}
                >
                  <div className="flex items-center gap-1.5 truncate pr-2">
                    <span className="p-0.5 rounded bg-mist text-ink group-hover:bg-accent-soft transition-colors">
                      {getResourceIcon(res.type)}
                    </span>
                    <span className="truncate font-medium text-neutral-700 group-hover:text-ink transition-colors">
                      {res.title}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted shrink-0 font-normal">
                    {res.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hairline Divider */}
          <div className="border-b border-rule my-2.5" />

          {/* Card Footer: View Full Report Link */}
          <div className="text-center pt-0.5">
            <button
              type="button"
              onClick={() => navigate(ROUTES.REPORT('demo-report-01'))}
              className="inline-flex items-center justify-center gap-1 text-[11px] font-semibold text-neutral-800 hover:text-accent transition-colors cursor-pointer"
            >
              <span>{previewCard.footerCta}</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};
