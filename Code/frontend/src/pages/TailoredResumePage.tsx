import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { MOCK_FINAL_REPORT } from '@/mock';

export const TailoredResumePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tailoredResume } = SITE_CONTENT;
  const report = MOCK_FINAL_REPORT;

  return (
    <Shell>
      <div className="swiss-container py-10 max-w-5xl">
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(ROUTES.REPORT(id || 'demo-report-01'))}
            className="mb-4"
          >
            {tailoredResume.actions.backToReport}
          </Button>
          <h1 className="text-3xl font-display font-bold text-ink">
            {tailoredResume.pageTitle}
          </h1>
          <p className="text-muted text-sm mt-1">{tailoredResume.pageSubtitle}</p>
        </div>

        {/* Honesty note */}
        <div className="p-4 rounded-xl border border-amber-200 bg-amber-50 mb-8">
          <h2 className="text-sm font-bold text-amber-900 mb-1">
            {tailoredResume.honestyFlags.sectionTitle}
          </h2>
          <p className="text-xs text-amber-800">
            {tailoredResume.honestyFlags.sectionSubtitle}
          </p>
        </div>

        {/* Tailored content box */}
        <div className="p-8 rounded-2xl border border-rule bg-paper whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink shadow-sm">
          {report.tailored_resume}
        </div>
      </div>
    </Shell>
  );
};
