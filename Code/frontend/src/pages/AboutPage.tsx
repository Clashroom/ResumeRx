import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { Chip } from '@/components/base/Chip';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { TOKENS } from '@/config/tokens';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const { aboutPage } = SITE_CONTENT;

  return (
    <Shell>
      <PageTransition className="swiss-container py-12 max-w-4xl space-y-12">
        <header className="pb-8 hairline-b">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent block mb-2">
            {aboutPage.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-bold text-ink tracking-tight leading-[1.08]">
            {aboutPage.title}
          </h1>
          <p className="text-base sm:text-lg text-ink-muted mt-4 leading-relaxed max-w-2xl">
            {aboutPage.subtitle}
          </p>
        </header>

        {/* Table of Contents */}
        <nav aria-label="About sections" className="p-5 rounded-2xl border border-rule bg-surface/60">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
            On this page
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-accent">
            <li><a href="#mission" className="hover:underline">1. Mission & Evidence Rule</a></li>
            <li><a href="#rubric" className="hover:underline">2. Scoring Rubric</a></li>
            <li><a href="#limitations" className="hover:underline">3. Honest Limitations</a></li>
          </ul>
        </nav>

        <section id="mission" className="space-y-4">
          <h2 className="text-2xl font-display font-bold text-ink">1. Mission & Evidence Rule</h2>
          <p className="text-base text-ink-muted leading-relaxed">
            Most resume checkers output an unexplained score or rewrite bullets by stuffing keywords you have never used. ResumeRx takes an evidence-first approach: every requirement extracted from a job description is linked directly to a verbatim quote in your resume, or explicitly marked Missing.
          </p>
          <p className="text-base text-ink-muted leading-relaxed">
            When our tailoring agent suggests clearer phrasing, it only restructures verified achievements and raises an Honesty Flag for any missing requirement.
          </p>
        </section>

        <section id="rubric" className="space-y-5">
          <div>
            <h2 className="text-2xl font-display font-bold text-ink">{aboutPage.rubricTitle}</h2>
            <p className="text-sm text-ink-muted mt-1">{aboutPage.rubricSubtitle}</p>
          </div>

          <div className="rounded-2xl border border-rule bg-paper overflow-hidden">
            <table className="w-full text-left border-collapse text-sm">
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
                    <td className="py-4 px-5">
                      <Chip
                        variant="status"
                        status={band.tone === 'ok' ? 'matched' : band.tone === 'warn' ? 'weak' : 'missing'}
                        size="sm"
                      >
                        {band.label}
                      </Chip>
                    </td>
                    <td className="py-4 px-5 font-semibold text-ink tabular-nums">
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

          <div className="p-4 rounded-xl border border-rule bg-surface/50 flex items-start gap-3 text-sm text-ink-muted">
            <CheckCircle2 className="w-4 h-4 text-ok shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-ink">Weighting rule: </strong>
              Essential (must-have) requirements weigh significantly more than preferred (good-to-have) requirements, and weak evidence contributes partial credit compared to verified delivery bullets.
            </span>
          </div>
        </section>

        <section id="limitations" className="space-y-4">
          <h2 className="text-2xl font-display font-bold text-ink">{aboutPage.limitationsTitle}</h2>
          <ul className="space-y-3">
            {aboutPage.limitations.map((item) => (
              <li
                key={item}
                className="p-4 rounded-xl border border-rule bg-paper flex items-start gap-3 text-sm text-ink-muted"
              >
                <AlertCircle className="w-4 h-4 text-warn shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="pt-6 hairline-t">
          <Button variant="hero" size="lg" onClick={() => navigate(ROUTES.ANALYZE)}>
            Try ResumeRx on your resume →
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
