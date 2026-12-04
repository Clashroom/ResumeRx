import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageBackdropShapes } from '@/components/hero/HeroGraphic';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/config/routes';

interface ShellProps {
  children: React.ReactNode;
  showNav?: boolean;
  showFooter?: boolean;
  minimalNav?: boolean;
  backTo?: string;
  backLabel?: string;
  showNewAnalysis?: boolean;
  className?: string;
}

export const Shell: React.FC<ShellProps> = ({
  children,
  showNav = true,
  showFooter = true,
  minimalNav = false,
  backTo = ROUTES.HOME,
  backLabel = 'Home',
  showNewAnalysis = false,
  className,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink relative overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-ink focus:text-paper focus:text-sm focus:font-semibold focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Skip to main content
      </a>
      {showNav && <PageBackdropShapes subtle={minimalNav} />}
      {showNav && (
        <div className="relative z-20">
          <Navbar
            minimal={minimalNav}
            backTo={backTo}
            backLabel={backLabel}
            showNewAnalysis={showNewAnalysis}
          />
        </div>
      )}
      <main id="main-content" tabIndex={-1} className={cn('relative z-10 flex-1 flex flex-col focus:outline-none', className)}>
        {children}
      </main>
      {showFooter && (
        <div className="relative z-[5]">
          <Footer />
        </div>
      )}
    </div>
  );
};
