import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Copy, Check, Download, AlertTriangle, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import type { FinalReport } from '@/types/schema';
import { cn } from '@/utils/cn';

export const TailoredResumePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { tailoredResume } = SITE_CONTENT;

  const [report, setReport] = useState<FinalReport | null>(null);
  const [viewMode, setViewMode] = useState<'sideBySide' | 'combined'>('sideBySide');
  const [copied, setCopied] = useState(false);
  const [votes, setVotes] = useState<Record<string, 'up' | 'down'>>({});

  useEffect(() => {
    api.getReport(reportId).then(setReport).catch(() => {});
  }, [reportId]);

  const handleCopy = async () => {
    if (!report) return;
    await navigator.clipboard.writeText(report.tailored_resume);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  if (!report) {
    return (
      <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
        <div className="swiss-container py-12 max-w-5xl">
          <div className="h-64 rounded-2xl bg-surface" />
        </div>
      </Shell>
    );
  }

  return (
    <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
      <PageTransition className="swiss-container py-10 max-w-6xl space-y-8">
        {/* Header & Score Progression */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 hairline-b">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent block mb-2">
              Verified Rephrasing · Zero Fabrication
            </span>
            <h1 className="text-3xl font-display font-bold text-ink">
              {tailoredResume.pageTitle}
            </h1>
            <p className="text-ink-muted text-sm sm:text-base mt-1.5 max-w-2xl">
              {tailoredResume.pageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            <Button variant="secondary" size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-ok" aria-hidden="true" />
                  <span>{tailoredResume.actions.copiedFeedback}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tailoredResume.actions.copyText}</span>
                </>
              )}
            </Button>
            <Button variant="primary" size="sm" onClick={() => window.print()}>
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tailoredResume.actions.downloadPdf}</span>
            </Button>
          </div>
        </div>

        {/* Score Progression Banner */}
        <div className="p-5 rounded-2xl border border-rule bg-surface/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {tailoredResume.scoreHeader.title}
            </p>
            <p className="text-2xl font-display font-extrabold text-ink mt-0.5 tabular-nums">
              {report.score_before}% → <span className="text-ok">{report.score_after}%</span>
            </p>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted max-w-lg">
            {tailoredResume.scoreHeader.explanation}
          </p>
        </div>

        {/* Honesty Flags */}
        {report.honesty_flags && report.honesty_flags.length > 0 && (
          <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/80 space-y-3">
            <div className="flex items-center gap-2 text-amber-950">
              <AlertTriangle className="w-4 h-4 text-warn shrink-0" aria-hidden="true" />
              <h2 className="text-sm font-bold">{tailoredResume.honestyFlags.sectionTitle}</h2>
            </div>
            <p className="text-xs text-amber-900">{tailoredResume.honestyFlags.sectionSubtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {report.honesty_flags.map((flag) => (
                <div key={flag.skill} className="p-3 rounded-xl bg-paper border border-amber-200 text-xs text-ink">
                  <span className="font-bold text-amber-950">{flag.skill}: </span>
                  <span className="text-ink-muted">{flag.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Diff Controls & Change Cards */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold font-display text-ink">
              {tailoredResume.changeList.sectionTitle}
            </h2>
            <AnimatedTabs
              layoutId="tailored-view-tabs"
              activeTab={viewMode}
              onChange={setViewMode}
              tabs={[
                { id: 'sideBySide', label: tailoredResume.viewToggle.sideBySide },
                { id: 'combined', label: tailoredResume.viewToggle.combined },
              ]}
            />
          </div>

          <div className="space-y-4">
            {report.diff.map((item) => {
              const vote = votes[item.id];
              return (
                <div key={item.id} className="p-5 rounded-2xl border border-rule bg-paper space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">
                      {item.section}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-surface border border-rule text-ink-muted capitalize">
                      {item.type}
                    </span>
                  </div>

                  {viewMode === 'sideBySide' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-surface/70 border border-rule">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted block mb-1">
                          {tailoredResume.labels.original}
                        </span>
                        <p className="text-xs sm:text-sm text-ink-muted">{item.original_text}</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 block mb-1">
                          {tailoredResume.labels.tailored}
                        </span>
                        <p className="text-xs sm:text-sm font-medium text-ink">{item.tailored_text}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-surface/50 border border-rule space-y-1.5">
                      <p className="text-xs sm:text-sm text-rose-700 line-through">- {item.original_text}</p>
                      <p className="text-xs sm:text-sm text-emerald-800 font-medium">+ {item.tailored_text}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-ink-muted">
                      <strong className="text-ink">{tailoredResume.changeList.reasonLabel} </strong>
                      {item.reason}
                    </p>
                    <div className="flex items-center gap-1.5 no-print">
                      <button
                        type="button"
                        aria-label="Approve suggestion"
                        onClick={() => setVotes((v) => ({ ...v, [item.id]: 'up' }))}
                        className={cn(
                          'p-1.5 rounded-lg border cursor-pointer transition-colors',
                          vote === 'up' ? 'bg-emerald-50 border-emerald-300 text-ok' : 'border-rule text-muted hover:text-ink'
                        )}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Reject suggestion"
                        onClick={() => setVotes((v) => ({ ...v, [item.id]: 'down' }))}
                        className={cn(
                          'p-1.5 rounded-lg border cursor-pointer transition-colors',
                          vote === 'down' ? 'bg-rose-50 border-rose-300 text-bad' : 'border-rule text-muted hover:text-ink'
                        )}
                      >
                        <ThumbsDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Full Tailored Plain Text */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold font-display text-ink">Full Tailored Text</h2>
          <pre className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink">
            {report.tailored_resume}
          </pre>
        </section>

        <div className="pt-2 no-print">
          <Button variant="secondary" onClick={() => navigate(ROUTES.REPORT(reportId))}>
            {tailoredResume.actions.backToReport}
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
