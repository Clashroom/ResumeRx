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

      {/* Hero Viewport Section: Sized so entire hero + bottom strip fits in one screen */}
      <section className="relative z-10 w-full min-h-[calc(100vh-102px)] flex flex-col justify-between pt-2 sm:pt-4 pb-2">
        <div className="swiss-container flex-1 flex flex-col justify-center my-auto py-2 sm:py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
            
            {/* Left 7 Columns: Typographic Hero */}
            <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-4">
              
              {/* Tagline Pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-ink text-[11px] sm:text-xs font-semibold mb-3.5 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-accent fill-accent shrink-0" />
                <span>{home.hero.taglinePill}</span>
              </div>

              {/* Display Headline: Scaled so "Analyze. Improve. Get Hired." fits on one line */}
              <h1 className="text-3xl sm:text-4xl md:text-[40px] lg:text-[46px] font-display font-black tracking-[-0.035em] leading-[1.08] mb-3.5">
                <span className="block text-ink">
                  {SITE_CONTENT.brand.namePrefix}
                  <span className="text-accent">{SITE_CONTENT.brand.nameSuffix}</span>
                </span>
                <span className="block text-ink mt-0.5 sm:mt-1 whitespace-normal sm:whitespace-nowrap">
                  {home.hero.headline}
                </span>
              </h1>

              {/* Two-Line Description */}
              <p className="text-xs sm:text-[13.5px] text-neutral-600 max-w-md leading-relaxed mb-5">
                {home.hero.description}
              </p>

              {/* Coral Primary CTA Button */}
              <div>
                <Button
                  variant="hero"
                  size="md"
                  onClick={() => navigate(ROUTES.ANALYZE)}
                  aria-label={home.hero.primaryCtaAriaLabel}
                  className="text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>{home.hero.primaryCta}</span>
                </Button>
              </div>
            </div>

            {/* Right 5 Columns: Floating Product Preview Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end mt-2 lg:mt-0">
              <HeroPreviewCard />
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Feature Strip (Sits docked at bottom of initial viewport) */}
        <div className="swiss-container mt-auto">
          <FeaturePillars />
        </div>
      </section>

      {/* Below the Fold: How it Works & Features (MVP anchors) */}
      <section id="how-it-works" className="w-full bg-mist/60 hairline-t hairline-b py-14 sm:py-16">
        <div className="swiss-container">
          <div className="max-w-2xl mb-10">
            <span className="text-[11px] font-bold text-accent uppercase tracking-wider block mb-1.5">
              Simple 3-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">
              From raw resume to job-ready in seconds
            </h2>
            <p className="text-muted text-xs sm:text-sm mt-1.5">
              No account creation required for MVP. Upload your documents, watch the multi-agent pipeline analyze your fit, and get actionable recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-paper p-5 rounded-2xl border border-rule">
              <span className="text-xl font-display font-black text-accent block mb-2">01</span>
              <h3 className="text-base font-bold text-ink mb-1.5">Upload Resume & Job Description</h3>
              <p className="text-xs text-muted leading-relaxed">
                Accepts PDF or DOCX for resumes, plus text, screenshots, or scanned PDFs for the job description.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-paper p-5 rounded-2xl border border-rule">
              <span className="text-xl font-display font-black text-accent block mb-2">02</span>
              <h3 className="text-base font-bold text-ink mb-1.5">Transparent Evidence Match</h3>
              <p className="text-xs text-muted leading-relaxed">
                Every requirement is cross-referenced with exact lines from your resume. No vague AI scores or fabricated credentials.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-paper p-5 rounded-2xl border border-rule">
              <span className="text-xl font-display font-black text-accent block mb-2">03</span>
              <h3 className="text-base font-bold text-ink mb-1.5">Tailor & Close the Gaps</h3>
              <p className="text-xs text-muted leading-relaxed">
                Receive an improved before/after tailored resume and curated, verified free resources for every missing skill.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="w-full py-14 sm:py-16">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold text-accent uppercase tracking-wider block mb-1.5">
                Core Philosophy
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">
                Designed for high-stakes placement reviews
              </h2>
              <p className="text-muted text-xs sm:text-sm mt-2 leading-relaxed">
                Judges and recruiters need clarity in 10 seconds. ResumeRx highlights true strengths and honest gaps with zero fluff.
              </p>
              <div className="mt-5">
                <Button variant="primary" size="sm" onClick={() => navigate(ROUTES.ANALYZE)}>
                  Get Started →
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-rule bg-paper">
                <ShieldCheck className="w-5 h-5 text-ok mb-1.5" />
                <h4 className="text-xs font-bold text-ink">Zero Hallucinations</h4>
                <p className="text-[11px] text-muted mt-0.5">
                  Honesty flags ensure skills without evidence are never silently injected into your resume.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rule bg-paper">
                <Target className="w-5 h-5 text-accent mb-1.5" />
                <h4 className="text-xs font-bold text-ink">Verified Free Learning</h4>
                <p className="text-[11px] text-muted mt-0.5">
                  Direct links to vetted free courses, documentation, and primers with estimated time commitments.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rule bg-paper">
                <Zap className="w-5 h-5 text-warn mb-1.5" />
                <h4 className="text-xs font-bold text-ink">Instant Before/After Diff</h4>
                <p className="text-[11px] text-muted mt-0.5">
                  Inspect exact sentence-level rephrasings and see how your match score rises from 62% to 81%.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rule bg-paper">
                <Sparkles className="w-5 h-5 text-accent mb-1.5" />
                <h4 className="text-xs font-bold text-ink">Open Source Stack</h4>
                <p className="text-[11px] text-muted mt-0.5">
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
