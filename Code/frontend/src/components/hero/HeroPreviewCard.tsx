import React from 'react';
import { Card } from '@/components/base/Card';
import { SkillChipsOverflow } from '@/components/base/SkillChipsOverflow';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { SITE_CONTENT } from '@/config/content';
import { Play, FileText, Laptop, BookOpen, Check } from 'lucide-react';

export const HeroPreviewCard: React.FC = () => {
  const { previewCard } = SITE_CONTENT.home;

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-3 h-3 fill-ink text-ink shrink-0" />;
      case 'doc':
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" />;
      case 'course':
        return <Laptop className="w-3.5 h-3.5 text-ink shrink-0" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" />;
    }
  };

  return (
    <div className="relative w-full max-w-[292px] sm:max-w-[442px] mx-auto lg:ml-auto lg:mr-0 sm:pr-[150px] select-none group/deck">
      
      {/* Three Blue Accent Rays radiating outward from top-left of Match Score card */}
      <div
        className="absolute -top-5 -left-5 z-20 pointer-events-none transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/deck:-translate-x-0.5 group-hover/deck:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
        aria-hidden="true"
      >
        <svg width="34" height="34" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M29 4L31 15" stroke="#2B56D2" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M16 10L23 19" stroke="#2B56D2" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M7 23L18 27" stroke="#2B56D2" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      </div>

      {/* Background Tilted "Job Description" Document Card — partially overlapped on the left by the Match Score card */}
      <div className="hidden sm:block absolute top-10 right-0 w-[192px] z-0 animate-jd-card">
        <div
          className="w-full min-h-[268px] flex flex-col justify-between bg-paper rounded-[16px] border border-neutral-200/80 pl-6 pr-5 py-5 shadow-[0_14px_34px_rgba(0,0,0,0.09)] transform rotate-[13deg] transition-colors duration-150 ease-out hover:border-accent/40 motion-reduce:transition-none motion-reduce:transform-none"
        >
          <div>
            {/* Document Header */}
            <div className="font-display font-bold text-[12.5px] text-ink tracking-tight mb-4 whitespace-nowrap">
              {previewCard.backgroundCard.title}
            </div>

            {/* Clean horizontal document bars */}
            <div className="space-y-2.5 mb-5">
              <div className="h-[5px] w-full bg-[#E3E4E6] rounded-full" />
              <div className="h-[5px] w-11/12 bg-[#E3E4E6] rounded-full" />
              <div className="h-[5px] w-full bg-[#E3E4E6] rounded-full" />
              <div className="h-[5px] w-3/4 bg-[#E3E4E6] rounded-full" />
            </div>

            {/* Secondary paragraph lines for vertical document proportions */}
            <div className="space-y-2.5">
              <div className="h-[5px] w-5/6 bg-[#ECEEEF] rounded-full" />
              <div className="h-[5px] w-2/3 bg-[#ECEEEF] rounded-full" />
            </div>
          </div>

          {/* Sleek curved black arrow fully visible pointing left toward the Match Score card */}
          <div className="text-ink w-fit ml-auto mr-5 pt-2">
            <svg
              width="52"
              height="40"
              viewBox="0 0 54 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M44 6C42 18 30 30 10 34"
                stroke="#0A0A0A"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M17 27L9 34L17 39"
                stroke="#0A0A0A"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Foreground Main Match Score Product Preview Card (descaled & overlapping JD card) */}
      <div className="relative z-10 w-full max-w-[292px] animate-hero-card">
        <Card
          className="group/match bg-paper rounded-[18px] border border-neutral-200/75 p-4 sm:p-5 shadow-[0_14px_42px_rgba(0,0,0,0.08)] transition-colors duration-150 ease-out hover:border-accent/45 motion-reduce:transition-none"
        >
          {/* Top Header: Match Score + 87% + Strong Match chip on left, Green Ring on right */}
          <div className="flex items-start justify-between gap-2.5">
            <div>
              <span className="text-[12px] font-bold text-ink block tracking-tight">
                {previewCard.cardTitle}
              </span>
              <div className="text-[36px] font-display font-extrabold text-ink tracking-[-0.03em] leading-none mt-1">
                {previewCard.scoreValue}
                <span className="text-[30px] font-bold text-ink">{previewCard.scoreUnit}</span>
              </div>

              {/* Strong Match Pill Chip */}
              <div className="mt-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DCF4E7] text-[#1D7F52] text-[10.5px] font-semibold select-none">
                  <span className="w-3 h-3 rounded-full bg-ok text-paper flex items-center justify-center shrink-0">
                    <Check className="w-2 h-2 stroke-[3]" />
                  </span>
                  <span>{previewCard.verdictChip.text}</span>
                </span>
              </div>
            </div>

            <div className="shrink-0 pt-0.5">
              <ScoreGauge
                score={previewCard.scoreValue}
                size={68}
                strokeWidth={8}
              />
            </div>
          </div>

          {/* Hairline Divider */}
          <div className="border-b border-neutral-100 my-3" />

          {/* Skill Gaps Section — responsive wrapping + 2-line clamp with (...) button */}
          <div>
            <h2 className="text-[12px] font-bold text-ink tracking-tight mb-1.5">
              {previewCard.skillGapsTitle}
            </h2>
            <SkillChipsOverflow
              skills={previewCard.skillGapChips}
              maxLines={2}
            />
          </div>

          {/* Recommended Resources Section */}
          <div className="mt-3">
            <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-ink tracking-tight mb-2">
              <BookOpen className="w-3.5 h-3.5 text-ink stroke-[2]" />
              <span>{previewCard.recommendedResourcesTitle}</span>
            </div>

            <div className="space-y-1.5">
              {previewCard.resources.map((res) => (
                <div
                  key={res.title}
                  className="flex items-center justify-between text-[11px] py-0.5 group"
                >
                  <div className="flex items-center gap-1.5 truncate pr-2">
                    <span className="w-3.5 flex items-center justify-center shrink-0">
                      {getResourceIcon(res.type)}
                    </span>
                    <span className="truncate font-medium text-neutral-700 group-hover:text-ink transition-colors">
                      {res.title}
                    </span>
                  </div>
                  <span className="text-[10px] text-neutral-400 shrink-0 font-normal">
                    {res.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card Footer: Non-clickable preview pill */}
          <div className="mt-3">
            <div className="w-full py-1.5 px-4 rounded-full bg-[#F3F4F5] hover:bg-[#E9EBEE] text-ink text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-colors">
              <span>{previewCard.footerCta}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
