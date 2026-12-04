import React, { useMemo, useRef, useState } from 'react';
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
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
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

function maskResumePii(text: string): string {
  return text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL REDACTED]')
    .replace(/(\+?\d[\d\s\-()]{7,}\d)/g, '[PHONE REDACTED]')
    .replace(/(https?:\/\/)?(www\.)?(linkedin\.com\/in\/|github\.com\/)[A-Za-z0-9_-]+/gi, '[PROFILE URL REDACTED]');
}

export const AnalyzePage: React.FC = () => {
  const navigate = useNavigate();
  const { upload } = SITE_CONTENT;

  // Resume state
  const [resumeMode, setResumeMode] = useState<'file' | 'text'>('file');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [maskPii, setMaskPii] = useState(true);
  const [showMaskPreview, setShowMaskPreview] = useState(false);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  // JD state
  const [jdTab, setJdTab] = useState<'paste' | 'screenshots' | 'pdf'>('paste');
  const [jdText, setJdText] = useState('');
  const [jdUrl, setJdUrl] = useState('');
  const [screenshots, setScreenshots] = useState<File[]>([]);
  const [jdPdf, setJdPdf] = useState<File | null>(null);
  const screenshotsInputRef = useRef<HTMLInputElement>(null);
  const jdPdfInputRef = useRef<HTMLInputElement>(null);

  // Consent & submission
  const [consentChecked, setConsentChecked] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const hasValidResume =
    (resumeMode === 'file' && resumeFile !== null) ||
    (resumeMode === 'text' && resumeText.trim().length >= 30);

  const hasValidJd =
    (jdTab === 'paste' && jdText.trim().length >= 30) ||
    (jdTab === 'screenshots' && screenshots.length > 0) ||
    (jdTab === 'pdf' && jdPdf !== null);

  const canSubmit = hasValidResume && hasValidJd && consentChecked && !submitting;

  const maskedPreviewText = useMemo(() => {
    const source =
      resumeMode === 'text'
        ? resumeText
        : resumeFile
          ? `[Uploaded document: ${resumeFile.name} — personal header fields will be masked on extraction]\n\n${maskResumePii(SAMPLE_RESUME)}`
          : '';
    return maskPii ? maskResumePii(source) : source;
  }, [maskPii, resumeFile, resumeMode, resumeText]);

  const handleResumeFileSelect = (file: File | undefined) => {
    setErrorMsg(null);
    if (!file) return;
    const validExt = /\.(pdf|docx)$/i.test(file.name);
    if (!validExt) {
      setErrorMsg(upload.errors.invalidResumeType);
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
        setErrorMsg(upload.errors.invalidScreenshotType);
        return;
      }
      if (f.size > MAX_BYTES) {
        setErrorMsg(upload.errors.fileTooLarge);
        return;
      }
    }
    const combined = [...screenshots, ...incoming];
    if (combined.length > 5) {
      setErrorMsg(upload.errors.tooManyScreenshots);
      return;
    }
    setScreenshots(combined);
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
    if (file.size > MAX_BYTES) {
      setErrorMsg(upload.errors.fileTooLarge);
      return;
    }
    setJdPdf(file);
  };

  const loadDemoSample = () => {
    setErrorMsg(null);
    setResumeMode('text');
    setResumeText(SAMPLE_RESUME);
    setJdTab('paste');
    setJdText(SAMPLE_JD);
    setConsentChecked(true);
  };

  const handleSubmit = async () => {
    setErrorMsg(null);
    if (!hasValidResume) {
      setErrorMsg(upload.errors.missingResume);
      return;
    }
    if (!hasValidJd) {
      setErrorMsg(upload.errors.missingJd);
      return;
    }

    setSubmitting(true);
    try {
      if (jdTab === 'screenshots' || jdTab === 'pdf') {
        const ocrFiles = jdTab === 'screenshots' ? screenshots : jdPdf ? [jdPdf] : [];
        const extracted = await api.extractText(ocrFiles);
        sessionStorage.setItem(
          'resumerx_draft',
          JSON.stringify({
            resumeMode,
            resumeFileName: resumeFile?.name,
            resumeText: resumeMode === 'text' ? (maskPii ? maskResumePii(resumeText) : resumeText) : '',
            jdMode: jdTab,
            jdText: extracted.text,
            ocrConfidence: extracted.confidence,
            sourceFileNames: ocrFiles.map((f) => f.name),
            maskPii,
          })
        );
        navigate(ROUTES.REVIEW);
        return;
      }

      const finalResumeText =
        resumeMode === 'text' ? (maskPii ? maskResumePii(resumeText) : resumeText) : undefined;
      const res = await api.startAnalyze({
        resume_file: resumeMode === 'file' && resumeFile ? resumeFile : undefined,
        resume_text: finalResumeText,
        jd_text: jdText.trim(),
      });
      navigate(ROUTES.PROGRESS(res.job_id));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to start analysis.');
    } finally {
      setSubmitting(false);
    }
  };

  const jdWordCount = jdText.trim() ? jdText.trim().split(/\s+/).length : 0;
  const resumeWordCount = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;

  return (
    <Shell minimalNav backTo={ROUTES.HOME} backLabel="Back to Home">
      <PageTransition className="swiss-container py-10 max-w-5xl">
        {/* Stepper & Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 hairline-b mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent mb-2">
              <span>Step 1 of 4</span>
              <span aria-hidden="true">·</span>
              <span className="text-muted">Upload & Masking</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-tight">
              {upload.pageTitle}
            </h1>
            <p className="text-ink-muted text-sm sm:text-base mt-2 max-w-2xl">
              {upload.pageSubtitle}
            </p>
          </div>

          <Button variant="secondary" size="sm" onClick={loadDemoSample} className="shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>Load sample resume & JD</span>
          </Button>
        </div>

        {/* Consent & Privacy Notice (Guide §8.2) */}
        <div className="p-4 sm:p-5 rounded-2xl border border-rule bg-surface/80 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-ok shrink-0 mt-0.5 stroke-[1.6]" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              <span className="font-semibold text-ink">Consent & Discard-After-Processing: </span>
              Your resume and job description are processed in memory only to generate this session’s report and are discarded afterward.
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink shrink-0 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="w-4 h-4 accent-accent rounded cursor-pointer"
            />
            <span>I understand & consent</span>
          </label>
        </div>

        {/* Error Banner */}
        <AnimatePresence>
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: SWISS_EASE }}
              role="alert"
              className="mb-6 p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-bad shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setErrorMsg(null)}
                aria-label="Dismiss error"
                className="p-1 rounded hover:bg-rose-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Two Equal Columns on Desktop (Guide §8.2) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Panel 01: Resume */}
          <div className="p-6 rounded-2xl border border-rule bg-paper flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-ink text-paper text-xs font-bold flex items-center justify-center tabular-nums">
                    {upload.resumePanel.stepNumber}
                  </span>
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
                  className="text-xs font-semibold text-accent hover:underline cursor-pointer"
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
                    onChange={(e) => handleResumeFileSelect(e.target.files?.[0])}
                  />
                  {!resumeFile ? (
                    <div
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
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          resumeInputRef.current?.click();
                        }
                      }}
                      className={cn(
                        'p-8 border-2 border-dashed rounded-xl text-center transition-colors duration-150 cursor-pointer',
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
                    placeholder={upload.resumePanel.textareaPlaceholder}
                    className="w-full rounded-xl border border-rule bg-surface/50 p-3.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:bg-paper transition-colors"
                  />
                  <div className="flex items-center justify-between text-xs text-muted mt-2">
                    <span>{resumeWordCount} words</span>
                    <span>Min. 30 characters</span>
                  </div>
                </div>
              )}
            </div>

            {/* Masking Control & Preview */}
            <div className="mt-5 pt-4 hairline-t space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={maskPii}
                    onChange={(e) => setMaskPii(e.target.checked)}
                    className="w-3.5 h-3.5 accent-accent rounded cursor-pointer"
                  />
                  <EyeOff className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Mask personal details (email, phone, profile links)</span>
                </label>

                {hasValidResume && (
                  <button
                    type="button"
                    onClick={() => setShowMaskPreview((v) => !v)}
                    className="text-xs font-semibold text-accent hover:underline cursor-pointer"
                  >
                    {showMaskPreview ? 'Hide masking preview' : 'Preview masked text'}
                  </button>
                )}
              </div>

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

          {/* Panel 02: Job Description */}
          <div className="p-6 rounded-2xl border border-rule bg-paper flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-ink text-paper text-xs font-bold flex items-center justify-center tabular-nums">
                  {upload.jdPanel.stepNumber}
                </span>
                <h2 className="text-lg font-bold text-ink flex items-center gap-2">
                  <Briefcase className="w-4 h-4 stroke-[1.6] text-accent" aria-hidden="true" />
                  <span>{upload.jdPanel.title}</span>
                </h2>
              </div>

              <AnimatedTabs
                layoutId="analyze-jd-tabs"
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
                    Job posting URL (optional reference)
                  </label>
                  <input
                    id="jd-url"
                    type="url"
                    value={jdUrl}
                    onChange={(e) => setJdUrl(e.target.value)}
                    placeholder="https://company.com/careers/role"
                    className="w-full rounded-xl border border-rule bg-surface/50 px-3.5 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:bg-paper"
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
                    placeholder={upload.jdPanel.tabs.pasteText.placeholder}
                    className="w-full flex-1 rounded-xl border border-rule bg-surface/50 p-3.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:bg-paper transition-colors"
                  />
                  <div className="flex items-center justify-between text-xs text-muted mt-2">
                    <span>{jdWordCount} words · {jdText.length} characters</span>
                    <span>Min. 30 characters</span>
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
                  onChange={(e) => handleScreenshotsSelect(e.target.files)}
                />
                <div
                  onClick={() => screenshotsInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      screenshotsInputRef.current?.click();
                    }
                  }}
                  className="p-7 border-2 border-dashed border-rule rounded-xl text-center bg-surface/60 hover:border-accent/60 transition-colors cursor-pointer"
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
                        key={`${file.name}-${idx}`}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-rule bg-surface/50 text-xs"
                      >
                        <span className="font-medium text-ink truncate pr-3">
                          {idx + 1}. {file.name}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => moveScreenshot(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Move up"
                            className="p-1 rounded hover:bg-paper disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveScreenshot(idx, 1)}
                            disabled={idx === screenshots.length - 1}
                            aria-label="Move down"
                            className="p-1 rounded hover:bg-paper disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setScreenshots(screenshots.filter((_, i) => i !== idx))}
                            aria-label="Remove screenshot"
                            className="p-1 rounded text-bad hover:bg-rose-50 cursor-pointer"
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
                  onChange={(e) => handleJdPdfSelect(e.target.files?.[0])}
                />
                {!jdPdf ? (
                  <div
                    onClick={() => jdPdfInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        jdPdfInputRef.current?.click();
                      }
                    }}
                    className="p-8 border-2 border-dashed border-rule rounded-xl text-center bg-surface/60 hover:border-accent/60 transition-colors cursor-pointer"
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
          <p className="text-xs text-ink-muted">{upload.privacyNote}</p>
          <Button
            variant="hero"
            size="lg"
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            {submitting
              ? upload.submittingButton
              : jdTab === 'paste'
                ? 'Analyze →'
                : 'Extract & Review Text →'}
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
