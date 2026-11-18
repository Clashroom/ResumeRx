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
        {/* Left: Wordmark (150% scale) */}
        <Wordmark size="xl" />

        {/* Center: Navigation Links (150% scale) */}
        <nav className="hidden md:flex items-center gap-[42px] text-[19.5px] font-medium text-neutral-600">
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

        {/* Right: Black pill CTA button (150% scale) */}
        <div className="flex items-center gap-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate(ROUTES.ANALYZE)}
            aria-label={nav.ctaAriaLabel}
            className="text-[18px] px-6 py-3 font-medium"
          >
            {nav.ctaButton}
          </Button>
        </div>
      </div>
    </header>
  );
};
