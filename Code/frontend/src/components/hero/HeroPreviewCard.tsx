import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { Chip } from '@/components/base/Chip';
import { SkillChipsOverflow } from '@/components/base/SkillChipsOverflow';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { Play, FileText, GraduationCap, BookOpen } from 'lucide-react';

const ReflectiveCard = lazy(() => import('@/components/ui/ReflectiveCard'));

export const HeroPreviewCard: React.FC = () => {
  const { previewCard } = SITE_CONTENT.home;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-3 h-3 fill-ink text-ink shrink-0" aria-hidden="true" />;
      case 'doc':
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" aria-hidden="true" />;
      case 'course':
        return <GraduationCap className="w-3.5 h-3.5 text-ink shrink-0" aria-hidden="true" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" aria-hidden="true" />;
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

      {/* Background Tilted "Job Description" Document Card — purely decorative */}
      <div className="hidden sm:block absolute top-10 right-0 w-[192px] z-0" aria-hidden="true">
        <div className="transform rotate-[13deg] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-[10deg] motion-reduce:transition-none motion-reduce:transform-none">
          <Suspense
            fallback={
              <div className="rounded-2xl bg-paper border border-rule shadow-md px-4 pt-4 pb-5 min-h-[168px]" />
            }
          >
            <ReflectiveCard
              theme="light"
              webcam={false}
              tint="#ffffff"
              metalness={0.35}
              roughness={0.38}
              blurStrength={4}
              shine={0.6}
              glare={0.28}
              grayscale={1}
              warp={0.3}
              warpScale={1}
              bevel={3}
              tiltStrength={8}
              radius={16}
              width="100%"
              height="auto"
              enableTilt={!prefersReducedMotion}
            intro
            contentClassName="min-h-[268px] justify-between pl-6 pr-5 py-5"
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
                aria-hidden="true"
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
            </ReflectiveCard>
          </Suspense>
        </div>
      </div>

      {/* Foreground Main Match Score Product Preview Card (descaled & overlapping JD card) */}
      <div className="relative z-10 w-full max-w-[292px]">
        <Suspense
          fallback={
            <div className="rounded-[18px] bg-paper border border-rule shadow-md min-h-[340px] p-4 sm:p-5" />
          }
        >
          <ReflectiveCard
            theme="light"
            webcam={false}
            tint="#ffffff"
            metalness={0.35}
            roughness={0.38}
            blurStrength={4}
            shine={0.6}
            glare={0.28}
            grayscale={1}
            warp={0.3}
            warpScale={1}
            bevel={3}
            tiltStrength={8}
            radius={18}
            width="100%"
            height="auto"
            enableTilt={!prefersReducedMotion}
            intro={!prefersReducedMotion}
            contentClassName="p-4 sm:p-5"
          >
          {/* Top Header: Match Score + 81% + Strong Match chip on left, Green Ring on right */}
          <div className="flex items-start justify-between gap-2.5">
            <div>
              <span className="text-[12px] font-bold text-ink block tracking-tight">
                {previewCard.cardTitle}
              </span>
              <div className="text-[36px] font-display font-extrabold text-ink tracking-[-0.03em] leading-none mt-1 tabular-nums">
                {previewCard.scoreValue}
                <span className="text-[30px] font-bold text-ink">{previewCard.scoreUnit}</span>
              </div>

              {/* Strong Match Pill Chip */}
              <div className="mt-2.5">
                <Chip variant="status" status="matched" size="sm">
                  {previewCard.verdictChip.text}
                </Chip>
              </div>
            </div>

            <div className="shrink-0 pt-0.5">
              <ScoreGauge
                decorative
                score={previewCard.scoreValue}
                size={68}
                strokeWidth={8}
              />
            </div>
          </div>

          {/* Hairline Divider */}
          <div className="border-b border-rule my-3" />

          {/* Skill Gaps Section — responsive wrapping + 2-line clamp with (...) button */}
          <div>
            <p className="text-xs font-bold text-ink tracking-tight mb-1.5">
              {previewCard.skillGapsTitle}
            </p>
            <SkillChipsOverflow
              skills={previewCard.skillGapChips}
              maxLines={2}
            />
          </div>

          {/* Recommended Resources Section */}
          <div className="mt-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-ink tracking-tight mb-2">
              <BookOpen className="w-3.5 h-3.5 text-ink stroke-[2]" aria-hidden="true" />
              <span>{previewCard.recommendedResourcesTitle}</span>
            </div>

            <div className="space-y-1.5">
              {previewCard.resources.map((res) => (
                <div
                  key={res.title}
                  className="flex items-center justify-between text-xs py-0.5"
                >
                  <div className="flex items-center gap-1.5 truncate pr-2">
                    <span className="w-3.5 flex items-center justify-center shrink-0">
                      {getResourceIcon(res.type)}
                    </span>
                    <span className="truncate font-medium text-ink/90">
                      {res.title}
                    </span>
                  </div>
                  <span className="text-xs text-ink-muted shrink-0 font-normal">
                    {res.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card Footer: Accessible link to interactive sample report */}
          <div className="mt-3 pt-2 border-t border-rule flex items-center justify-between text-xs">
            <span className="text-ink-muted">Sample diagnostic</span>
            <Link
              to={ROUTES.REPORT('demo-report-01')}
              className="min-h-[44px] -my-2 inline-flex items-center font-semibold text-accent hover:underline rounded px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {previewCard.footerCta}
            </Link>
          </div>
          </ReflectiveCard>
        </Suspense>
      </div>
    </div>
  );
};
