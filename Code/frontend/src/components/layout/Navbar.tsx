import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Wordmark } from '@/components/base/Wordmark';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { nav } = SITE_CONTENT;

  return (
    <header className="w-full relative z-20">
      <div className="swiss-container py-6 flex items-center justify-between">
        {/* Left: Wordmark */}
        <Wordmark size="md" />

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-700">
          {nav.links
            .filter((link) => link.enabled)
            .map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
        </nav>

        {/* Right: Black pill CTA button */}
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate(ROUTES.ANALYZE)}
            aria-label={nav.ctaAriaLabel}
          >
            {nav.ctaButton}
          </Button>
        </div>
      </div>
    </header>
  );
};
