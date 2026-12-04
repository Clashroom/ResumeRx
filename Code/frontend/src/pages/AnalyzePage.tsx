import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Upload,
  FileText,
  Briefcase,
  ShieldCheck,
  EyeOff,
  X,
  ArrowUp,
  ArrowDown,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api, USE_MOCK } from '@/api';
import { clearDraftFiles, getDraftFiles, setDraftFiles } from '@/state/draftStore';
import { maskResumePii } from '@/utils/maskPii';
import { cn } from '@/utils/cn';

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

const SAMPLE_RESUME = `ALEX RIVERA
alex.rivera@example.com | (415) 555-0194 | San Francisco, CA | linkedin.com/in/alexrivera

SUMMARY
Full-Stack Engineer with 5 years building TypeScript/React web apps and Node.js/PostgreSQL services.

EXPERIENCE
Senior Software Engineer — Vertex Cloud Solutions (2024 – Present)
• Architected customer-facing React & TypeScript web app serving 120k MAU with 99.9% uptime.
• Optimized complex PostgreSQL queries and indexed partitioned tables, cutting p95 latency by 55%.
• Built REST microservices in Node.js and implemented GitHub Actions CI/CD with Vitest & Playwright (88% coverage).

Software Engineer — Horizon Labs (2022 – 2024)
• Integrated Redis for session caching and containerized local dev services with Docker.`;

const SAMPLE_JD = `Acme Cloud Systems — Senior Full-Stack Engineer

Requirements:
• 5+ years building performant web applications with modern React and strict TypeScript.
• Deep relational schema design, query optimization, and connection pooling in PostgreSQL.
• Design distributed event-driven systems handling high-concurrency workflows.
• Containerized multi-stage builds (Docker) and Kubernetes orchestration across multi-tenant clusters.
• Experience with GitHub Actions CI/CD and Redis in-memory caching patterns.`;

const DRAFT_STORAGE_KEY = 'resumerx_draft';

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
  consentChecked?: boolean;
}

function readStoredDraft(): StoredDraft {
  try {
    const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as StoredDraft;
  } catch {
    return {};
  }
}

