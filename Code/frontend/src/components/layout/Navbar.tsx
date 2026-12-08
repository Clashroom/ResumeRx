import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Menu, Plus, X } from 'lucide-react';
import { Wordmark } from '@/components/base/Wordmark';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { SWISS_EASE } from '@/utils/motion';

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
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { nav } = SITE_CONTENT;
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const shouldRestoreFocusRef = useRef(true);

  useEffect(() => {
    if (!mobileOpen) return;
    shouldRestoreFocusRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const prevFocus = document.activeElement as HTMLElement | null;
    const drawerEl = drawerRef.current;
    const toggleEl = toggleBtnRef.current;

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = drawerEl?.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (e.key === 'Tab' && drawerEl) {
        const focusables = Array.from(
          drawerEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        shouldRestoreFocusRef.current = false;
        setMobileOpen(false);
      }
    };
    mediaQuery.addEventListener('change', handleViewportChange);

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      mediaQuery.removeEventListener('change', handleViewportChange);
      document.removeEventListener('keydown', handleKeyDown);
      if (shouldRestoreFocusRef.current) {
        if (prevFocus && typeof prevFocus.focus === 'function') {
          prevFocus.focus();
        } else {
          toggleEl?.focus();
        }
      }
    };
  }, [mobileOpen]);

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
              <ArrowFillButton
                variant="dark"
                size="sm"
                btnText="New Analysis"
                href={ROUTES.ANALYZE}
                circleIcon={Plus}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ROUTES.ANALYZE);
                }}
                className="font-medium"
              />
            )}
          </div>
        </div>
      </header>
    );
  }

  const isHomePage = location.pathname === ROUTES.HOME;
  const shouldAnimateHero = isHomePage && !prefersReducedMotion;

  const routeMap: Record<(typeof nav.links)[number]['label'], string> = {
    Home: ROUTES.HOME,
    Resources: ROUTES.RESOURCES,
    About: ROUTES.ABOUT,
  };

  const visibleLinks = nav.links
    .filter((link) => link.enabled)
    .map((link) => ({
      label: link.label,
      type: 'route' as const,
      to: routeMap[link.label],
    }));

  return (
    <header className="w-full relative no-print">
      {/* Bottom hairline using semi-transparent ink so it merges naturally over blue background shapes */}
      {shouldAnimateHero ? (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: SWISS_EASE }}
          className="absolute bottom-0 inset-x-0 h-px bg-ink/[0.11] origin-left z-0 pointer-events-none"
          aria-hidden="true"
        />
      ) : (
        <div
          className="absolute bottom-0 inset-x-0 h-px bg-ink/[0.11] z-0 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Interactive navbar content at z-20 so Wordmark, links, and Get Started sit above background shapes */}
      <motion.div
        initial={shouldAnimateHero ? { opacity: 0, y: -8 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06, ease: SWISS_EASE }}
        className="swiss-container relative z-20 py-4 sm:py-5 flex items-center justify-between gap-4 sm:gap-6"
      >
        {/* Left: Wordmark */}
        <Wordmark size="xl" />

        {/* Right: Navigation Quicklinks + CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 sm:gap-6 lg:gap-14">
          <nav
            className="hidden md:flex items-center gap-[34px] text-[15.5px] font-medium text-ink"
            aria-label="Primary"
          >
            {visibleLinks.map((link) => {
              if (link.type === 'route') {
                const isActive =
                  link.to === ROUTES.HOME
                    ? location.pathname === ROUTES.HOME
                    : location.pathname.startsWith(link.to);
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[44px] inline-flex items-center transition-colors hover:underline decoration-2 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-md px-1.5 py-1 rounded-md ${
                      isActive ? 'text-accent font-semibold' : 'text-ink'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <a
                  key={link.label}
                  href={link.to}
                  className="min-h-[44px] inline-flex items-center text-ink transition-colors hover:underline decoration-2 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-md px-1.5 py-1 rounded-md"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden sm:block">
            <ArrowFillButton
              variant="dark"
              size="sm"
              btnText={nav.ctaButton}
              href={ROUTES.ANALYZE}
              onClick={(e) => {
                e.preventDefault();
                navigate(ROUTES.ANALYZE);
              }}
              aria-label={nav.ctaAriaLabel}
              className="font-medium"
            />
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-rule bg-paper text-ink hover:bg-surface cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 stroke-[2]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[2]" aria-hidden="true" />
            )}
          </button>
        </div>
      </motion.div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 z-[15] bg-ink/20"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div
            ref={drawerRef}
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="md:hidden absolute top-full inset-x-0 z-30 bg-paper border-b border-rule"
          >
            <div className="swiss-container pt-3 pb-1 flex items-center justify-between border-b border-rule/60">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] -mr-2 inline-flex items-center justify-center rounded-full text-ink hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-5 h-5 stroke-[2]" aria-hidden="true" />
              </button>
            </div>
            <nav className="swiss-container py-4 flex flex-col gap-2" aria-label="Mobile Primary">
              {visibleLinks.map((link) => {
                if (link.type === 'route') {
                  const isActive =
                    link.to === ROUTES.HOME
                      ? location.pathname === ROUTES.HOME
                      : location.pathname.startsWith(link.to);
                  return (
                    <Link
                      key={link.label}
                      to={link.to}
                      onClick={() => {
                        shouldRestoreFocusRef.current = false;
                        setMobileOpen(false);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[44px] px-3 rounded-xl flex items-center text-base font-medium transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive ? 'text-accent font-semibold bg-accent-soft/40' : 'text-ink'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                }
                return (
                  <a
                    key={link.label}
                    href={link.to}
                    onClick={() => {
                      shouldRestoreFocusRef.current = false;
                      setMobileOpen(false);
                    }}
                    className="min-h-[44px] px-3 rounded-xl flex items-center text-base font-medium text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-3 mt-1 border-t border-rule sm:hidden">
                <ArrowFillButton
                  variant="dark"
                  size="md"
                  btnText={nav.ctaButton}
                  href={ROUTES.ANALYZE}
                  onClick={(e) => {
                    e.preventDefault();
                    shouldRestoreFocusRef.current = false;
                    setMobileOpen(false);
                    navigate(ROUTES.ANALYZE);
                  }}
                  aria-label={nav.ctaAriaLabel}
                  className="w-full"
                />
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};
