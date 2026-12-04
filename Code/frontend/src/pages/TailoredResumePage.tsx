import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Copy, Check, Download, AlertTriangle, ThumbsUp, ThumbsDown, RotateCcw } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { Button } from '@/components/base/Button';
import { EmptyState } from '@/components/base/EmptyState';
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import { ReportExpiredPage } from '@/pages/SystemPages';
import type { FinalReport } from '@/types/schema';
import { cn } from '@/utils/cn';

export const TailoredResumePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { tailoredResume } = SITE_CONTENT;

  const [report, setReport] = useState<FinalReport | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadExpired, setLoadExpired] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [viewMode, setViewMode] = useState<'sideBySide' | 'combined'>('sideBySide');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const votesStorageKey = `resumerx_diff_votes_${reportId}`;
  const [votes, setVotes] = useState<Record<string, 'up' | 'down'>>(() => {
    try {
      const saved = sessionStorage.getItem(votesStorageKey);
      return saved ? (JSON.parse(saved) as Record<string, 'up' | 'down'>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      if (Object.keys(votes).length === 0) {
        sessionStorage.removeItem(votesStorageKey);
      } else {
        sessionStorage.setItem(votesStorageKey, JSON.stringify(votes));
      }
    } catch {
      // Ignore storage errors
    }
  }, [votes, votesStorageKey]);

  useEffect(() => {
    let active = true;
    api
      .getReport(reportId)
      .then((data) => {
        if (!active) return;
        setReport(data);
        setLoadError(null);
      })
      .catch((err) => {
        if (!active) return;
        const status = (err as { status?: number })?.status;
        setLoadExpired(status === 404 || status === 410);
        setLoadError(err instanceof Error ? err.message : 'Could not load tailored resume.');
      });
    return () => {
      active = false;
    };
  }, [reportId, reloadKey]);

  const customizedResumeText = React.useMemo(() => {
    if (!report) return '';
    let text = report.tailored_resume;
    for (const item of report.diff) {
      if (votes[item.id] === 'down' && item.tailored_text && item.original_text) {
        if (text.includes(item.tailored_text)) {
          text = text.replace(item.tailored_text, item.original_text);
        }
      }
    }
    return text;
  }, [report, votes]);

  const handleCopy = async () => {
    if (!report) return;
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(customizedResumeText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError('Clipboard access was blocked by your browser. Copy the full text below manually.');
    }
  };

  if (loadExpired) {
    return <ReportExpiredPage />;
  }

  if (loadError) {
    return (
      <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="New Analysis">
        <div className="swiss-container py-16 max-w-xl">
          <EmptyState
            icon={<AlertTriangle className="w-5 h-5 text-warn" aria-hidden="true" />}
            title="Could not load tailored resume"
            description={loadError}
            actionLabel="Retry"
            onAction={() => {
              setLoadError(null);
              setReloadKey((k) => k + 1);
            }}
          />
        </div>
      </Shell>
    );
  }

  if (!report) {
    return (
      <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
        <div className="swiss-container py-12 max-w-5xl" role="status" aria-label="Loading tailored resume">
          <div className="h-64 rounded-2xl bg-surface animate-pulse motion-reduce:animate-none" />
        </div>
      </Shell>
    );
  }

  return (
    <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
      <PageTransition className="swiss-container py-10 max-w-6xl space-y-8 print:space-y-0">
        {/* Header & Score Progression */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 hairline-b no-print">
          <div>
            <h1 className="text-3xl font-display font-bold text-ink">
              {tailoredResume.pageTitle}
            </h1>
            <p className="text-ink-muted text-sm sm:text-base mt-1.5 max-w-2xl">
              {tailoredResume.pageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Tailored resume copied to clipboard.' : ''}
            </span>
            <Button variant="secondary" size="sm" onClick={handleCopy} className="px-4">
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>{tailoredResume.actions.copiedFeedback}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tailoredResume.actions.copyText}</span>
                </>
              )}
            </Button>
            <ArrowFillButton
              variant="dark"
              size="sm"
              btnText={tailoredResume.actions.downloadPdf}
              circleIcon={Download}
              onClick={() => window.print()}
            />
          </div>
        </div>

        {/* Score Progression Banner */}
        <div className="p-5 rounded-2xl border border-rule bg-surface/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {tailoredResume.scoreHeader.title}
            </p>
            <p className="text-2xl font-display font-extrabold text-ink mt-0.5 tabular-nums">
              {report.score_before}% → <span className="text-emerald-700">{report.score_after}%</span>
            </p>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted max-w-lg">
            {Object.values(votes).some((v) => v === 'down')
              ? 'You reverted one or more suggested edits below; the projected score above reflects applying all recommended edits.'
              : tailoredResume.scoreHeader.explanation}
          </p>
        </div>

        {copyError && (
          <div role="alert" className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-xs font-medium text-rose-900 no-print">
            {copyError}
          </div>
        )}

        {/* Honesty Flags */}
        {report.honesty_flags && report.honesty_flags.length > 0 && (
          <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/80 space-y-3 no-print">
            <div className="flex items-center gap-2 text-amber-950">
              <AlertTriangle className="w-4 h-4 text-warn shrink-0" aria-hidden="true" />
              <h2 className="text-sm font-bold">{tailoredResume.honestyFlags.sectionTitle}</h2>
            </div>
            <p className="text-xs text-amber-900">{tailoredResume.honestyFlags.sectionSubtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {report.honesty_flags.map((flag) => (
                <div key={flag.skill} className="p-3 rounded-xl bg-paper text-xs text-amber-950">
                  <span className="font-bold text-amber-950">{flag.skill}: </span>
                  <span className="text-amber-900">{flag.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Diff Controls & Change Cards */}
        <section className="space-y-4 no-print">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold font-display text-ink">
              {tailoredResume.changeList.sectionTitle}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              {Object.keys(votes).length > 0 && (
                <button
                  type="button"
                  onClick={() => setVotes({})}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full border border-rule text-xs font-medium text-ink-muted hover:text-ink hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset votes</span>
                </button>
              )}
              <AnimatedTabs
                layoutId="tailored-view-tabs"
                ariaLabel="Diff layout view"
                activeTab={viewMode}
                onChange={setViewMode}
                tabs={[
                  { id: 'sideBySide', label: tailoredResume.viewToggle.sideBySide },
                  { id: 'combined', label: tailoredResume.viewToggle.combined },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" aria-hidden="true" />
              {tailoredResume.legend.additions}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600" aria-hidden="true" />
              {tailoredResume.legend.removals}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-warn" aria-hidden="true" />
              {tailoredResume.legend.honestyWarning}
            </span>
          </div>

          <div className="space-y-4">
            {report.diff.map((item, idx) => {
              const vote = votes[item.id];
              return (
                <div key={item.id} className="p-5 rounded-2xl border border-rule bg-paper space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">
                      {item.section}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface border border-rule text-ink-muted">
                      {item.type === 'addition'
                        ? 'Added'
                        : item.type === 'removal'
                          ? 'Removed'
                          : item.type === 'modification'
                            ? 'Revised phrasing'
                            : 'Verified'}
                    </span>
                  </div>

                  {viewMode === 'sideBySide' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-surface/70">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted block mb-1">
                          {tailoredResume.labels.original}
                        </span>
                        <p className="text-xs sm:text-sm text-ink-muted">{item.original_text}</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70">
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 block mb-1">
                          {tailoredResume.labels.tailored}
                        </span>
                        <p className="text-xs sm:text-sm font-medium text-ink">{item.tailored_text}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-surface/60 space-y-1.5">
                      <p className="text-xs sm:text-sm text-rose-700 line-through">
                        <span className="sr-only">Original phrasing: </span>- {item.original_text}
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-800 font-medium">
                        <span className="sr-only">Tailored phrasing: </span>+ {item.tailored_text}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-ink-muted">
                      <strong className="text-ink">{tailoredResume.changeList.reasonLabel} </strong>
                      {item.reason}
                    </p>
                    <div className="flex items-center gap-1.5 no-print">
                      {vote && (
                        <span className="text-xs font-medium text-ink-muted mr-1">
                          {vote === 'up' ? 'Kept' : 'Reverted'}
                        </span>
                      )}
                      {(() => {
                        const canRevert = Boolean(
                          item.tailored_text &&
                            item.original_text &&
                            report.tailored_resume.includes(item.tailored_text)
                        );
                        return (
                          <>
                            <button
                              type="button"
                              aria-label={`Approve phrasing change ${idx + 1} for ${item.section}`}
                              aria-pressed={vote === 'up'}
                              onClick={() =>
                                setVotes((v) => {
                                  if (v[item.id] === 'up') {
                                    const next = { ...v };
                                    delete next[item.id];
                                    return next;
                                  }
                                  return { ...v, [item.id]: 'up' };
                                })
                              }
                              className={cn(
                                'min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                                vote === 'up'
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                                  : 'border-rule text-muted hover:text-ink'
                              )}
                            >
                              <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              disabled={!canRevert}
                              title={
                                canRevert
                                  ? 'Revert this change in full text preview'
                                  : 'Automatic text revert unavailable for this diff type; edit manually after copying'
                              }
                              aria-label={`Revert phrasing change ${idx + 1} for ${item.section}`}
                              aria-pressed={vote === 'down'}
                              onClick={() =>
                                setVotes((v) => {
                                  if (v[item.id] === 'down') {
                                    const next = { ...v };
                                    delete next[item.id];
                                    return next;
                                  }
                                  return { ...v, [item.id]: 'down' };
                                })
                              }
                              className={cn(
                                'min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                                !canRevert
                                  ? 'border-rule text-muted/40 cursor-not-allowed'
                                  : vote === 'down'
                                    ? 'bg-rose-50 border-rose-300 text-rose-700 cursor-pointer'
                                    : 'border-rule text-muted hover:text-ink cursor-pointer'
                              )}
                            >
                              <ThumbsDown className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Full Tailored Plain Text */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 no-print">
            <div>
              <h2 className="text-xl font-bold font-display text-ink">Full Tailored Text</h2>
              {/(?:\[EMAIL REDACTED\]|\[PHONE REDACTED\]|\[PROFILE URL REDACTED\])/.test(customizedResumeText) && (
                <p className="text-xs text-ink-muted mt-0.5">
                  Personal details masked during intake appear as placeholders below — restore your contact header before submitting applications.
                </p>
              )}
            </div>
            <span className="sr-only" aria-live="polite">
              {(() => {
                const count = Object.values(votes).filter((v) => v === 'down').length;
                if (count === 0) return '';
                return `${count} suggested ${count === 1 ? 'change' : 'changes'} reverted in tailored text preview.`;
              })()}
            </span>
          </div>
          <pre className="max-w-[75ch] print:max-w-none p-6 sm:p-8 rounded-2xl border border-rule bg-paper whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink print:border-0 print:p-0">
            {customizedResumeText}
          </pre>
        </section>

        <div className="pt-2 no-print">
          <Button variant="secondary" size="md" onClick={() => navigate(ROUTES.REPORT(reportId))}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{tailoredResume.actions.backToReport.replace(/^[←→\s]+|[←→\s]+$/g, '')}</span>
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