const ScreenshotThumb: React.FC<{ file: File }> = ({ file }) => {
  const previewUrl = useMemo(() => URL.createObjectURL(file), [file]);

  useEffect(() => {
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  return (
    <img
      src={previewUrl}
      alt={`Preview of ${file.name}`}
      className="w-10 h-10 rounded-lg object-cover border border-rule shrink-0 bg-paper"
    />
  );
};

export const AnalyzePage: React.FC = () => {
  const navigate = useNavigate();
  const { upload } = SITE_CONTENT;
  const initialDraft = useMemo(() => readStoredDraft(), []);
  const initialFiles = useMemo(() => getDraftFiles(), []);

  // Resume state
  const [resumeMode, setResumeMode] = useState<'file' | 'text'>(
    initialDraft.resumeMode === 'text' ? 'text' : 'file'
  );
  const [resumeFile, setResumeFile] = useState<File | null>(initialFiles.resumeFile);
  const [resumeText, setResumeText] = useState(
    initialFiles.rawResumeText ?? initialDraft.resumeText ?? ''
  );
  const [dragActive, setDragActive] = useState(false);
  const [maskPii, setMaskPii] = useState(initialDraft.maskPii ?? true);
  const [showMaskPreview, setShowMaskPreview] = useState(false);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  // JD state
  const [jdTab, setJdTab] = useState<'paste' | 'screenshots' | 'pdf'>(
    initialDraft.jdMode === 'screenshots' || initialDraft.jdMode === 'pdf'
      ? initialDraft.jdMode
      : 'paste'
  );
  const [jdText, setJdText] = useState(initialDraft.jdText ?? '');
  const [jdUrl, setJdUrl] = useState(initialDraft.jdUrl ?? '');
  const [screenshots, setScreenshots] = useState<File[]>(initialFiles.jdScreenshots);
  const [screenshotsDragActive, setScreenshotsDragActive] = useState(false);
  const [jdPdf, setJdPdf] = useState<File | null>(initialFiles.jdPdf);
  const [jdPdfDragActive, setJdPdfDragActive] = useState(false);
  const screenshotsInputRef = useRef<HTMLInputElement>(null);
  const jdPdfInputRef = useRef<HTMLInputElement>(null);

  // Explicit opt-in consent & submission state
  const [consentChecked, setConsentChecked] = useState(initialDraft.consentChecked ?? false);

  useEffect(() => {
    setDraftFiles({
      resumeFile,
      jdScreenshots: screenshots,
      jdPdf,
      rawResumeText: resumeText,
    });
  }, [resumeFile, screenshots, jdPdf, resumeText]);

  useEffect(() => {
    try {
      const existing = readStoredDraft();
      const hasActiveOcrFiles =
        (jdTab === 'screenshots' && screenshots.length > 0) || (jdTab === 'pdf' && jdPdf !== null);
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          ...existing,
          resumeMode,
          resumeFileName: resumeFile ? resumeFile.name : undefined,
          resumeText: maskPii ? maskResumePii(resumeText) : resumeText,
          jdMode: jdTab,
          jdText,
          jdUrl,
          ocrConfidence: hasActiveOcrFiles ? existing.ocrConfidence : undefined,
          sourceFileNames: hasActiveOcrFiles ? existing.sourceFileNames : undefined,
          maskPii,
          consentChecked,
        })
      );
    } catch {
      // Ignore sessionStorage quota or privacy-mode errors
    }
  }, [resumeMode, resumeFile, resumeText, jdTab, jdText, jdUrl, screenshots.length, jdPdf, maskPii, consentChecked]);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const errorBannerRef = useRef<HTMLDivElement>(null);

  const hasValidResume =
    (resumeMode === 'file' && resumeFile !== null) ||
    (resumeMode === 'text' && resumeText.trim().length >= 30);

  const hasValidJd =
    (jdTab === 'paste' && jdText.trim().length >= 30) ||
    (jdTab === 'screenshots' && screenshots.length > 0) ||
    (jdTab === 'pdf' && jdPdf !== null);

  const canSubmit = hasValidResume && hasValidJd && consentChecked && !submitting;

  const missingRequirements = useMemo(() => {
    const missing: string[] = [];
    if (!hasValidResume) {
      missing.push(
        resumeMode === 'file'
          ? 'Upload a PDF or DOCX resume (or switch to Paste Text)'
          : 'Paste at least 30 characters of resume text'
      );
    }
    if (!hasValidJd) {
      missing.push(
        jdTab === 'paste'
          ? 'Paste at least 30 characters of the job description'
          : jdTab === 'screenshots'
            ? 'Upload at least 1 job description screenshot'
            : 'Upload a job description PDF'
      );
    }
    if (!consentChecked) {
      missing.push('Confirm consent to process documents in memory');
    }
    return missing;
  }, [hasValidResume, resumeMode, hasValidJd, jdTab, consentChecked]);

  const maskedPreviewText = useMemo(() => {
    if (resumeMode === 'file') {
      if (!resumeFile) return '';
      return maskPii
        ? `File ready: ${resumeFile.name} (${Math.max(1, Math.round(resumeFile.size / 1024))} KB)\n\nIn-memory redaction rules applied upon document text extraction:\n• Email addresses → [EMAIL REDACTED]\n• Phone numbers → [PHONE REDACTED]\n• LinkedIn / GitHub URLs → [PROFILE URL REDACTED]\n\nSkills, roles, dates, and project achievements remain intact.`
        : `File ready: ${resumeFile.name} (${Math.max(1, Math.round(resumeFile.size / 1024))} KB)\n\nPersonal detail masking is disabled for this session.`;
    }
    return maskPii ? maskResumePii(resumeText) : resumeText;
  }, [maskPii, resumeFile, resumeMode, resumeText]);

  const handleResumeFileSelect = (file: File | undefined) => {
    setErrorMsg(null);
    if (!file) return;
    const validExt = /\.(pdf|docx)$/i.test(file.name);
    if (!validExt) {
      setErrorMsg(upload.errors.invalidResumeType);
      return;
    }
    if (file.size === 0) {
      setErrorMsg(`File "${file.name}" is empty (0 bytes). Please choose a valid PDF or DOCX resume.`);
      return;
    }
    if (file.size > MAX_BYTES) {
      setErrorMsg(upload.errors.fileTooLarge);
      return;
    }
    setResumeFile(file);
    setResumeMode('file');
  };

  const handleScreenshotsSelect = (files: FileList | null) => {
    setErrorMsg(null);
    if (!files) return;
    const incoming = Array.from(files);
    for (const f of incoming) {
      if (!/\.(png|jpe?g|webp)$/i.test(f.name)) {
        setErrorMsg(`Unsupported format for "${f.name}". ${upload.errors.invalidScreenshotType}`);
        return;
      }
      if (f.size === 0) {
        setErrorMsg(`Screenshot "${f.name}" is empty (0 bytes). Please choose a valid image.`);
        return;
      }
      if (f.size > MAX_BYTES) {
        setErrorMsg(`"${f.name}" exceeds the 10 MB limit. ${upload.errors.fileTooLarge}`);
        return;
      }
    }
    const combined = [...screenshots, ...incoming];
    if (combined.length > 5) {
      setErrorMsg(upload.errors.tooManyScreenshots);
      return;
    }
    setScreenshots(combined);
    setDraftFiles({ reviewedJdText: undefined });
  };

  const moveScreenshot = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= screenshots.length) return;
    const copy = [...screenshots];
    const [moved] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, moved);
    setScreenshots(copy);
  };

  const handleJdPdfSelect = (file: File | undefined) => {
    setErrorMsg(null);
    if (!file) return;
    if (!/\.pdf$/i.test(file.name)) {
      setErrorMsg(upload.errors.invalidPdfType);
      return;
    }
    if (file.size === 0) {
      setErrorMsg(`PDF "${file.name}" is empty (0 bytes). Please choose a valid file.`);
      return;
    }
    if (file.size > MAX_BYTES) {
      setErrorMsg(upload.errors.fileTooLarge);
      return;
    }
    setJdPdf(file);
    setDraftFiles({ reviewedJdText: undefined });
  };

  const loadDemoSample = () => {
    setErrorMsg(null);
    setResumeMode('text');
    setResumeText(SAMPLE_RESUME);
    setJdTab('paste');
    setJdText(SAMPLE_JD);
  };

  const clearDraft = () => {
    setErrorMsg(null);
    setResumeFile(null);
    setResumeText('');
    setJdText('');
    setJdUrl('');
    setScreenshots([]);
    setJdPdf(null);
    setConsentChecked(false);
    setShowMaskPreview(false);
    clearDraftFiles();
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const showValidationError = (message: string, focusId?: string) => {
    setErrorMsg(message);
    window.requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      errorBannerRef.current?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
      if (focusId) {
        document.getElementById(focusId)?.focus();
      } else {
        errorBannerRef.current?.focus();
      }
    });
  };

  const handleSubmit = async () => {
    setErrorMsg(null);
    if (!hasValidResume) {
      showValidationError(
        upload.errors.missingResume,
        resumeMode === 'text' ? 'resume-textarea' : 'resume-dropzone'
      );
      return;
    }
    if (!hasValidJd) {
      const jdFocusId =
        jdTab === 'paste'
          ? 'jd-textarea'
          : jdTab === 'screenshots'
            ? 'jd-screenshots-dropzone'
            : 'jd-pdf-dropzone';
      showValidationError(upload.errors.missingJd, jdFocusId);
      return;
    }
    const trimmedUrl = jdUrl.trim();
    if (trimmedUrl && !/^https?:\/\/\S+\.\S+/i.test(trimmedUrl)) {
      showValidationError(
        'Please enter a valid job posting URL starting with http:// or https://, or clear the field.',
        'jd-url'
      );
      return;
    }
    if (!consentChecked) {
      showValidationError('Please confirm the consent checkbox above before running analysis.', 'consent-checkbox');
      return;
    }

    setSubmitting(true);
    try {
      if (jdTab === 'screenshots' || jdTab === 'pdf') {
        const ocrFiles = jdTab === 'screenshots' ? screenshots : jdPdf ? [jdPdf] : [];
        setDraftFiles({
          resumeFile,
          jdScreenshots: screenshots,
          jdPdf,
          reviewedJdText: undefined,
        });
        const extracted = await api.extractText(ocrFiles);
        sessionStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({
            resumeMode,
            resumeFileName: resumeFile?.name,
            resumeText: resumeMode === 'text' ? (maskPii ? maskResumePii(resumeText) : resumeText) : '',
            jdMode: jdTab,
            jdText: extracted.text,
            jdUrl: jdUrl.trim() || undefined,
            ocrConfidence: extracted.confidence,
            sourceFileNames: ocrFiles.map((f) => f.name),
            maskPii,
            consentChecked,
          })
        );
        navigate(ROUTES.REVIEW);
        return;
      }

      const finalResumeText =
        resumeMode === 'text' ? (maskPii ? maskResumePii(resumeText) : resumeText) : undefined;
      const trimmedJdUrl = jdUrl.trim();
      const combinedJdText = trimmedJdUrl
        ? `Job Posting Reference URL: ${trimmedJdUrl}\n\n${jdText.trim()}`
        : jdText.trim();
      const res = await api.startAnalyze({
        resume_file: resumeMode === 'file' && resumeFile ? resumeFile : undefined,
        resume_text: finalResumeText,
        jd_text: combinedJdText,
        mask_pii: maskPii,
      });
      navigate(ROUTES.PROGRESS(res.job_id), { state: { totalSteps: 3 } });
    } catch (err) {
      showValidationError(err instanceof Error ? err.message : 'Unable to start analysis.');
    } finally {
      setSubmitting(false);
    }
  };

  const jdWordCount = jdText.trim() ? jdText.trim().split(/\s+/).length : 0;
  const resumeWordCount = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;

  return (
    <Shell minimalNav backTo={ROUTES.HOME} backLabel="Back to Home">
      <PageTransition className="swiss-container py-10 max-w-5xl">
        {/* Header & Workflow Progress */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 hairline-b mb-8">
          <div className="space-y-2.5">
            <div aria-label="Workflow step" className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted">
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">Step 1</span>
              <span>{jdTab === 'paste' ? 'of 3' : 'of 4'}</span>
              <span aria-hidden="true">·</span>
              <span>Upload & Masking</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight">
              {upload.pageTitle}
            </h1>
            <p className="text-ink-muted text-sm sm:text-base max-w-2xl">
              {upload.pageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {(resumeText || jdText || jdUrl || resumeFile || screenshots.length > 0 || jdPdf) && (
              <Button variant="ghost" size="sm" type="button" onClick={clearDraft}>
                Clear form
              </Button>
            )}
            <ArrowFillButton
              variant="secondary"
              size="sm"
              btnText="Load sample resume & JD"
              circleIcon={Sparkles}
              onClick={loadDemoSample}
              className="shrink-0"
            />
          </div>
        </div>

        {USE_MOCK && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-accent-soft/60 text-xs text-ink flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>
              <strong>Demo mode active:</strong> Sample pipeline responses are enabled. Any submission previews the sample diagnostic workflow.
            </span>
          </div>
        )}

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit();
          }}
        >
        {/* Consent & Privacy Notice (Guide §8.2) */}
        <div className="p-4 sm:p-5 rounded-2xl border border-rule bg-surface/80 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5 stroke-[1.6]" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              <span className="font-semibold text-ink">Consent & Discard-After-Processing: </span>
              Your resume and job description are processed in memory only to generate this session’s report and are discarded afterward.
            </div>
          </div>
          <label className="inline-flex items-center gap-2.5 min-h-[44px] px-2 text-xs font-semibold text-ink shrink-0 cursor-pointer select-none">
            <input
              id="consent-checkbox"
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="w-4 h-4 accent-accent rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <span>I understand & consent</span>
          </label>
        </div>

        {/* Error Banner */}
        <AnimatePresence>
          {errorMsg && (
            <motion.div
              ref={errorBannerRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: SWISS_EASE }}
              role="alert"
              className="mb-6 p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 flex items-center justify-between gap-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-bad shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setErrorMsg(null)}
                aria-label="Dismiss error"
                className="min-w-[44px] min-h-[44px] -my-2 -mr-2 inline-flex items-center justify-center rounded-lg hover:bg-rose-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Two Equal Columns on Desktop (Guide §8.2) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Panel 1: Resume */}
          <div className="p-6 rounded-2xl border border-rule bg-paper flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold text-ink flex items-center gap-2">
                    <FileText className="w-4 h-4 stroke-[1.6] text-accent" aria-hidden="true" />
                    <span>{upload.resumePanel.title}</span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setResumeMode(resumeMode === 'file' ? 'text' : 'file');
                  }}
                  className="min-h-[44px] inline-flex items-center px-2.5 text-xs font-semibold text-accent hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {resumeMode === 'file' ? upload.resumePanel.pasteToggleText : upload.resumePanel.uploadToggleText}
                </button>
              </div>

              {resumeMode === 'file' ? (
                <div>
                  <input
                    ref={resumeInputRef}
                    type="file"
                    accept=".pdf,.docx"
                    className="sr-only"
                    aria-label="Upload resume file"
                    onChange={(e) => {
                      handleResumeFileSelect(e.target.files?.[0]);
                      e.currentTarget.value = '';
                    }}
                  />
                  {!resumeFile ? (
                    <div className="space-y-3">
                      {initialDraft.resumeFileName && resumeMode === 'file' && (
                        <p className="text-xs text-amber-900 bg-amber-50 rounded-xl px-3.5 py-2.5">
                          Previous file <strong>{initialDraft.resumeFileName}</strong> was cleared when the browser refreshed — select it below to continue.
                        </p>
                      )}
                      <div
                        id="resume-dropzone"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragActive(true);
                        }}
                        onDragLeave={() => setDragActive(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragActive(false);
                          handleResumeFileSelect(e.dataTransfer.files?.[0]);
                        }}
                        onClick={() => resumeInputRef.current?.click()}
                        role="button"
                        tabIndex={0}
                        aria-label={upload.resumePanel.dropzoneTitle}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            resumeInputRef.current?.click();
                          }
                        }}
                        className={cn(
                          'p-8 border-2 border-dashed rounded-xl text-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                          dragActive
                            ? 'border-accent bg-accent-soft/50'
                            : 'border-rule bg-surface/60 hover:border-accent/60'
                        )}
                      >
                        <Upload className="w-7 h-7 text-accent mx-auto mb-3 stroke-[1.5]" aria-hidden="true" />
                        <p className="text-sm font-semibold text-ink">{upload.resumePanel.dropzoneTitle}</p>
                        <p className="text-xs text-ink-muted mt-1">{upload.resumePanel.dropzonePrompt}</p>
                        <p className="text-xs text-muted mt-3">{upload.resumePanel.acceptedFormatsLabel}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/70 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <CheckCircle2 className="w-5 h-5 text-ok shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">{resumeFile.name}</p>
                          <p className="text-xs text-ink-muted">
                            {(resumeFile.size / 1024).toFixed(0)} KB · Ready for masking & parsing
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setResumeFile(null)}
                      >
                        {upload.resumePanel.removeFileButtonText}
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <label htmlFor="resume-textarea" className="sr-only">
                    {upload.resumePanel.textareaLabel}
                  </label>
                  <textarea
                    id="resume-textarea"
                    rows={8}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    onKeyDown={(e) => {
                      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !submitting) {
                        e.preventDefault();
                        void handleSubmit();
                      }
                    }}
                    aria-describedby={missingRequirements.length > 0 ? 'submit-requirements-hint' : undefined}
                    placeholder={upload.resumePanel.textareaPlaceholder}
                    className="w-full rounded-xl border border-rule bg-surface/50 p-3.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:bg-paper transition-colors"
                  />
                  <div className="flex items-center justify-between text-xs text-muted mt-2">
                    <span>{resumeWordCount} words · {resumeText.length} characters</span>
                    <span>Min. 30 characters · Ctrl+Enter to submit</span>
                  </div>
                </div>
              )}
            </div>

            {/* Masking Control & Preview */}
            <div className="mt-5 pt-4 hairline-t space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-medium text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={maskPii}
                    onChange={(e) => setMaskPii(e.target.checked)}
                    className="w-4 h-4 accent-accent rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                  <EyeOff className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Mask personal details (email, phone, profile links)</span>
                </label>

                {hasValidResume && (
                  <button
                    type="button"
                    onClick={() => setShowMaskPreview((v) => !v)}
                    className="min-h-[44px] inline-flex items-center px-2.5 text-xs font-semibold text-accent hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {showMaskPreview ? 'Hide masking preview' : 'Preview masked text'}
                  </button>
                )}
              </div>
              <p className="text-xs text-ink-muted">
                Masking strips only contact identifiers — your skills, experience bullets, projects, and dates remain intact for matching.
              </p>

              <AnimatePresence>
                {showMaskPreview && hasValidResume && (
                  <motion.pre
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.16, ease: SWISS_EASE }}
                    className="overflow-hidden p-3.5 rounded-xl bg-surface border border-rule text-xs text-ink-muted whitespace-pre-wrap font-mono leading-relaxed max-h-44 overflow-y-auto"
                  >
                    {maskedPreviewText}
                  </motion.pre>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Panel 2: Job Description */}
          <div className="p-6 rounded-2xl border border-rule bg-paper flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-ink flex items-center gap-2">
                  <Briefcase className="w-4 h-4 stroke-[1.6] text-accent" aria-hidden="true" />
                  <span>{upload.jdPanel.title}</span>
                </h2>
              </div>

              <AnimatedTabs
                layoutId="analyze-jd-tabs"
                ariaLabel="Job description input format"
                activeTab={jdTab}
                onChange={(t) => {
                  setErrorMsg(null);
                  setJdTab(t);
                }}
                tabs={[
                  { id: 'paste', label: upload.jdPanel.tabs.pasteText.label },
                  { id: 'screenshots', label: 'Screenshots' },
                  { id: 'pdf', label: 'PDF' },
                ]}
              />
            </div>

            {jdTab === 'paste' && (
              <div className="flex-1 flex flex-col gap-3">
                <div>
                  <label htmlFor="jd-url" className="block text-xs font-medium text-ink-muted mb-1">
                    Job posting URL (optional reference link — paste job description text below)
                  </label>
                  <input
                    id="jd-url"
                    type="text"
                    inputMode="url"
                    value={jdUrl}
                    onChange={(e) => setJdUrl(e.target.value)}
                    placeholder="https://company.com/careers/role"
                    aria-describedby={missingRequirements.length > 0 ? 'submit-requirements-hint' : undefined}
                    className="min-h-[44px] w-full rounded-xl border border-rule bg-surface/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:bg-paper"
                  />
                </div>
                <div className="flex-1 flex flex-col">
                  <label htmlFor="jd-textarea" className="sr-only">
                    Job description text
                  </label>
                  <textarea
                    id="jd-textarea"
                    rows={8}
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    onKeyDown={(e) => {
                      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !submitting) {
                        e.preventDefault();
                        void handleSubmit();
                      }
                    }}
                    aria-describedby={missingRequirements.length > 0 ? 'submit-requirements-hint' : undefined}
                    placeholder={upload.jdPanel.tabs.pasteText.placeholder}
                    className="w-full flex-1 rounded-xl border border-rule bg-surface/50 p-3.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:bg-paper transition-colors"
                  />
                  <div className="flex items-center justify-between text-xs text-muted mt-2">
                    <span>{jdWordCount} words · {jdText.length} characters</span>
                    <span>Min. 30 characters · Ctrl+Enter to submit</span>
                  </div>
                </div>
              </div>
            )}

            {jdTab === 'screenshots' && (
              <div className="space-y-4">
                <input
                  ref={screenshotsInputRef}
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp"
                  multiple
                  className="sr-only"
                  aria-label="Upload job description screenshots"
                  onChange={(e) => {
                    handleScreenshotsSelect(e.target.files);
                    e.currentTarget.value = '';
                  }}
                />
                <div
                  id="jd-screenshots-dropzone"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setScreenshotsDragActive(true);
                  }}
                  onDragLeave={() => setScreenshotsDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setScreenshotsDragActive(false);
                    handleScreenshotsSelect(e.dataTransfer.files);
                  }}
                  onClick={() => screenshotsInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  aria-label={upload.jdPanel.tabs.uploadScreenshots.subtitle}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      screenshotsInputRef.current?.click();
                    }
                  }}
                  className={cn(
                    'p-7 border-2 border-dashed rounded-xl text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                    screenshotsDragActive
                      ? 'border-accent bg-accent-soft/50'
                      : 'border-rule bg-surface/60 hover:border-accent/60'
                  )}
                >
                  <Upload className="w-6 h-6 text-accent mx-auto mb-2 stroke-[1.5]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-ink">
                    {upload.jdPanel.tabs.uploadScreenshots.subtitle}
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    {upload.jdPanel.tabs.uploadScreenshots.hint}
                  </p>
                </div>

                {screenshots.length > 0 && (
                  <div className="space-y-2">
                    {screenshots.map((file, idx) => (
                      <div
                        key={`${file.name}-${file.size}-${idx}`}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-rule bg-surface/50 text-xs"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ScreenshotThumb file={file} />
                          <div className="min-w-0">
                            <p className="font-medium text-ink truncate">
                              {idx + 1}. {file.name}
                            </p>
                            <p className="text-xs text-ink-muted">
                              {(file.size / 1024).toFixed(0)} KB
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => moveScreenshot(idx, -1)}
                            disabled={idx === 0}
                            aria-label={`Move ${file.name} up`}
                            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-paper disabled:opacity-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveScreenshot(idx, 1)}
                            disabled={idx === screenshots.length - 1}
                            aria-label={`Move ${file.name} down`}
                            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-paper disabled:opacity-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setScreenshots(screenshots.filter((_, i) => i !== idx))}
                            aria-label={`Remove ${file.name}`}
                            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-bad hover:bg-rose-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {jdTab === 'pdf' && (
              <div>
                <input
                  ref={jdPdfInputRef}
                  type="file"
                  accept=".pdf"
                  className="sr-only"
                  aria-label="Upload job description PDF"
                  onChange={(e) => {
                    handleJdPdfSelect(e.target.files?.[0]);
                    e.currentTarget.value = '';
                  }}
                />
                {!jdPdf ? (
                  <div
                    id="jd-pdf-dropzone"
                    onDragOver={(e) => {
                      e.preventDefault();
                      setJdPdfDragActive(true);
                    }}
                    onDragLeave={() => setJdPdfDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setJdPdfDragActive(false);
                      handleJdPdfSelect(e.dataTransfer.files?.[0]);
                    }}
                    onClick={() => jdPdfInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    aria-label={upload.jdPanel.tabs.uploadPdf.subtitle}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        jdPdfInputRef.current?.click();
                      }
                    }}
                    className={cn(
                      'p-8 border-2 border-dashed rounded-xl text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                      jdPdfDragActive
                        ? 'border-accent bg-accent-soft/50'
                        : 'border-rule bg-surface/60 hover:border-accent/60'
                    )}
                  >
                    <Upload className="w-7 h-7 text-accent mx-auto mb-3 stroke-[1.5]" aria-hidden="true" />
                    <p className="text-sm font-semibold text-ink">Select job description PDF</p>
                    <p className="text-xs text-muted mt-1">{upload.jdPanel.tabs.uploadPdf.subtitle}</p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/70 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <CheckCircle2 className="w-5 h-5 text-ok shrink-0" aria-hidden="true" />
                      <span className="text-sm font-semibold text-ink truncate">{jdPdf.name}</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setJdPdf(null)}>
                      Remove
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Single Primary Action Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 hairline-t">
          <div className="space-y-1.5">
            <p className="text-xs text-ink-muted">{upload.privacyNote}</p>
            {missingRequirements.length > 0 && (
              <p id="submit-requirements-hint" className="text-xs text-ink-muted">
                <strong className="text-ink">Still needed:</strong> {missingRequirements.join(' · ')}
              </p>
            )}
          </div>
          <ArrowFillButton
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitting}
            aria-disabled={!canSubmit}
            aria-describedby={missingRequirements.length > 0 ? 'submit-requirements-hint' : undefined}
            btnText={
              submitting
                ? upload.submittingButton
                : jdTab === 'paste'
                  ? upload.submitButton.replace(/\s*→\s*$/, '')
                  : 'Extract & Review Text'
            }
          />
        </div>
        </form>
      </PageTransition>
    </Shell>
  );
};
