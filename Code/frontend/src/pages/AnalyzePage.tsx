import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const AnalyzePage: React.FC = () => {
  const navigate = useNavigate();
  const { upload } = SITE_CONTENT;

  return (
    <Shell>
      <div className="swiss-container py-12 max-w-4xl">
        <div className="mb-10 text-center sm:text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
            Step 1 of 4
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink">
            {upload.pageTitle}
          </h1>
          <p className="text-muted text-sm sm:text-base mt-2">
            {upload.pageSubtitle}
          </p>
        </div>

        {/* Two-panel layout placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Panel 01: Resume */}
          <div className="p-6 rounded-2xl border border-rule bg-paper">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-7 rounded-full bg-ink text-paper text-xs font-bold flex items-center justify-center">
                {upload.resumePanel.stepNumber}
              </span>
              <h2 className="text-lg font-bold text-ink">
                {upload.resumePanel.title}
              </h2>
            </div>
            <div className="p-8 border-2 border-dashed border-rule rounded-xl text-center bg-mist/50">
              <p className="text-sm font-semibold text-ink">{upload.resumePanel.dropzoneTitle}</p>
              <p className="text-xs text-muted mt-1">{upload.resumePanel.acceptedFormatsLabel}</p>
            </div>
          </div>

          {/* Panel 02: JD */}
          <div className="p-6 rounded-2xl border border-rule bg-paper">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-7 rounded-full bg-ink text-paper text-xs font-bold flex items-center justify-center">
                {upload.jdPanel.stepNumber}
              </span>
              <h2 className="text-lg font-bold text-ink">
                {upload.jdPanel.title}
              </h2>
            </div>
            <div className="p-8 border border-rule rounded-xl text-center bg-mist/50">
              <p className="text-sm text-neutral-600">{upload.jdPanel.tabs.pasteText.placeholder}</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 hairline-t">
          <p className="text-xs text-muted">{upload.privacyNote}</p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate(ROUTES.PROGRESS('job-demo-123'))}
          >
            {upload.submitButton}
          </Button>
        </div>
      </div>
    </Shell>
  );
};
