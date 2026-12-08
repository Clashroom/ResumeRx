import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { Chip } from '@/components/base/Chip';
import { PageTransition } from '@/components/ui/SwissMotion';
import { AboutShowcaseSections } from '@/components/about/AboutShowcaseSections';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { TOKENS } from '@/config/tokens';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const { aboutPage } = SITE_CONTENT;

  return (
    <Shell>
      <PageTransition className="w-full">
        {/* Page Header (Left) & Table of Contents (Right) */}
        <div className="swiss-container py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <header className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.08]">
                {aboutPage.title}
              </h1>
              <p className="text-base sm:text-lg text-ink-muted mt-4 leading-relaxed max-w-[60ch]">
                {aboutPage.subtitle}
              </p>
            </header>

            <nav
              aria-label="About sections"
              className="lg:col-span-5 p-5 rounded-2xl border border-rule bg-paper"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
                On this page
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-sm font-semibold text-accent">
                <li>
                  <a
                    href="#features"
                    className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Features & Clarity
                  </a>
                </li>
                <li>
                  <a
                    href="#privacy"
                    className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Trust & Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#resources"
                    className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Free Resources
                  </a>
                </li>
                <li>
                  <a
                    href="#rubric"
                    className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Mission &amp; Rubric
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Moved Landing Sections: Features, Trust & Privacy, Resources Preview */}
        <AboutShowcaseSections />

        {/* Merged Methodology & Scoring Rubric — Single Two-Column Swiss Split */}
        <div className="w-full bg-paper py-16 lg:py-24">
          <div className="swiss-container space-y-12">
            <section
              id="rubric"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
            >
              {/* Left Column: Rubric Heading, Weighting Rule, and Evidence/Honesty Cards */}
              <div className="lg:col-span-4 space-y-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight leading-[1.15]">
                    {aboutPage.rubricTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
                    {aboutPage.rubricSubtitle}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-rule bg-surface/60 flex items-start gap-3 text-sm text-ink-muted">
                  <CheckCircle2 className="w-4 h-4 text-ok shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-ink">Weighting rule: </strong>
                    Essential (must-have) requirements weigh significantly more than preferred (good-to-have) requirements, and weak evidence contributes partial credit compared to verified delivery bullets.
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-surface space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-ink">Verbatim Evidence Linking</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    Every job requirement maps directly to a verbatim quote in your resume, or is marked Missing.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-surface space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-ink">Honesty Flags Over Fabrication</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    Tailoring only restructures verified achievements and raises an Honesty Flag for any missing skill.
                  </p>
                </div>
              </div>

              {/* Right Column: Scoring Equation + Score Bands Table */}
              <div className="lg:col-span-8 space-y-6">
                {/* Public Rubric Equation */}
                <div
                  className="rounded-2xl border border-rule bg-surface p-5 sm:p-6 space-y-5"
                  aria-label="Public scoring rubric equation"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Scoring Equation
                    </span>
                    <span className="text-xs font-semibold text-accent">
                      100% deterministic · evidence-weighted
                    </span>
                  </div>

                  <div className="rounded-xl bg-paper border border-rule px-4 py-5 sm:px-6 overflow-x-auto">
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-ink min-w-max mx-auto">
                      <span className="font-display font-bold text-base sm:text-lg tracking-tight">
                        Match Score
                      </span>
                      <span className="text-lg font-semibold text-ink-muted">=</span>
                      <span className="font-display font-bold text-base sm:text-lg text-accent tabular-nums">
                        100 ×
                      </span>
                      <div className="inline-flex flex-col items-center text-center">
                        <div className="px-3 pb-2 border-b-[1.5px] border-ink text-sm sm:text-base font-medium text-ink whitespace-nowrap">
                          <span>∑ (</span>
                          <span className="font-semibold text-accent">w</span>
                          <sub className="text-xs text-accent">e</sub>
                          <span> · </span>
                          <span className="font-semibold">c</span>
                          <sub className="text-xs">i</sub>
                          <span>)</span>
                          <span className="text-xs text-ink-muted ml-1">Essential</span>
                          <span className="mx-2 text-ink-muted">+</span>
                          <span>∑ (</span>
                          <span className="font-semibold text-accent">w</span>
                          <sub className="text-xs text-accent">p</sub>
                          <span> · </span>
                          <span className="font-semibold">c</span>
                          <sub className="text-xs">j</sub>
                          <span>)</span>
                          <span className="text-xs text-ink-muted ml-1">Preferred</span>
                        </div>
                        <div className="px-3 pt-2 text-sm sm:text-base font-medium text-ink-muted whitespace-nowrap">
                          <span>∑ </span>
                          <span className="font-semibold text-ink">w</span>
                          <sub className="text-xs">e</sub>
                          <span className="mx-2">+</span>
                          <span>∑ </span>
                          <span className="font-semibold text-ink">w</span>
                          <sub className="text-xs">p</sub>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                    <div className="rounded-xl bg-paper border border-rule p-3.5">
                      <p className="font-semibold text-ink">
                        Requirement Weights (<span className="text-accent">w<sub>e</sub> &gt; w<sub>p</sub></span>)
                      </p>
                      <p className="text-ink-muted mt-1 leading-relaxed">
                        Essential must-have requirements carry greater weight than preferred skills.
                      </p>
                    </div>
                    <div className="rounded-xl bg-paper border border-rule p-3.5">
                      <p className="font-semibold text-ink">
                        Evidence Credit (c<sub>i</sub>)
                      </p>
                      <p className="text-ink-muted mt-1 leading-relaxed tabular-nums">
                        Matched = 1.0 · Weak Evidence = 0.5 · Missing = 0
                      </p>
                    </div>
                    <div className="rounded-xl bg-paper border border-rule p-3.5">
                      <p className="font-semibold text-ink">Zero Fabrication</p>
                      <p className="text-ink-muted mt-1 leading-relaxed">
                        Unevidenced skills always score 0 and raise an Honesty Flag instead of being added.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-rule bg-paper overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left border-collapse text-sm">
                    <thead>
                      <tr className="hairline-b bg-surface/70 text-xs uppercase tracking-wider text-muted">
                        <th className="py-3.5 px-5 font-semibold">Band</th>
                        <th className="py-3.5 px-5 font-semibold">Score Range</th>
                        <th className="py-3.5 px-5 font-semibold">Meaning</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule">
                      {TOKENS.scoreBands.map((band) => (
                        <tr key={band.label}>
                          <td className="py-4 px-5 whitespace-nowrap">
                            <Chip
                              variant="status"
                              status={band.tone === 'ok' ? 'matched' : band.tone === 'warn' ? 'weak' : 'missing'}
                              size="sm"
                            >
                              {band.label}
                            </Chip>
                          </td>
                          <td className="py-4 px-5 font-semibold text-ink tabular-nums whitespace-nowrap">
                            {band.min}% – {band.max}%
                          </td>
                          <td className="py-4 px-5 text-ink-muted">
                            {band.tone === 'ok'
                              ? 'Essential requirements are clearly evidenced; focus on sharpening impact metrics.'
                              : band.tone === 'warn'
                                ? 'Core foundation exists, with partial or unstated evidence on key requirements.'
                                : 'Multiple essential skills lack evidence; follow the learning roadmap before applying.'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <div className="pt-8 hairline-t">
              <ArrowFillButton
                variant="primary"
                size="lg"
                btnText="Try ResumeRx on your resume"
                href={ROUTES.ANALYZE}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ROUTES.ANALYZE);
                }}
              />
            </div>
          </div>
        </div>
      </PageTransition>
    </Shell>
  );
};
