import React from 'react';
import { Link } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const TermsPage: React.FC = () => {
  const { termsPage, footer } = SITE_CONTENT;

  return (
    <Shell>
      <PageTransition className="swiss-container py-10 lg:py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-8 hairline-b">
          <header className="lg:col-span-7">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight leading-[1.08]">
              {termsPage.title}
            </h1>
            <p className="text-base sm:text-lg text-ink-muted mt-3 leading-relaxed max-w-[60ch]">
              {termsPage.subtitle}
            </p>
            <p className="text-xs text-muted mt-3">
              Last updated: December 2026
            </p>
          </header>

          <nav
            aria-label="Terms table of contents"
            className="lg:col-span-5 p-5 rounded-2xl border border-rule bg-paper"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
              On this page
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-sm font-semibold text-accent">
              <li><a href="#purpose" className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Diagnostic Purpose</a></li>
              <li><a href="#accuracy" className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Candidate Responsibility</a></li>
              <li><a href="#acceptable-use" className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Acceptable Use</a></li>
              <li><a href="#availability" className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Ephemeral Processing</a></li>
              <li><a href="#third-party" className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Third-Party Resources</a></li>
              <li><a href="#license" className="py-1.5 inline-flex items-center hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Open-Source &amp; Disclaimer</a></li>
            </ul>
          </nav>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-ink-muted leading-relaxed max-w-[68ch]">
          <section id="purpose" className="space-y-2.5">
            <h2 className="text-xl font-bold font-display text-ink">1. Diagnostic Purpose & Scope</h2>
            <p>
              ResumeRx provides automated resume-to-job-description alignment diagnostics, evidence-backed gap breakdowns, phrasing suggestions, interview preparation prompts, and curated links to free third-party learning resources.
            </p>
            <p>
              ResumeRx is an informational pre-flight tool. It does not guarantee interviews, recruiter callbacks, applicant tracking system (ATS) outcomes, or job offers, and it does not constitute legal, career-counseling, or hiring advice.
            </p>
          </section>

          <section id="accuracy" className="space-y-2.5">
            <h2 className="text-xl font-bold font-display text-ink">2. Candidate Responsibility & Honesty</h2>
            <p>
              You retain full ownership of your resume and are solely responsible for reviewing every tailored bullet point, skill summary, and exported PDF before submitting an application to an employer.
            </p>
            <p>
              ResumeRx is built around zero fabrication: unverified job requirements are surfaced as Honesty Flags rather than inserted into your resume. Never add skills, metrics, or project claims that you have not genuinely practiced or delivered.
            </p>
          </section>

          <section id="acceptable-use" className="space-y-2.5">
            <h2 className="text-xl font-bold font-display text-ink">3. Acceptable Use & Input Limits</h2>
            <p>
              You may use ResumeRx to evaluate your own career documents or documents you are explicitly authorized to review. To keep the service reliable for everyone, please observe the following guidelines:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Respect documented upload limits (PDF or DOCX resumes up to 10 MB; up to 5 job description screenshots or 10-page PDFs).</li>
              <li>Use the PII masking step or redact sensitive third-party personal information before submitting documents.</li>
              <li>Do not attempt to automate bulk scraping, probe system internals, upload malicious files, or disrupt the analysis pipeline.</li>
            </ul>
          </section>

          <section id="availability" className="space-y-2.5">
            <h2 className="text-xl font-bold font-display text-ink">4. Ephemeral Processing & Data Retention</h2>
            <p>
              ResumeRx follows a discard-after-processing model (see our{' '}
              <Link to={ROUTES.PRIVACY} className="text-accent font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                Privacy Policy
              </Link>
              ). Source uploads are processed in memory for your active session and are not stored in a persistent user account database.
            </p>
            <p>
              Temporary OCR review drafts remain only in your browser’s session storage until your tab closes. Always download your PDF report or copy your tailored resume text before leaving or deleting your report.
            </p>
          </section>

          <section id="third-party" className="space-y-2.5">
            <h2 className="text-xl font-bold font-display text-ink">5. Third-Party Learning Resources</h2>
            <p>
              Our{' '}
              <Link to={ROUTES.RESOURCES} className="text-accent font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                Free Learning Resources
              </Link>{' '}
              index links to external documentation, open-source primers, courses, and interactive sandboxes. While every link is checked for free access at its verification date, external providers control their own content, availability, and terms of service.
            </p>
          </section>

          <section id="license" className="space-y-2.5">
            <h2 className="text-xl font-bold font-display text-ink">6. Open-Source License & Warranty Disclaimer</h2>
            <p>
              ResumeRx is open-source software provided “as is”, without warranty of any kind, express or implied, including fitness for a particular purpose or uninterrupted availability. You can inspect the source code, rubric methodology, and license terms in the{' '}
              <a
                href={footer.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                ResumeRx GitHub repository
              </a>
              .
            </p>
            <p>
              Questions, bug reports, or resource corrections can be sent to{' '}
              <a
                href={`mailto:${footer.contactEmail}`}
                className="text-accent font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {footer.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </PageTransition>
    </Shell>
  );
};
