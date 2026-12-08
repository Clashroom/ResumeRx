import React from 'react';
import { Link } from 'react-router-dom';
import { Wordmark } from '@/components/base/Wordmark';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { ArrowUpRight } from 'lucide-react';

const footerLinkClass =
  'py-1 inline-flex items-center whitespace-nowrap text-ink-muted hover:text-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-paper hairline-t mt-auto py-7 sm:py-8 no-print">
      <div className="swiss-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-5 sm:pb-6">
          <div className="md:col-span-5 space-y-2">
            <Wordmark size="md" />
            <p className="text-sm text-ink-muted max-w-xs leading-relaxed">
              {SITE_CONTENT.brand.tagline} Evidence-backed resume diagnostics with zero fabricated credentials.
            </p>
          </div>

          <div className="md:col-span-7 md:pr-8 lg:pr-16 grid grid-cols-2 sm:flex sm:flex-nowrap sm:items-start sm:justify-between gap-x-5 lg:gap-x-8 gap-y-5 text-sm">
            <div>
              <p className="text-sm font-semibold text-ink mb-1.5">Product</p>
              <ul className="space-y-0.5">
                <li>
                  <Link to={ROUTES.ANALYZE} className={footerLinkClass}>
                    Analyze Resume
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.RESOURCES} className={footerLinkClass}>
                    Resources Library
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.REPORT('demo-report-01')} className={footerLinkClass}>
                    Sample Report
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink mb-1.5">Transparency</p>
              <ul className="space-y-0.5">
                <li>
                  <Link to={ROUTES.ABOUT} className={footerLinkClass}>
                    About & Rubric
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.PRIVACY} className={footerLinkClass}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.TERMS} className={footerLinkClass}>
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink mb-1.5">Community</p>
              <ul className="space-y-0.5">
                <li>
                  <a
                    href={SITE_CONTENT.footer.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${footerLinkClass} gap-1`}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONTENT.footer.contactEmail}`}
                    className={footerLinkClass}
                  >
                    {SITE_CONTENT.footer.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-ink-muted">
          <span>{SITE_CONTENT.footer.copyright}</span>
          <span>{SITE_CONTENT.upload.privacyNote}</span>
        </div>
      </div>
    </footer>
  );
};
