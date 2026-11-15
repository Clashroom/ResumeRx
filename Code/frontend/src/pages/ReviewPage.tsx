import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const ReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { review } = SITE_CONTENT;

  return (
    <Shell>
      <div className="swiss-container py-12 max-w-4xl">
        <div className="mb-8">
          <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
            Verification
          </span>
          <h1 className="text-3xl font-display font-bold text-ink">{review.pageTitle}</h1>
          <p className="text-muted text-sm mt-1">{review.pageSubtitle}</p>
        </div>

        <div className="p-4 rounded-xl border border-rule bg-mist mb-6">
          <p className="text-sm font-medium text-amber-800">{review.confidenceWarningBanner}</p>
        </div>

        <div className="flex gap-4">
          <Button variant="secondary" onClick={() => navigate(ROUTES.ANALYZE)}>
            {review.backButton}
          </Button>
          <Button variant="primary" onClick={() => navigate(ROUTES.PROGRESS('job-demo-123'))}>
            {review.primaryButton}
          </Button>
        </div>
      </div>
    </Shell>
  );
};
