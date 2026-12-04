import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, AlertTriangle, ArrowLeft, FileText } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { Button } from '@/components/base/Button';
import { EmptyState } from '@/components/base/EmptyState';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import { getDraftFiles, setDraftFiles } from '@/state/draftStore';
import { maskResumePii } from '@/utils/maskPii';

interface StoredDraft {
  resumeMode?: 'file' | 'text';
  resumeFileName?: string;
  resumeText?: string;
  jdMode?: 'paste' | 'screenshots' | 'pdf';
  jdText?: string;
  jdUrl?: string;
  ocrConfidence?: number;
  sourceFileNames?: string[];
  maskPii?: boolean;
}

function readDraft(): StoredDraft {
  try {
    const raw = sessionStorage.getItem('resumerx_draft');
    return raw ? (JSON.parse(raw) as StoredDraft) : {};
  } catch {
    return {};
  }
}

const SourceThumb: React.FC<{ file: File }> = ({ file }) => {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  return (
    <img
      src={url}
      alt={`Uploaded source ${file.name}`}
      className="w-12 h-12 rounded-lg object-cover border border-rule shrink-0 bg-paper"
    />
  );
};

export const ReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { review } = SITE_CONTENT;
  const initial = useMemo(() => readDraft(), []);
  const draftFiles = useMemo(() => getDraftFiles(), []);

  const hasDraftSource = Boolean(
    initial.jdText ||
      draftFiles.jdScreenshots.length > 0 ||
      draftFiles.jdPdf !== null ||
      (initial.sourceFileNames && initial.sourceFileNames.length > 0)
  );

  const [extractedText, setExtractedText] = useState(
    draftFiles.reviewedJdText ?? initial.jdText ?? ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setDraftFiles({ reviewedJdText: extractedText });
    try {
      const existing = readDraft();
      sessionStorage.setItem(
        'resumerx_draft',
        JSON.stringify({
          ...existing,
          jdText: extractedText,
        })
      );
    } catch {
      // Ignore sessionStorage errors
    }
  }, [extractedText]);

  const confidence = initial.ocrConfidence ?? 0.94;
  const lowConfidence = confidence < 0.85 || extractedText.trim().length < 40;
  const wordCount = extractedText.trim() ? extractedText.trim().split(/\s+/).length : 0;

  const hasAttachedResume =
    (initial.resumeMode === 'file' && draftFiles.resumeFile !== null) ||
    Boolean(initial.resumeText && initial.resumeText.trim().length >= 30);

  if (!hasDraftSource) {
    return (
      <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="Back to Upload">
        <PageTransition className="swiss-container py-16 max-w-xl">
          <EmptyState
            icon={<FileText className="w-5 h-5 text-accent" aria-hidden="true" />}
            title="No extracted job description yet"
            description="Upload job description screenshots or a PDF from the Upload & Masking screen first so we can extract and verify its text."
            actionLabel="Go to Upload & Masking"
            onAction={() => navigate(ROUTES.ANALYZE)}
          />
        </PageTransition>
      </Shell>
    );
  }

  const showReviewError = (message: string, focusId?: string) => {
    setErrorMsg(message);
    window.requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const banner = document.getElementById('review-error-banner');
      banner?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      if (focusId) {
        document.getElementById(focusId)?.focus();
      } else {
        banner?.focus();
      }
    });
  };

  const handleAnalyze = async () => {
    setErrorMsg(null);
    if (!hasAttachedResume) {
      showReviewError(
        'Your resume file is missing from this session (e.g. after a page refresh). Please return to Upload & Masking to re-attach it.'
      );
      return;
    }
    if (extractedText.trim().length < 20) {
      showReviewError(
        'Please ensure the extracted job description has at least 20 characters before running analysis.',
        'ocr-editor'
      );
      return;
    }

    setSubmitting(true);
    try {
      const trimmedJdUrl = initial.jdUrl?.trim();
      const combinedJdText = trimmedJdUrl
        ? `Job Posting Reference URL: ${trimmedJdUrl}\n\n${extractedText.trim()}`
        : extractedText.trim();
      const shouldMask = initial.maskPii ?? true;
      const preparedResumeText =
        initial.resumeMode === 'text' && (draftFiles.rawResumeText ?? initial.resumeText)
          ? shouldMask
            ? maskResumePii(draftFiles.rawResumeText ?? initial.resumeText ?? '')
            : (draftFiles.rawResumeText ?? initial.resumeText ?? '')
          : undefined;
      const res = await api.startAnalyze({
        resume_file: initial.resumeMode === 'file' && draftFiles.resumeFile ? draftFiles.resumeFile : undefined,
        resume_text: preparedResumeText,
        jd_text: combinedJdText,
        mask_pii: shouldMask,
      });
      navigate(ROUTES.PROGRESS(res.job_id), { state: { totalSteps: 4 } });
    } catch (err) {
      showReviewError(err instanceof Error ? err.message : 'Unable to start analysis. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="Back to Upload">
      <PageTransition className="swiss-container py-10 max-w-5xl">
        <div className="mb-8 pb-6 hairline-b space-y-2.5">
          <div aria-label="Workflow step" className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted">
            <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">Step 2</span>
            <span>of 4</span>
            <span aria-hidden="true">·</span>
            <span>Verify Extracted Text</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-ink">{review.pageTitle}</h1>
          <p className="text-ink-muted text-sm sm:text-base">{review.pageSubtitle}</p>
        </div>

        {!hasAttachedResume && !errorMsg && (
          <div role="alert" className="mb-6 p-4 rounded-xl border border-rose-200 bg-rose-50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm font-medium text-rose-900">
                Your resume file is missing from this session (e.g. after a page refresh). Re-attach it before starting analysis.
              </p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.ANALYZE)}>
              Re-attach Resume
            </Button>
          </div>
        )}

        {errorMsg && (
          <div
            id="review-error-banner"
            tabIndex={-1}
            role="alert"
            className="mb-6 p-4 rounded-xl border border-rose-200 bg-rose-50 flex flex-wrap items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm font-medium text-rose-900">{errorMsg}</p>
            </div>
            {!hasAttachedResume && (
              <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.ANALYZE)}>
                Re-attach Resume
              </Button>
            )}
          </div>
        )}

        {lowConfidence && (
          <div
            id="ocr-confidence-warning"
            className="p-4 rounded-xl border border-amber-200 bg-amber-50 mb-6 flex items-start gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm font-medium text-amber-950 space-y-1">
              <p>
                {extractedText.trim().length < 20
                  ? review.emptyExtractionPrompt
                  : review.confidenceWarningBanner}
              </p>
              <p className="text-xs font-normal text-amber-900">
                Tip: Fix garbled skill names directly in the editor, or return to upload higher-resolution screenshots / paste text.
              </p>
            </div>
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
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !submitting) {
                  e.preventDefault();
                  void handleAnalyze();
                }
              }}
              aria-describedby={lowConfidence ? 'ocr-confidence-warning' : undefined}
              placeholder={review.editorPlaceholder}
              className="w-full rounded-2xl border border-rule bg-paper p-4 text-sm text-ink leading-relaxed focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <p className="text-xs text-muted mt-1.5">
              Min. 20 characters · Ctrl+Enter to submit
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-2xl border border-rule bg-surface/70 space-y-3">
              <h2 className="text-sm font-bold text-ink">
                {review.comparisonSidebarTitle}
              </h2>
              {draftFiles.jdScreenshots.length > 0 ? (
                <ul className="space-y-2">
                  {draftFiles.jdScreenshots.map((file, idx) => (
                    <li key={`${file.name}-${idx}`} className="flex items-center gap-3 text-xs text-ink-muted p-2.5 rounded-lg bg-paper border border-rule">
                      <SourceThumb file={file} />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink">{idx + 1}. {file.name}</p>
                        <p className="text-xs text-ink-muted">{Math.max(1, Math.round(file.size / 1024))} KB</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : initial.sourceFileNames && initial.sourceFileNames.length > 0 ? (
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
              {(draftFiles.resumeFile || initial.resumeFileName) && (
                <div className="pt-2 border-t border-rule text-xs text-ink-muted">
                  <span className="font-semibold text-ink">
                    {draftFiles.resumeFile ? 'Resume attached: ' : 'Resume missing (re-attach required): '}
                  </span>
                  {draftFiles.resumeFile?.name ?? initial.resumeFileName}
                </div>
              )}
            </div>
          </aside>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 hairline-t">
          <Button variant="secondary" size="md" onClick={() => navigate(ROUTES.ANALYZE)}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{review.backButton.replace(/^[←→\s]+|[←→\s]+$/g, '')}</span>
          </Button>
          <ArrowFillButton
            variant="primary"
            size="md"
            disabled={submitting}
            aria-disabled={extractedText.trim().length < 20 || submitting}
            onClick={handleAnalyze}
            btnText={
              submitting
                ? 'Starting pipeline...'
                : review.primaryButton.replace(/^[←→\s]+|[←→\s]+$/g, '')
            }
          />
        </div>
      </PageTransition>
    </Shell>
  );
};
