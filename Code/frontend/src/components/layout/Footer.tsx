import React from 'react';
import { Link } from 'react-router-dom';
import { Wordmark } from '@/components/base/Wordmark';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-paper mt-auto py-12 no-print">
      <div className="swiss-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10">
          <div className="md:col-span-5 space-y-3">
            <Wordmark size="md" />
            <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
              {SITE_CONTENT.brand.tagline} Evidence-backed resume diagnostics with zero fabricated credentials.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-sm font-semibold text-ink mb-3">Product</p>
              <ul className="space-y-2">
                <li>
                  <Link to={ROUTES.ANALYZE} className="text-ink-muted hover:text-ink transition-colors">
                    Analyze Resume
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.RESOURCES} className="text-ink-muted hover:text-ink transition-colors">
                    Resources Library
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.REPORT('demo-report-01')} className="text-ink-muted hover:text-ink transition-colors">
                    Sample Report
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink mb-3">Transparency</p>
              <ul className="space-y-2">
                <li>
                  <Link to={ROUTES.ABOUT} className="text-ink-muted hover:text-ink transition-colors">
                    About & Rubric
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.PRIVACY} className="text-ink-muted hover:text-ink transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.TERMS} className="text-ink-muted hover:text-ink transition-colors">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink mb-3">Community</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={SITE_CONTENT.footer.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONTENT.footer.contactEmail}`}
                    className="text-ink-muted hover:text-ink transition-colors"
                  >
                    {SITE_CONTENT.footer.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-ink-muted">
          <span>{SITE_CONTENT.footer.copyright}</span>
          <span>{SITE_CONTENT.upload.privacyNote}</span>
        </div>
      </div>
    </footer>
  );
};
