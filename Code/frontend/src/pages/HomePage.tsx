import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { HeroPreviewCard } from '@/components/hero/HeroPreviewCard';
import { FeaturePillars } from '@/components/hero/FeaturePillars';
import { HeroGraphic } from '@/components/hero/HeroGraphic';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { Sparkles, ShieldCheck, Target, Zap } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { home } = SITE_CONTENT;

  return (
    <Shell>
      {/* Background Graphic Accents */}
      <HeroGraphic />

      {/* Hero Viewport Section */}
      <section className="relative z-10 w-full pt-4 sm:pt-8 md:pt-12 pb-12 sm:pb-16">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[540px]">
            
            {/* Left 7 Columns: Typographic Hero */}
            <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-6">
              
              {/* Tagline Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-soft text-ink text-xs sm:text-sm font-semibold mb-6 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-accent fill-accent shrink-0" />
                <span>{home.hero.taglinePill}</span>
              </div>

              {/* Display Headline */}
              <h1 className="text-[44px] sm:text-6xl md:text-[68px] lg:text-[76px] font-display font-black tracking-[-0.035em] leading-[0.98] mb-6">
                <span className="text-ink">
                  {SITE_CONTENT.brand.namePrefix}
                  <span className="text-accent">{SITE_CONTENT.brand.nameSuffix}</span>
                </span>
                <span className="block text-ink mt-1 sm:mt-2">
                  {home.hero.headline}
                </span>
              </h1>

              {/* Two-Line Description */}
              <p className="text-base sm:text-lg text-neutral-600 max-w-xl leading-relaxed mb-8">
                {home.hero.description}
              </p>

              {/* Coral Primary CTA Button */}
              <div>
                <Button
                  variant="hero"
                  size="lg"
                  onClick={() => navigate(ROUTES.ANALYZE)}
                  aria-label={home.hero.primaryCtaAriaLabel}
                  className="text-base px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <span>{home.hero.primaryCta}</span>
                </Button>
              </div>
            </div>

            {/* Right 5 Columns: Floating Product Preview Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
              <HeroPreviewCard />
            </div>
          </div>

          {/* Bottom 4-Column Feature Strip */}
          <div className="mt-12 sm:mt-16">
            <FeaturePillars />
          </div>
        </div>
      </section>

      {/* Below the Fold: How it Works & Features (MVP anchors) */}
      <section id="how-it-works" className="w-full bg-mist/60 hairline-t hairline-b py-16 sm:py-20">
        <div className="swiss-container">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-2">
              Simple 3-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight">
              From raw resume to job-ready in seconds
            </h2>
            <p className="text-muted text-sm sm:text-base mt-2">
              No account creation required for MVP. Upload your documents, watch the multi-agent pipeline analyze your fit, and get actionable recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-paper p-6 rounded-2xl border border-rule">
              <span className="text-2xl font-display font-black text-accent block mb-3">01</span>
              <h3 className="text-lg font-bold text-ink mb-2">Upload Resume & Job Description</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Accepts PDF or DOCX for resumes, plus text, screenshots, or scanned PDFs for the job description.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-paper p-6 rounded-2xl border border-rule">
              <span className="text-2xl font-display font-black text-accent block mb-3">02</span>
              <h3 className="text-lg font-bold text-ink mb-2">Transparent Evidence Match</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Every requirement is cross-referenced with exact lines from your resume. No vague AI scores or fabricated credentials.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-paper p-6 rounded-2xl border border-rule">
              <span className="text-2xl font-display font-black text-accent block mb-3">03</span>
              <h3 className="text-lg font-bold text-ink mb-2">Tailor & Close the Gaps</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Receive an improved before/after tailored resume and curated, verified free resources for every missing skill.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="w-full py-16 sm:py-20">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-2">
                Core Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight">
                Designed for high-stakes placement reviews
              </h2>
              <p className="text-muted text-sm sm:text-base mt-3 leading-relaxed">
                Judges and recruiters need clarity in 10 seconds. ResumeRx highlights true strengths and honest gaps with zero fluff.
              </p>
              <div className="mt-6">
                <Button variant="primary" onClick={() => navigate(ROUTES.ANALYZE)}>
                  Get Started →
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-rule bg-paper">
                <ShieldCheck className="w-6 h-6 text-ok mb-2" />
                <h4 className="text-sm font-bold text-ink">Zero Hallucinations</h4>
                <p className="text-xs text-muted mt-1">
                  Honesty flags ensure skills without evidence are never silently injected into your resume.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-rule bg-paper">
                <Target className="w-6 h-6 text-accent mb-2" />
                <h4 className="text-sm font-bold text-ink">Verified Free Learning</h4>
                <p className="text-xs text-muted mt-1">
                  Direct links to vetted free courses, documentation, and primers with estimated time commitments.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-rule bg-paper">
                <Zap className="w-6 h-6 text-warn mb-2" />
                <h4 className="text-sm font-bold text-ink">Instant Before/After Diff</h4>
                <p className="text-xs text-muted mt-1">
                  Inspect exact sentence-level rephrasings and see how your match score rises from 62% to 81%.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-rule bg-paper">
                <Sparkles className="w-6 h-6 text-accent mb-2" />
                <h4 className="text-sm font-bold text-ink">Open Source Stack</h4>
                <p className="text-xs text-muted mt-1">
                  Your files remain private, kept in memory only, and can be permanently deleted with one click.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
};
