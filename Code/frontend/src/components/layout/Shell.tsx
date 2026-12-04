import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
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
      {showNav && (
        <Navbar
          minimal={minimalNav}
          backTo={backTo}
          backLabel={backLabel}
          showNewAnalysis={showNewAnalysis}
        />
      )}
      <main className={cn('flex-1 flex flex-col', className)}>
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};
