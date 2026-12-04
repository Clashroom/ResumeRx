import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Navbar } from '@/components/layout/Navbar';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { HeroPreviewCard } from '@/components/hero/HeroPreviewCard';
import { FeaturePillars } from '@/components/hero/FeaturePillars';
import { HeroGraphic, HeroBottomLeftAccent } from '@/components/hero/HeroGraphic';
import { LandingSections } from '@/components/landing/LandingSections';
import PatternWaves from '@/components/ui/PatternWaves';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

const GitHubCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627 0.297 12 0.297z" />
  </svg>
);

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { home } = SITE_CONTENT;

  return (
    <Shell showNav={false}>
      {/* First-Viewport Hero Container: houses flat blue shapes (z-0), Navbar (z-20), Hero Grid & Bottom Strip (z-10) */}
      <div className="relative min-h-screen flex flex-col justify-between bg-paper overflow-hidden">
        {/* Flat Modern Swiss Blue Background Shapes */}
        <HeroGraphic />

        {/* Top Navbar (sits above the top-right blue band) */}
        <Navbar />

        {/* Main Hero Grid (between Navbar topbar and bottom FeaturePillars) */}
        <section className="relative flex-1 flex items-center py-4 sm:py-5 overflow-hidden">
          {/* Interactive PatternWaves background behind hero text & preview cards, bounded between Navbar and FeaturePillars */}
          <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
            <PatternWaves
              preset="silk"
              color="#7d9ceb"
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
              opacity={0.42}
              fadeSize={0.6}
              characters=".:-=+*#%@"
              intro
              paused={false}
            />
          </div>

          <div className="swiss-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              
              {/* Left 7 Columns: Typographic Hero shifted upward & pulled inward */}
              <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pl-6 lg:pr-4 lg:-mt-0">

                {/* Display Headline: Large ResumeRx over slightly smaller single-line tagline */}
                <h1 className="font-display mb-4">
                  <span className="block text-[50px] sm:text-[62px] lg:text-[68px] xl:text-[72px] font-extrabold tracking-[-0.035em] leading-[1.0] text-ink">
                    {SITE_CONTENT.brand.namePrefix}
                    <span className="text-accent">{SITE_CONTENT.brand.nameSuffix}</span>
                  </span>
                  <span className="block text-[26px] sm:text-[34px] lg:text-[38px] xl:text-[40px] font-bold tracking-[-0.03em] leading-[1.14] text-ink mt-1.5 whitespace-normal lg:whitespace-nowrap">
                    {home.hero.headline}
                  </span>
                </h1>

                {/* Editorial 3-Line Description */}
                <p className="text-[15px] sm:text-[16px] font-medium text-ink max-w-[490px] leading-[1.58] mb-7">
                  {home.hero.description}
                </p>

                {/* Hero CTA Row: Primary & Secondary ArrowFillButton CTAs */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <ArrowFillButton
                    btnText={home.hero.primaryCta}
                    href={ROUTES.ANALYZE}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(ROUTES.ANALYZE);
                    }}
                    aria-label={home.hero.primaryCtaAriaLabel}
                    bgColor="#2B56D2"
                    borderColor="#2B56D2"
                    textColor="#FFFFFF"
                    fillBgColor="#FFFFFF"
                    fillTextColor="#2B56D2"
                    hoverFillBgColor="#FFFFFF"
                    hoverFillTextColor="#2B56D2"
                    arrowColor="#2B56D2"
                    hoverArrowColor="#2B56D2"
                    className="shadow-sm hover:shadow-md transition-shadow"
                  />

                  <ArrowFillButton
                    btnText={home.hero.githubCta}
                    href={home.hero.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={home.hero.githubCtaAriaLabel}
                    bgColor="#FFFFFF"
                    borderColor="#2B56D2"
                    textColor="#2B56D2"
                    fillBgColor="#2B56D2"
                    fillTextColor="#FFFFFF"
                    hoverFillBgColor="#2B56D2"
                    hoverFillTextColor="#FFFFFF"
                    arrowColor="#FFFFFF"
                    hoverArrowColor="#FFFFFF"
                    circleIcon={GitHubCircleIcon}
                  />
                </div>
              </div>

              {/* Right 5 Columns: Floating Match Score Card & Tilted Job Description Document pulled inward */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end mt-2 lg:mt-0 lg:pr-0">
                <HeroPreviewCard />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom 4-Column Rectangular Feature Bar — flush with bottom edge; sits OVER bottom-right blue (z-0) and UNDER bottom-left blue (z-20) */}
        <div className="relative z-10 w-full bg-paper border-t border-neutral-200/90">
          
            <FeaturePillars />
          
        </div>

        {/* Bottom-left blue quarter-circle layered ON TOP OF the rectangular bar */}
        <HeroBottomLeftAccent />
      </div>

      {/* Below the Fold: Redesigned Swiss Landing Sections (How it Works, Features, Trust, Resources, FAQ, Final CTA) */}
      <LandingSections />
    </Shell>
  );
};
