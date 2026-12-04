import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, AlertTriangle, ArrowRight } from 'lucide-react';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { Chip } from '@/components/base/Chip';
import { ResourceRow } from '@/components/base/ResourceRow';
import { Accordion } from '@/components/base/Accordion';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { AnimatedTabs, RevealBlock } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { CURATED_RESOURCES, MOCK_FINAL_REPORT } from '@/mock';

export const LandingSections: React.FC = () => {
  const navigate = useNavigate();
  const [scoreView, setScoreView] = useState<'after' | 'before'>('after');
  const { howItWorks, features, trust, resourcesPreview, faq, finalCta } = SITE_CONTENT.home;
  const sampleResources = CURATED_RESOURCES.slice(0, 4);

  const displayedScore =
    scoreView === 'after' ? MOCK_FINAL_REPORT.score_after : MOCK_FINAL_REPORT.score_before;

  const renderFeaturePreview = (id: string) => {
    switch (id) {
      case 'score':
        return (
          <div className="bg-paper rounded-2xl p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
              <span className="text-sm font-semibold text-ink">
                Overall Match Score
              </span>
              <AnimatedTabs
                layoutId="landing-score-toggle"
                ariaLabel="Match score comparison"
                activeTab={scoreView}
                onChange={setScoreView}
                tabs={[
                  { id: 'before', label: `Initial ${MOCK_FINAL_REPORT.score_before}%` },
                  { id: 'after', label: `Tailored ${MOCK_FINAL_REPORT.score_after}%` },
                ]}
              />
            </div>

            <div className="flex items-center justify-between gap-6 py-5 bg-surface rounded-xl px-5">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <motion.span
                    key={displayedScore}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.15, ease: SWISS_EASE }}
                    className="text-4xl font-display font-extrabold text-ink tabular-nums"
                  >
                    {displayedScore}%
                  </motion.span>
                  <span className="text-sm font-semibold text-emerald-800">
                    {scoreView === 'after'
                      ? `+${MOCK_FINAL_REPORT.score_after - MOCK_FINAL_REPORT.score_before}% visibility gain`
                      : 'Raw baseline'}
                  </span>
                </div>
                <div className="mt-2.5">
                  <Chip
                    variant="status"
                    status={scoreView === 'after' ? 'matched' : 'weak'}
                    size="sm"
                  >
                    {scoreView === 'after' ? MOCK_FINAL_REPORT.verdict : 'Promising Fit'}
                  </Chip>
                </div>
              </div>
              <ScoreGauge score={displayedScore} size={76} strokeWidth={7} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5">
              <div>
                <div className="flex items-center justify-between text-sm font-medium text-ink mb-2">
                  <span>Essential skills</span>
                  <span className="tabular-nums font-bold">
                    {scoreView === 'after' ? MOCK_FINAL_REPORT.gap_report.essential_match_score : 68}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-ok"
                    animate={{
                      width: `${scoreView === 'after' ? MOCK_FINAL_REPORT.gap_report.essential_match_score : 68}%`,
                    }}
                    transition={{ duration: 0.2, ease: SWISS_EASE }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm font-medium text-ink mb-2">
                  <span>Preferred skills</span>
                  <span className="tabular-nums font-bold">
                    {scoreView === 'after' ? MOCK_FINAL_REPORT.gap_report.preferred_match_score : 54}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-accent"
                    animate={{
                      width: `${scoreView === 'after' ? MOCK_FINAL_REPORT.gap_report.preferred_match_score : 54}%`,
                    }}
                    transition={{ duration: 0.2, ease: SWISS_EASE }}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'gaps':
        return (
          <div className="bg-paper rounded-2xl p-6 sm:p-7 space-y-3">
            <div className="flex items-center justify-between pb-2">
              <span className="text-sm font-semibold text-ink">
                Requirements and evidence
              </span>
              <Link
                to={ROUTES.REPORT('demo-report-01')}
                className="group min-h-[44px] px-1 -my-2 text-sm font-semibold text-accent hover:underline inline-flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Inspect full report</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none" aria-hidden="true" />
              </Link>
            </div>
            {MOCK_FINAL_REPORT.gap_report.skills.slice(0, 3).map((item) => (
              <div
                key={item.id || item.skill}
                className="p-4 rounded-xl bg-surface transition-colors duration-150 hover:bg-accent-soft/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">{item.skill}</span>
                  <Chip variant="status" status={item.status} size="sm" />
                </div>
                <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                  “{item.resume_evidence}”
                </p>
              </div>
            ))}
          </div>
        );

      case 'tailor': {
        const diff = MOCK_FINAL_REPORT.diff[2];
        const flag = MOCK_FINAL_REPORT.honesty_flags?.[0];
        return (
          <div className="bg-paper rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="p-4 rounded-xl bg-surface">
              <span className="text-sm font-semibold text-ink-muted block mb-1">
                Before
              </span>
              <p className="text-sm text-ink-muted line-through">{diff.original_text}</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50">
              <span className="text-sm font-semibold text-emerald-900 block mb-1">
                After (verified phrasing)
              </span>
              <p className="text-sm font-medium text-ink leading-relaxed">{diff.tailored_text}</p>
            </div>
            {flag && (
              <div className="p-4 rounded-xl bg-amber-50 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-warn shrink-0 mt-0.5 stroke-[1.75]" aria-hidden="true" />
                <div className="text-sm text-amber-950">
                  <span className="font-bold">Honesty Flag ({flag.skill}): </span>
                  <span className="text-amber-900">{flag.message}</span>
                </div>
              </div>
            )}
          </div>
        );
      }

      case 'roadmap':
      default:
        return (
          <div className="bg-paper rounded-2xl p-6 sm:p-7 space-y-3">
            <div className="flex items-center justify-between pb-2">
              <span className="text-sm font-semibold text-ink">
                Vetted roadmap and interview hint
              </span>
              <span className="text-sm font-semibold text-emerald-800">Free links</span>
            </div>
            {CURATED_RESOURCES.slice(2, 4).map((res) => (
              <ResourceRow key={res.id} resource={res} showSkillTag className="border-0 bg-surface p-3.5" />
            ))}
            <div className="p-4 rounded-xl bg-surface">
              <p className="text-sm font-semibold text-ink">
                {MOCK_FINAL_REPORT.interview_questions?.[0]?.question}
              </p>
              <p className="text-sm text-ink-muted mt-1">
                Hint: {MOCK_FINAL_REPORT.interview_questions?.[0]?.answer_hint}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative z-10 overflow-x-clip">
      {/* 1. How it Works — Narrative Ordered Swiss Columns */}
      <section id="how-it-works" className="relative w-full bg-paper py-24 lg:py-28 overflow-hidden">
        <div className="swiss-container relative z-10">
          <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.12]">
                {howItWorks.title}
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base text-ink-muted leading-relaxed max-w-[60ch]">
                {howItWorks.subtitle}
              </p>
            </div>
          </RevealBlock>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.steps.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ y: 8 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.16, delay: idx * 0.03, ease: SWISS_EASE }}
                className="p-6 rounded-2xl bg-surface"
              >
                <span className="text-sm font-bold text-accent block mb-3">
                  Step {step.number}
                </span>
                <h3 className="text-xl font-bold text-ink mb-2">{step.title}</h3>
                <p className="text-base text-ink-muted leading-relaxed">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Seam Bridge: How it Works ↔ Features (rounded diagonal capsule with generous radius) */}
      <div className="relative z-20 h-0 pointer-events-none select-none no-print" aria-hidden="true">
        <svg
          className="hidden sm:block absolute right-0 top-0 -translate-y-1/2 w-36 h-64 lg:w-52 lg:h-80"
          viewBox="0 0 208 320"
          fill="none"
        >
          <path d="M 208 16 C 118 16, 48 86, 48 176 C 48 242, 96 286, 162 280 L 228 272 L 228 16 Z" fill="#6E87CB" />
        </svg>
      </div>

      {/* 2. Features — 4 Alternating Product Preview Rows on Tonal Surface */}
      <section id="features" className="relative w-full bg-surface py-24 lg:py-32 overflow-hidden">
        {/* Left-side generously rounded capsule tab */}
        <svg
          className="hidden xl:block pointer-events-none absolute left-0 top-[58%] -translate-y-1/2 w-14 h-72 select-none no-print"
          viewBox="0 0 56 288"
          fill="none"
          aria-hidden="true"
        >
          <rect x="-64" y="0" width="120" height="288" rx="60" fill="#6E87CB" />
        </svg>

        <div className="swiss-container relative z-10">
          <RevealBlock className="max-w-xl mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.12]">
              {features.title}
            </h2>
          </RevealBlock>

          <div className="space-y-20 lg:space-y-24">
            {features.rows.map((row, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.div
                  key={row.id}
                  initial={{ y: 10 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.18, ease: SWISS_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  <div className={reversed ? 'lg:col-span-5 lg:order-2' : 'lg:col-span-5'}>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight leading-snug mb-3">
                      {row.label}: {row.title}
                    </h3>
                    <p className="text-base text-ink-muted leading-relaxed mb-5 max-w-[55ch]">
                      {row.description}
                    </p>
                    <ul className="space-y-2.5">
                      {row.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-base text-ink">
                          <Check className="w-4 h-4 text-ok shrink-0 mt-1 stroke-[2]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={reversed ? 'lg:col-span-7 lg:order-1' : 'lg:col-span-7'}>
                    {renderFeaturePreview(row.id)}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seam Bridge: Features ↔ Privacy (smooth cubic right-edge capsule, no sharp corners) */}
      <div className="relative z-20 h-0 pointer-events-none select-none no-print" aria-hidden="true">
        <svg
          className="hidden sm:block absolute right-0 top-0 -translate-y-1/2 w-40 h-60 lg:w-56 lg:h-72"
          viewBox="0 0 224 288"
          fill="none"
        >
          <path d="M 224 24 C 148 30, 88 92, 42 178 A 56 56 0 0 0 124 252 C 160 218, 194 182, 224 148 Z" fill="#6E87CB" />
        </svg>
      </div>

      {/* 3. Trust & Privacy — Asymmetric Swiss Editorial Split (no icon-cards) */}
      <section id="privacy" className="relative w-full bg-paper py-24 lg:py-28 overflow-hidden">
        <div className="swiss-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <RevealBlock className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.12]">
                {trust.title}
              </h2>
              <p className="text-base text-ink-muted mt-4 leading-relaxed max-w-[48ch]">
                {trust.subtitle}
              </p>
              <div className="mt-6">
                <ArrowFillButton
                  variant="secondary"
                  size="sm"
                  btnText={trust.ctaLabel.replace(/\s*→\s*$/, '')}
                  href={ROUTES.PRIVACY}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(ROUTES.PRIVACY);
                  }}
                />
              </div>
            </RevealBlock>

            <div className="lg:col-span-7 space-y-4">
              {trust.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-surface transition-colors duration-150 hover:bg-accent-soft/40"
                >
                  <h3 className="text-lg font-bold text-ink leading-snug">{pillar.title}</h3>
                  <p className="text-base text-ink-muted mt-2 leading-relaxed max-w-[60ch]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seam Bridge: Privacy ↔ Resources (left-side rounded pill arch) */}
      <div className="relative z-20 h-0 pointer-events-none select-none no-print" aria-hidden="true">
        <svg
          className="hidden lg:block absolute left-0 top-0 -translate-y-1/2 w-20 h-44 xl:w-24 xl:h-52"
          viewBox="0 0 96 208"
          fill="none"
        >
          <rect x="-80" y="0" width="172" height="208" rx="86" fill="#6E87CB" />
        </svg>
      </div>

      {/* 4. Resources Preview */}
      <section id="resources" className="relative w-full bg-surface py-24 lg:py-28 overflow-hidden">
        <div className="swiss-container relative z-10">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.12]">
                {resourcesPreview.title}
              </h2>
              <p className="text-base text-ink-muted mt-3 leading-relaxed max-w-[55ch]">
                {resourcesPreview.subtitle}
              </p>
            </div>
            <div className="shrink-0">
              <ArrowFillButton
                variant="secondary"
                size="sm"
                btnText={resourcesPreview.ctaLabel.replace(/\s*→\s*$/, '')}
                href={ROUTES.RESOURCES}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ROUTES.RESOURCES);
                }}
              />
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {sampleResources.map((res) => (
              <ResourceRow key={res.id} resource={res} className="bg-paper" />
            ))}
          </div>
        </div>
      </section>

      {/* Seam Bridge: Resources ↔ FAQ (left-edge rounded pill + right-edge arch) */}
      <div className="relative z-20 h-0 pointer-events-none select-none no-print" aria-hidden="true">
        <svg
          className="hidden xl:block absolute left-0 top-0 -translate-y-1/2 w-16 h-48"
          viewBox="0 0 64 192"
          fill="none"
        >
          <rect x="-64" y="0" width="128" height="192" rx="64" fill="#6E87CB" />
        </svg>
        <svg
          className="hidden sm:block absolute right-0 top-0 -translate-y-1/2 w-24 h-48 lg:w-32 lg:h-64"
          viewBox="0 0 128 256"
          fill="none"
        >
          <path d="M 128 0 A 128 128 0 0 0 128 256 Z" fill="#6E87CB" />
        </svg>
      </div>

      {/* 5. FAQ Accordion */}
      <section id="faq" className="relative w-full bg-paper py-24 lg:py-28 overflow-hidden">
        <div className="swiss-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <RevealBlock className="lg:col-span-4">
              <h2 className="text-3xl font-display font-bold text-ink tracking-tight leading-[1.15]">
                {faq.title}
              </h2>
              <p className="text-base text-ink-muted mt-3 leading-relaxed">
                Still curious about how scoring works?
              </p>
              <div className="mt-5">
                <ArrowFillButton
                  variant="secondary"
                  size="sm"
                  btnText="Read the rubric on About"
                  href={ROUTES.ABOUT}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(ROUTES.ABOUT);
                  }}
                />
              </div>
            </RevealBlock>

            <div className="lg:col-span-8">
              <Accordion
                items={faq.items.map((item, idx) => ({
                  id: `faq-${idx}`,
                  question: item.q,
                  answer: item.a,
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seam Bridge: FAQ ↔ Final CTA (smooth cubic right-edge capsule, no sharp corners) */}
      <div className="relative z-20 h-0 pointer-events-none select-none no-print" aria-hidden="true">
        <svg
          className="hidden sm:block absolute right-0 top-0 -translate-y-1/2 w-44 h-56 lg:w-64 lg:h-72"
          viewBox="0 0 256 288"
          fill="none"
        >
          <path d="M 256 20 C 172 28, 102 92, 44 180 A 56 56 0 0 0 124 256 C 170 214, 214 172, 256 128 Z" fill="#6E87CB" />
        </svg>
      </div>

      {/* 6. Final Call to Action (with Hero-matching abstract geometric brand shapes) */}
      <section className="relative w-full bg-surface py-24 lg:py-28 overflow-x-clip">
        <svg
          className="pointer-events-none absolute right-0 bottom-0 translate-y-1/2 w-24 h-48 sm:w-32 sm:h-64 select-none z-20 no-print"
          viewBox="0 0 128 256"
          fill="none"
          aria-hidden="true"
        >
          <path d="M 128 0 A 128 128 0 0 0 128 256 Z" fill="#6E87CB" />
        </svg>

        <div className="swiss-container relative z-10">
          <RevealBlock className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.12]">
              {finalCta.title}
            </h2>
            <p className="text-base text-ink-muted mt-4 leading-relaxed max-w-[55ch]">
              {finalCta.subtitle}
            </p>
            <div className="mt-8">
              <ArrowFillButton
                variant="primary"
                btnText={finalCta.buttonLabel}
                href={ROUTES.ANALYZE}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ROUTES.ANALYZE);
                }}
              />
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
};
