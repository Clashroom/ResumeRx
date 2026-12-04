import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, FileText } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';

interface StoredDraft {
  resumeText?: string;
  jdText?: string;
  ocrConfidence?: number;
  sourceFileNames?: string[];
}

function readDraft(): StoredDraft {
  try {
    const raw = sessionStorage.getItem('resumerx_draft');
    return raw ? (JSON.parse(raw) as StoredDraft) : {};
  } catch {
    return {};
  }
}

export const ReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { review } = SITE_CONTENT;
  const initial = readDraft();

  const [extractedText, setExtractedText] = useState(
    initial.jdText ||
      'Acme Cloud Systems — Senior Full-Stack Engineer\n\nRequirements:\n• 5+ years building performant web applications with modern React and strict TypeScript.\n• Deep relational schema design experience and query optimization in PostgreSQL.\n• Containerized multi-stage Docker builds and Kubernetes cluster deployment.'
  );
  const [submitting, setSubmitting] = useState(false);

  const confidence = initial.ocrConfidence ?? 0.94;
  const lowConfidence = confidence < 0.85 || extractedText.trim().length < 40;
  const wordCount = extractedText.trim() ? extractedText.trim().split(/\s+/).length : 0;

  const handleAnalyze = async () => {
    setSubmitting(true);
    try {
      const res = await api.startAnalyze({
        resume_text: initial.resumeText || 'Sample resume text',
        jd_text: extractedText.trim(),
      });
      navigate(ROUTES.PROGRESS(res.job_id));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="Back to Upload">
      <PageTransition className="swiss-container py-10 max-w-5xl">
        <div className="mb-8 pb-6 hairline-b">
          <span className="text-xs font-semibold text-accent uppercase tracking-widest block mb-2">
            Step 2 of 4 · OCR Verification
          </span>
          <h1 className="text-3xl font-display font-bold text-ink">{review.pageTitle}</h1>
          <p className="text-ink-muted text-sm sm:text-base mt-1.5">{review.pageSubtitle}</p>
        </div>

        {lowConfidence && (
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warn shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm font-medium text-amber-950">
              {extractedText.trim().length < 20
                ? review.emptyExtractionPrompt
                : review.confidenceWarningBanner}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="ocr-editor" className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {review.editorLabel}
              </label>
              <span className="text-xs font-medium text-muted tabular-nums">
                {wordCount} {review.wordCountLabel} · {Math.round(confidence * 100)}% confidence
              </span>
            </div>
            <textarea
              id="ocr-editor"
              rows={13}
              value={extractedText}
              onChange={(e) => setExtractedText(e.target.value)}
              placeholder={review.editorPlaceholder}
              className="w-full rounded-2xl border border-rule bg-paper p-4 text-sm text-ink leading-relaxed focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-2xl border border-rule bg-surface/70">
              <h2 className="text-sm font-bold text-ink mb-3">
                {review.comparisonSidebarTitle}
              </h2>
              {initial.sourceFileNames && initial.sourceFileNames.length > 0 ? (
                <ul className="space-y-2">
                  {initial.sourceFileNames.map((name) => (
                    <li key={name} className="flex items-center gap-2 text-xs text-ink-muted p-2.5 rounded-lg bg-paper border border-rule">
                      <FileText className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span className="truncate font-medium text-ink">{name}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-ink-muted">
                  Extracted text preview loaded. Fix any misread skill terms before running analysis.
                </p>
              )}
            </div>
          </aside>
        </div>

        <div className="flex items-center justify-between gap-4 pt-6 hairline-t">
          <Button variant="secondary" onClick={() => navigate(ROUTES.ANALYZE)}>
            {review.backButton}
          </Button>
          <Button
            variant="hero"
            disabled={extractedText.trim().length < 20 || submitting}
            onClick={handleAnalyze}
          >
            {submitting ? 'Starting pipeline...' : review.primaryButton}
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
