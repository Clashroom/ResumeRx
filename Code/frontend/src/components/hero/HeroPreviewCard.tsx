import React, { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Chip } from '@/components/base/Chip';
import { SkillChipsOverflow } from '@/components/base/SkillChipsOverflow';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { SWISS_EASE } from '@/utils/motion';
import { Play, FileText, GraduationCap, BookOpen } from 'lucide-react';

const ReflectiveCard = lazy(() => import('@/components/ui/ReflectiveCard'));

const JD_PRIMARY_BARS = ['w-full', 'w-11/12', 'w-full', 'w-3/4'] as const;
const JD_SECONDARY_BARS = ['w-5/6', 'w-2/3'] as const;

export const HeroPreviewCard: React.FC = () => {
  const { previewCard } = SITE_CONTENT.home;
  const prefersReducedMotion = Boolean(useReducedMotion());
  const targetScore = previewCard.scoreValue;

  const [animatedScore, setAnimatedScore] = useState(0);
  const [animatedRingScore, setAnimatedRingScore] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    const startDelayMs = 360;
    const countDurationMs = 720;

    const timerId = window.setTimeout(() => {
      setAnimatedRingScore(targetScore);
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / countDurationMs);
        // Ease-out cubic matching ScoreGauge's ease-out stroke sweep
        const eased = 1 - Math.pow(1 - progress, 3);
        setAnimatedScore(Math.round(eased * targetScore));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    }, startDelayMs);

    return () => {
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, targetScore]);

  const displayScore = prefersReducedMotion ? targetScore : animatedScore;
  const ringScore = prefersReducedMotion ? targetScore : animatedRingScore;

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
      {/* Three Blue Accent Rays radiating outward from top-left as Match Score locks in */}
      <div
        className="absolute -top-5 -left-5 z-20 pointer-events-none transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/deck:-translate-x-0.5 group-hover/deck:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
        aria-hidden="true"
      >
        <svg width="34" height="34" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M31 15L29 4"
            stroke="#2B56D2"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.26, delay: 0.98, ease: SWISS_EASE }}
          />
          <motion.path
            d="M23 19L16 10"
            stroke="#2B56D2"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.26, delay: 1.03, ease: SWISS_EASE }}
          />
          <motion.path
            d="M18 27L7 23"
            stroke="#2B56D2"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.26, delay: 1.08, ease: SWISS_EASE }}
          />
        </svg>
      </div>

      {/* Background Tilted "Job Description" Document Card — slides out & performs optical scan */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: -32, y: 14, rotate: 4 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 13 }}
        transition={{ duration: 0.62, delay: 0.16, ease: SWISS_EASE }}
        className="hidden sm:block absolute top-10 right-0 w-[192px] z-0"
        aria-hidden="true"
      >
        <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-[3deg] motion-reduce:transition-none motion-reduce:transform-none">
          <Suspense
            fallback={
              <div className="rounded-2xl bg-paper border border-rule shadow-md px-6 pt-5 pb-5 min-h-[268px]" />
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
              intro={!prefersReducedMotion}
              contentClassName="min-h-[268px] justify-between pl-6 pr-5 py-5"
            >
              <div className="relative">
                {/* Document Header */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.24, ease: SWISS_EASE }}
                  className="font-display font-bold text-[12.5px] text-ink tracking-tight mb-4 whitespace-nowrap"
                >
                  {previewCard.backgroundCard.title}
                </motion.div>

                {/* Optical Diagnostic Scan Beam sweeping across JD lines */}
                {!prefersReducedMotion && (
                  <motion.div
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: [24, 114], opacity: [0, 0.95, 0.95, 0] }}
                    transition={{
                      duration: 0.62,
                      delay: 0.34,
                      ease: 'easeInOut',
                      times: [0, 0.15, 0.85, 1],
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-accent"
                  />
                )}

                {/* Clean horizontal document bars drawn left-to-right */}
                <div className="space-y-2.5 mb-5">
                  {JD_PRIMARY_BARS.map((widthClass, idx) => (
                    <motion.div
                      key={idx}
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.34, delay: 0.26 + idx * 0.045, ease: SWISS_EASE }}
                      style={{ transformOrigin: '0% 50%' }}
                      className={`h-[5px] ${widthClass} bg-[#E3E4E6] rounded-full`}
                    />
                  ))}
                </div>

                {/* Secondary paragraph lines */}
                <div className="space-y-2.5">
                  {JD_SECONDARY_BARS.map((widthClass, idx) => (
                    <motion.div
                      key={idx}
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.34, delay: 0.44 + idx * 0.045, ease: SWISS_EASE }}
                      style={{ transformOrigin: '0% 50%' }}
                      className={`h-[5px] ${widthClass} bg-[#ECEEEF] rounded-full`}
                    />
                  ))}
                </div>
              </div>

              {/* Sleek curved black arrow drawing toward the Match Score card */}
              <div className="text-ink w-fit ml-auto mr-5 pt-2">
                <svg
                  width="52"
                  height="40"
                  viewBox="0 0 54 44"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M44 6C42 18 30 30 10 34"
                    stroke="#0A0A0A"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.36, delay: 0.56, ease: SWISS_EASE }}
                  />
                  <motion.path
                    d="M17 27L9 34L17 39"
                    stroke="#0A0A0A"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.22, delay: 0.86, ease: SWISS_EASE }}
                  />
                </svg>
              </div>
            </ReflectiveCard>
          </Suspense>
        </div>
      </motion.div>

      {/* Foreground Main Match Score Product Preview Card */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.22, ease: SWISS_EASE }}
        className="relative z-10 w-full max-w-[292px]"
      >
        <Suspense
          fallback={
            <div className="rounded-[18px] bg-paper border border-rule shadow-md min-h-[340px] p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="space-y-2.5">
                  <div className="h-3 w-20 rounded-full bg-surface animate-pulse motion-reduce:animate-none" />
                  <div className="h-9 w-24 rounded-lg bg-surface animate-pulse motion-reduce:animate-none" />
                  <div className="h-5 w-28 rounded-full bg-surface animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="w-[68px] h-[68px] rounded-full border-[8px] border-surface" />
              </div>
              <div className="space-y-2.5 pt-4">
                <div className="h-3 w-24 rounded-full bg-surface" />
                <div className="h-6 w-full rounded-full bg-surface" />
              </div>
              <div className="space-y-2 pt-4">
                <div className="h-3 w-36 rounded-full bg-surface" />
                <div className="h-3 w-full rounded-full bg-surface" />
                <div className="h-3 w-5/6 rounded-full bg-surface" />
              </div>
            </div>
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
            {/* Top Header: Match Score + animated 0% -> 81% + Strong Match chip on left, Green Ring on right */}
            <div className="flex items-start justify-between gap-2.5">
              <div>
                <span className="text-[12px] font-bold text-ink block tracking-tight">
                  {previewCard.cardTitle}
                </span>
                <div className="text-[36px] font-display font-extrabold text-ink tracking-[-0.03em] leading-none mt-1 tabular-nums">
                  {displayScore}
                  <span className="text-[30px] font-bold text-ink">{previewCard.scoreUnit}</span>
                </div>

                {/* Strong Match Pill Chip — fixed container height prevents layout jump */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.32, delay: 0.88, ease: SWISS_EASE }}
                  className="mt-2.5"
                >
                  <Chip variant="status" status="matched" size="sm">
                    {previewCard.verdictChip.text}
                  </Chip>
                </motion.div>
              </div>

              <div className="shrink-0 pt-0.5">
                <ScoreGauge
                  decorative
                  score={ringScore}
                  size={68}
                  strokeWidth={8}
                />
              </div>
            </div>

            {/* Hairline Divider */}
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.42, delay: 0.56, ease: SWISS_EASE }}
              style={{ transformOrigin: '0% 50%' }}
              className="border-b border-rule my-3"
            />

            {/* Skill Gaps Section */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.64, ease: SWISS_EASE }}
            >
              <p className="text-xs font-bold text-ink tracking-tight mb-1.5">
                {previewCard.skillGapsTitle}
              </p>
              <SkillChipsOverflow
                skills={previewCard.skillGapChips}
                maxLines={2}
              />
            </motion.div>

            {/* Recommended Resources Section */}
            <div className="mt-3">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.32, delay: 0.74, ease: SWISS_EASE }}
                className="flex items-center gap-1.5 text-xs font-bold text-ink tracking-tight mb-2"
              >
                <BookOpen className="w-3.5 h-3.5 text-ink stroke-[2]" aria-hidden="true" />
                <span>{previewCard.recommendedResourcesTitle}</span>
              </motion.div>

              <div className="space-y-1.5">
                {previewCard.resources.map((res, idx) => (
                  <motion.div
                    key={res.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.34, delay: 0.78 + idx * 0.065, ease: SWISS_EASE }}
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
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Card Footer: Accessible link to interactive sample report */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.34, delay: 0.96, ease: SWISS_EASE }}
              className="mt-3 pt-2 border-t border-rule flex items-center justify-between text-xs"
            >
              <span className="text-ink-muted">Sample diagnostic</span>
              <Link
                to={ROUTES.REPORT('demo-report-01')}
                className="min-h-[44px] -my-2 inline-flex items-center font-semibold text-accent hover:underline rounded px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {previewCard.footerCta}
              </Link>
            </motion.div>
          </ReflectiveCard>
        </Suspense>
      </motion.div>
    </div>
  );
};
