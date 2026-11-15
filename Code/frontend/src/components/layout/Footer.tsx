import React from 'react';
import { Wordmark } from '@/components/base/Wordmark';
import { SITE_CONTENT } from '@/config/content';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full hairline-t bg-paper mt-auto py-8">
      <div className="swiss-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex items-center gap-3">
          <Wordmark size="sm" asLink={false} />
          <span>•</span>
          <span>{SITE_CONTENT.brand.tagline}</span>
        </div>
        <div>
          <span>{SITE_CONTENT.upload.privacyNote}</span>
        </div>
      </div>
    </footer>
  );
};
