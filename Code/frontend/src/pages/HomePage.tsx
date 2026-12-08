import React, { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { HeroPreviewCard } from '@/components/hero/HeroPreviewCard';
import { FeaturePillars } from '@/components/hero/FeaturePillars';
import { HeroGraphic, HeroBottomLeftAccent, HeroBottomRightAccent } from '@/components/hero/HeroGraphic';
import TechText from '@/components/ui/TechText';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { SWISS_EASE } from '@/utils/motion';

const PatternWaves = lazy(() => import('@/components/ui/PatternWaves'));
const LandingSections = lazy(() =>
  import('@/components/landing/LandingSections').then((m) => ({ default: m.LandingSections }))
);

const GitHubCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627 0.297 12 0.297z" />
  </svg>
);

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { home } = SITE_CONTENT;

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink relative overflow-x-clip">
      {/* Top Diagnostic Calibration Progress Line — sweeps across & fades out once hero settles */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{
            scaleX: { duration: 1.05, ease: SWISS_EASE },
            opacity: { duration: 0.35, delay: 1.05, ease: 'easeOut' },
          }}
          style={{ transformOrigin: '0% 50%' }}
          className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[2.5px] bg-accent no-print"
        />
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-ink focus:text-paper focus:text-sm focus:font-semibold focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Skip to main content
      </a>

      {/* Top-right Swiss diagonal capsule spanning seamlessly behind Navbar & Hero */}
      <HeroGraphic />

      {/* Top Navbar (no outer stacking context so bottom hairline sits behind HeroGraphic at z-[5]) */}
      <Navbar />

      <main id="main-content" tabIndex={-1} className="relative flex-1 flex flex-col focus:outline-none">
        {/* First-Viewport Hero Content Container */}
        <div className="relative min-h-[calc(100vh-84px)] flex flex-col justify-between overflow-x-clip">
          <HeroBottomRightAccent />
          {/* Main Hero Grid (between Navbar topbar and bottom FeaturePillars) */}
          <section className="relative flex-1 flex items-center py-4 sm:py-5 overflow-hidden">
            {/* Interactive PatternWaves background behind hero text & preview cards */}
            <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
              <Suspense fallback={null}>
                <PatternWaves
                  preset="silk"
                  color="#6E87CB"
                  backgroundColor="#ffffff"
                  fade="edges"
                  interactive
                  cursorSize={50}
                  cursorStrength={0.6}
                  pattern="dot"
                  wave="silk"
                  spacing={9}
                  markSize={0.65}
                  depth={1}
                  light={0}
                  shine={1.05}
                  contrast={1.4}
                  speed={0.75}
                  scale={1}
                  direction={20}
                  opacity={0.22}
                  fadeSize={0.6}
                  characters=".:-=+*#%@"
                  intro={!prefersReducedMotion}
                  paused={prefersReducedMotion}
                />
              </Suspense>
            </div>

            <div className="swiss-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                {/* Left 7 Columns: Typographic Hero */}
                <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pl-6 lg:pr-4 lg:-mt-0">
                  {/* Display Headline: Animated TechText ResumeRx (metrics blueprint intro) over masked tagline */}
                  <h1 className="font-display mb-4 w-full">
                    <span className="sr-only">{SITE_CONTENT.brand.name} </span>
                    <span className="hidden print:inline text-4xl font-bold text-ink">{SITE_CONTENT.brand.name}</span>
                    <span className="block relative h-[88px] sm:h-[104px] lg:h-[114px] w-full -mt-2 -mb-1 print:hidden">
                      <TechText
                        decorative
                        text={SITE_CONTENT.brand.name}
                        fontFamily="'Inter Tight', 'Inter', system-ui, sans-serif"
                        fontWeight={800}
                        fontSize={74}
                        letterSpacing={-0.035}
                        color="#0A0A0A"
                        accentColor="#2B56D2"
                        accentFrom={SITE_CONTENT.brand.namePrefix.length}
                        align="left"
                        marginX={4}
                        reveal="letter"
                        dashLength={3}
                        dashGap={2}
                        specks={0}
                        intro={prefersReducedMotion ? 'none' : 'metrics'}
                        introDuration={1.1}
                        clickKick
                        guides={false}
                        reach={200}
                        softness={0.7}
                        lineStyle="dashed"
                        strokeWidth={0.85}
                        speed={1}
                        bounce={0.4}
                        selection={false}
                        labels={false}
                        labelFontSize={8}
                        draggable
                        sweep={false}
                      />
                    </span>
                    <span className="inline-flex flex-wrap xl:flex-nowrap items-center text-[26px] sm:text-[34px] lg:text-[36px] xl:text-[40px] font-bold tracking-[-0.03em] leading-[1.14] text-ink mt-1">
                      {home.hero.headlineParts.map((part, idx) => (
                        <React.Fragment key={part}>
                          {idx > 0 && (
                            <>
                              <span className="sr-only"> </span>
                              <motion.span
                                initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                  duration: 0.28,
                                  delay: 0.2 + idx * 0.12,
                                  ease: SWISS_EASE,
                                }}
                                className="inline-block w-[7px] h-[7px] sm:w-[8px] sm:h-[8px] rounded-full bg-accent mx-2.5 sm:mx-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="sr-only"> </span>
                            </>
                          )}
                          <span className="inline-block overflow-hidden align-bottom py-0.5">
                            <motion.span
                              initial={prefersReducedMotion ? false : { y: '115%', opacity: 0 }}
                              animate={{ y: '0%', opacity: 1 }}
                              transition={{
                                duration: 0.52,
                                delay: 0.22 + idx * 0.12,
                                ease: SWISS_EASE,
                              }}
                              className="inline-block whitespace-nowrap"
                            >
                              {part}
                            </motion.span>
                          </span>
                        </React.Fragment>
                      ))}
                    </span>
                  </h1>

                  {/* Editorial 3-Line Description */}
                  <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.52, delay: 0.46, ease: SWISS_EASE }}
                    className="text-[15px] sm:text-[16px] font-medium text-ink max-w-[490px] leading-[1.58] mb-7"
                  >
                    {home.hero.description}
                  </motion.p>

                  {/* Hero CTA Row: Primary & Secondary ArrowFillButton CTAs */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.44, delay: 0.56, ease: SWISS_EASE }}
                    >
                      <ArrowFillButton
                        variant="primary"
                        btnText={home.hero.primaryCta}
                        href={ROUTES.ANALYZE}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(ROUTES.ANALYZE);
                        }}
                        aria-label={home.hero.primaryCtaAriaLabel}
                      />
                    </motion.div>

                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.44, delay: 0.64, ease: SWISS_EASE }}
                    >
                      <ArrowFillButton
                        variant="secondary"
                        btnText={home.hero.githubCta}
                        href={home.hero.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={home.hero.githubCtaAriaLabel}
                        circleIcon={GitHubCircleIcon}
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Right 5 Columns: Live Diagnostic Card Deck */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end mt-2 lg:mt-0 lg:pr-0">
                  <HeroPreviewCard />
                </div>
              </div>
            </div>
          </section>

          {/* Bottom 4-Column Rectangular Feature Bar */}
          <div className="relative z-10 w-full bg-paper">
            {prefersReducedMotion ? (
              <div className="w-full h-px bg-rule" aria-hidden="true" />
            ) : (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.42, ease: SWISS_EASE }}
                style={{ transformOrigin: '0% 50%' }}
                className="w-full h-px bg-rule"
                aria-hidden="true"
              />
            )}
            <FeaturePillars />
          </div>

          {/* Bottom-left blue semi-circle layered ON TOP OF the rectangular bar and bridging into the next section */}
          <HeroBottomLeftAccent />
        </div>

        {/* Below the Fold: Four steps to job-ready, Common questions, Check your match today */}
        <Suspense fallback={null}>
          <LandingSections />
        </Suspense>
      </main>

      <div className="relative z-[5]">
        <Footer />
      </div>
    </div>
  );
};
