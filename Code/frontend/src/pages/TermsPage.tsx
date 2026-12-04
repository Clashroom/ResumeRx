import React from 'react';
import { Link } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const TermsPage: React.FC = () => {
  const { termsPage } = SITE_CONTENT;

  return (
    <Shell>
      <PageTransition className="swiss-container py-12 max-w-3xl space-y-10">
        <header className="pb-8 hairline-b">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent block mb-2">
            {termsPage.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink">
            {termsPage.title}
          </h1>
          <p className="text-base text-ink-muted mt-3 leading-relaxed">
            {termsPage.subtitle}
          </p>
        </header>

        <nav aria-label="Terms table of contents" className="p-4 rounded-2xl border border-rule bg-surface/60">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-accent">
            <li><a href="#purpose" className="hover:underline">1. Diagnostic Purpose</a></li>
            <li><a href="#accuracy" className="hover:underline">2. Candidate Responsibility</a></li>
            <li><a href="#availability" className="hover:underline">3. Ephemeral Reports</a></li>
          </ul>
        </nav>

        <div className="space-y-8 text-sm text-ink-muted leading-relaxed">
          <section id="purpose" className="space-y-2">
            <h2 className="text-lg font-bold font-display text-ink">1. Diagnostic Purpose</h2>
            <p>
              ResumeRx provides automated resume-to-job-description alignment diagnostics, phrasing suggestions, and curated links to free third-party learning resources. It does not guarantee interviews or job placement.
            </p>
          </section>

          <section id="accuracy" className="space-y-2">
            <h2 className="text-lg font-bold font-display text-ink">2. Candidate Responsibility</h2>
            <p>
              You are solely responsible for reviewing your tailored resume and ensuring every claim accurately reflects your real experience. ResumeRx explicitly flags unverified skills via Honesty Flags — never add skills you have not practiced.
            </p>
          </section>

          <section id="availability" className="space-y-2">
            <h2 className="text-lg font-bold font-display text-ink">3. Ephemeral Reports</h2>
            <p>
              Because ResumeRx follows a discard-after-processing model (see{' '}
              <Link to={ROUTES.PRIVACY} className="text-accent font-semibold hover:underline">Privacy</Link>
              ), reports may become unavailable once your session ends or after deletion. Please export your report as PDF before leaving.
            </p>
          </section>
        </div>
      </PageTransition>
    </Shell>
  );
};
