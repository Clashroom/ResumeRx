import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { cn } from '@/utils/cn';

interface ShellProps {
  children: React.ReactNode;
  showNav?: boolean;
  showFooter?: boolean;
  className?: string;
}

export const Shell: React.FC<ShellProps> = ({
  children,
  showNav = true,
  showFooter = true,
  className,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink relative overflow-hidden">
      {showNav && <Navbar />}
      <main className={cn('flex-1 flex flex-col', className)}>
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};
