import React from 'react';
import { Link } from 'react-router-dom';
import { EyeOff, ShieldCheck, Trash2 } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const PrivacyPage: React.FC = () => {
  const { privacyPage } = SITE_CONTENT;

  return (
    <Shell>
      <PageTransition className="swiss-container py-12 max-w-3xl space-y-10">
        <header className="pb-8 hairline-b">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink">
            {privacyPage.title}
          </h1>
          <p className="text-base text-ink-muted mt-3 leading-relaxed">
            {privacyPage.subtitle}
          </p>
        </header>

        {/* Plain-language summary first */}
        <section className="grid grid-cols-1 gap-4">
          <div className="p-5 rounded-2xl border border-rule bg-surface/60 flex items-start gap-3.5">
            <EyeOff className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-ink">Personal identifiers are masked</h2>
              <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                Before text is evaluated, you can preview and redact email addresses, phone numbers, and personal profile URLs so analysis focuses purely on skills and project evidence.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-rule bg-surface/60 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-ok shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-ink">In-memory session processing</h2>
              <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                ResumeRx does not require accounts and does not store your documents in a permanent user database or use uploaded resumes to train models.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-rule bg-surface/60 flex items-start gap-3.5">
            <Trash2 className="w-5 h-5 text-ink shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-ink">Discard-after-processing & instant delete</h2>
              <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                Reports are ephemeral. Download your PDF before leaving the Report page, or click “Delete my report” to clear the session immediately.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4 text-sm text-ink-muted leading-relaxed pt-4 hairline-t max-w-[68ch]">
          <h2 className="text-lg font-bold font-display text-ink">Technical Details</h2>
          <p>
            Uploaded files (PDF, DOCX, or JD screenshots) are parsed solely to extract plain text for the multi-agent pipeline. Session drafts for OCR review live temporarily in your browser’s `sessionStorage` and clear automatically when your tab closes.
          </p>
          <p>
            Questions? Contact <a href={`mailto:${SITE_CONTENT.footer.contactEmail}`} className="text-accent font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{SITE_CONTENT.footer.contactEmail}</a> or review our{' '}
            <Link to={ROUTES.TERMS} className="text-accent font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Terms of Use</Link>.
          </p>
        </section>
      </PageTransition>
    </Shell>
  );
};
