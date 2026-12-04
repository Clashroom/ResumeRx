import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { Wordmark } from '@/components/base/Wordmark';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

interface NavbarProps {
  /** Simplified header for Analyze, Review, Progress, and Report screens (Guide §3) */
  minimal?: boolean;
  backTo?: string;
  backLabel?: string;
  showNewAnalysis?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  minimal = false,
  backTo = ROUTES.HOME,
  backLabel = 'Home',
  showNewAnalysis = false,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { nav } = SITE_CONTENT;

  if (minimal) {
    return (
      <header className="w-full relative bg-paper hairline-b no-print">
        <div className="swiss-container py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Wordmark size="lg" />
          </div>
          <div className="flex items-center gap-2.5">
            <Button variant="ghost" size="sm" onClick={() => navigate(backTo)}>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{backLabel}</span>
            </Button>
            {showNewAnalysis && (
              <Button variant="primary" size="sm" onClick={() => navigate(ROUTES.ANALYZE)}>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>New Analysis</span>
              </Button>
            )}
          </div>
        </div>
      </header>
    );
  }

  const resolveLinkTarget = (label: string, href: string) => {
    if (label === 'Resources') return { type: 'route' as const, to: ROUTES.RESOURCES };
    if (label === 'About') return { type: 'route' as const, to: ROUTES.ABOUT };
    if (location.pathname === ROUTES.HOME) return { type: 'anchor' as const, to: href };
    return { type: 'route' as const, to: `/${href}` };
  };

  return (
    <header className="w-full relative">
      {/* Bottom thin grey hairline at z-0 so the top-right blue ribbon (z-[5]) masks it seamlessly */}
      <div
        className="absolute bottom-0 inset-x-0 h-px bg-neutral-200/90 z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Interactive navbar content at z-20 so Wordmark, links, and Get Started sit above background shapes */}
      <div className="swiss-container relative z-20 py-5 flex items-center justify-between gap-6">
        {/* Left: Wordmark */}
        <Wordmark size="xl" />

        {/* Right: Navigation Quicklinks + Black pill CTA button pulled slightly inward from right edge */}
        <div className="flex items-center gap-10 lg:gap-16 lg:mr-0">
          <nav className="hidden md:flex items-center gap-[34px] text-[15.5px] font-medium text-neutral-600" aria-label="Primary">
            {nav.links
              .filter((link) => link.enabled)
              .map((link) => {
                const target = resolveLinkTarget(link.label, link.href);
                if (target.type === 'route') {
                  return (
                    <Link
                      key={link.label}
                      to={target.to}
                      className="transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  );
                }
                return (
                  <a
                    key={link.label}
                    href={target.to}
                    className="transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                );
              })}
          </nav>

          <ArrowFillButton
            btnText={nav.ctaButton}
            href={ROUTES.ANALYZE}
            onClick={(e) => {
              e.preventDefault();
              navigate(ROUTES.ANALYZE);
            }}
            aria-label={nav.ctaAriaLabel}
            size="sm"
            bgColor="#0A0A0A"
            borderColor="#0A0A0A"
            textColor="#FFFFFF"
            fillBgColor="#FFFFFF"
            fillTextColor="#0A0A0A"
            hoverFillBgColor="#FFFFFF"
            hoverFillTextColor="#0A0A0A"
            arrowColor="#0A0A0A"
            hoverArrowColor="#0A0A0A"
            className="shadow-sm font-medium"
          />
        </div>
      </div>
    </header>
  );
};
