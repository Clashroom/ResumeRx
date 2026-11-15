import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const ProgressPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { progress } = SITE_CONTENT;

  return (
    <Shell>
      <div className="swiss-container py-12 max-w-3xl">
        <div className="mb-8">
          <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
            Real-time Pipeline
          </span>
          <h1 className="text-3xl font-display font-bold text-ink">{progress.pageTitle}</h1>
          <p className="text-muted text-sm mt-1">{progress.pageSubtitle}</p>
        </div>

        <div className="p-6 rounded-2xl border border-rule bg-paper space-y-4 mb-8">
          {Object.entries(progress.agents).map(([key, agent]) => (
            <div key={key} className="flex items-center justify-between py-2 hairline-b last:border-b-0">
              <div>
                <p className="text-sm font-bold text-ink">{agent.name}</p>
                <p className="text-xs text-muted">{agent.description}</p>
              </div>
              <span className="text-xs font-medium text-emerald-600">Done</span>
            </div>
          ))}
        </div>

        <Button variant="primary" onClick={() => navigate(ROUTES.REPORT(id || 'demo-report-01'))}>
          View Report →
        </Button>
      </div>
    </Shell>
  );
};
