import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { Chip } from '@/components/base/Chip';
import { Card } from '@/components/base/Card';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { Sparkles, Play, FileText, Laptop, BarChart3, Puzzle, BookOpen, Lightbulb } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { home } = SITE_CONTENT;

  // Icon mapping for bottom feature strip
  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-ink" />;
      case 'Puzzle':
        return <Puzzle className="w-5 h-5 text-ink" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-ink" />;
      case 'Lightbulb':
        return <Lightbulb className="w-5 h-5 text-ink" />;
      default:
        return <BarChart3 className="w-5 h-5 text-ink" />;
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-3.5 h-3.5 fill-current text-ink shrink-0" />;
      case 'doc':
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" />;
      case 'course':
        return <Laptop className="w-3.5 h-3.5 text-ink shrink-0" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-ink shrink-0" />;
    }
  };

  return (
    <Shell>
      {/* Decorative Geometric Background Elements (Modern Swiss angle band & quarter-circle) */}
      <div
        className="pointer-events-none absolute -top-16 -right-24 w-[520px] h-[640px] bg-accent/15 transform rotate-[-30deg] rounded-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 bg-accent/15 rounded-full -z-10"
        aria-hidden="true"
      />

      {/* Hero Section Container */}
      <section className="swiss-container flex-1 flex flex-col justify-center pt-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column (7 cols): Typographic Hero */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Pill Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-soft text-ink text-xs sm:text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 text-accent fill-accent" />
              <span>{home.hero.taglinePill}</span>
            </div>

            {/* Display Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-extrabold text-ink tracking-[-0.035em] leading-[0.98] mb-6">
              <span className="block">{home.hero.displayTitlePrefix}</span>
              <span className="block text-ink">{home.hero.headline}</span>
            </h1>

            {/* Subtitle Description */}
            <p className="text-base sm:text-lg text-neutral-600 max-w-xl leading-relaxed mb-8">
              {home.hero.description}
            </p>

            {/* Primary Action Button */}
            <Button
              variant="hero"
              size="lg"
              onClick={() => navigate(ROUTES.ANALYZE)}
              aria-label={home.hero.primaryCtaAriaLabel}
              className="text-base px-7 py-3.5 rounded-full"
            >
              {home.hero.primaryCta}
            </Button>
          </div>

          {/* Right Column (5 cols): Product Preview Card with tilted JD card */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-8 lg:mt-0">
            
            {/* Background Tilted Job Description Card */}
            <div
              className="absolute -top-4 -right-2 sm:-right-4 w-72 sm:w-80 h-72 sm:h-80 bg-paper rounded-2xl border border-rule/80 p-5 shadow-sm transform rotate-[8deg] select-none pointer-events-none -z-0 opacity-80"
              aria-hidden="true"
            >
              <div className="font-display font-semibold text-sm text-neutral-800 mb-3">
                {home.previewCard.backgroundCard.title}
              </div>
              <div className="space-y-2">
                <div className="h-2 w-3/4 bg-neutral-200 rounded"></div>
                <div className="h-2 w-5/6 bg-neutral-200 rounded"></div>
                <div className="h-2 w-1/2 bg-neutral-200 rounded"></div>
                <div className="h-2 w-2/3 bg-neutral-200 rounded"></div>
              </div>
              {/* Curved indicator arrow pointing to match card */}
              <div className="absolute bottom-10 left-6 text-neutral-400">
                <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
                  <path
                    d="M32 4C24 6 12 14 8 24M8 24L14 20M8 24L8 16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Foreground Main Product Preview Card */}
            <Card className="relative z-10 w-full max-w-[340px] sm:max-w-[360px] p-6 bg-paper rounded-2xl border border-rule shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
              
              {/* Header: Match Score + Ring Gauge */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block">
                    {home.previewCard.cardTitle}
                  </span>
                  <div className="text-4xl sm:text-5xl font-display font-black text-ink tracking-tight mt-0.5">
                    {home.previewCard.scoreValue}
                    <span className="text-2xl font-normal text-neutral-500">{home.previewCard.scoreUnit}</span>
                  </div>
                </div>
                <ScoreGauge
                  score={home.previewCard.scoreValue}
                  size={60}
                  strokeWidth={7}
                />
              </div>

              {/* Strong Match Chip */}
              <div className="mb-4">
                <Chip variant="status" status="matched" size="sm">
                  {home.previewCard.verdictChip.text}
                </Chip>
              </div>

              {/* Divider */}
              <div className="hairline-b my-4" />

              {/* Skill Gaps Section */}
              <div className="mb-4">
                <div className="text-xs font-bold text-neutral-700 uppercase tracking-wide mb-2">
                  {home.previewCard.skillGapsTitle}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {home.previewCard.skillGapChips.map((skill) => (
                    <Chip key={skill} variant="skill" size="sm">
                      {skill}
                    </Chip>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="hairline-b my-4" />

              {/* Recommended Resources Section */}
              <div className="mb-4">
                <div className="text-xs font-bold text-neutral-700 uppercase tracking-wide mb-2.5">
                  {home.previewCard.recommendedResourcesTitle}
                </div>
                <div className="space-y-2">
                  {home.previewCard.resources.map((res) => (
                    <div
                      key={res.title}
                      className="flex items-center justify-between text-xs text-neutral-700 py-0.5"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        {getResourceIcon(res.type)}
                        <span className="truncate font-medium">{res.title}</span>
                      </div>
                      <span className="text-[11px] text-muted shrink-0">{res.meta}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="hairline-t pt-3 mt-4 text-center">
                <button
                  type="button"
                  onClick={() => navigate(ROUTES.REPORT('demo-report-01'))}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-800 hover:text-accent transition-colors"
                >
                  <span>{home.previewCard.footerCta}</span>
                </button>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Feature Strip (4 columns separated by hairlines) */}
        <div className="mt-16 sm:mt-20 pt-8 hairline-t">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {home.bottomPillars.map((pillar) => (
              <div key={pillar.id} className="flex items-start gap-4 p-4 first:pl-0 last:pr-0">
                <div className="p-2 rounded-lg bg-mist shrink-0">
                  {getPillarIcon(pillar.iconName)}
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-ink leading-tight">
                    {pillar.title}
                  </h2>
                  <p className="text-xs text-muted mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
};
